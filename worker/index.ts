interface AssetBinding {
  fetch: (request: Request) => Promise<Response>;
}

interface WorkerEnv {
  ASSETS: AssetBinding;
  ENQUIRY_WEBHOOK_URL?: string;
  TURNSTILE_SECRET_KEY?: string;
  ALLOW_INDEXING?: string;
}

interface EnquiryPayload {
  fullName?: unknown;
  companyName?: unknown;
  email?: unknown;
  phone?: unknown;
  service?: unknown;
  budget?: unknown;
  message?: unknown;
  website?: unknown;
  startedAt?: unknown;
  turnstileToken?: unknown;
}

const VALID_SERVICES = new Set([
  'Website Development',
  'Custom Software Development',
  'Inventory Management Solutions',
  'Billing & Business Automation',
  'Dashboard & Data Analytics',
  'Digital Transformation Consulting',
  'InvenPro Demo / Pricing',
  'Other',
]);

const VALID_BUDGETS = new Set([
  '',
  'Under ₹25,000',
  '₹25,000 – ₹75,000',
  '₹75,000 – ₹2,00,000',
  '₹2,00,000+',
  'Need Consultation to Estimate',
]);

const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX_REQUESTS = 5;
const ipHits = new Map<string, { count: number; resetAt: number }>();

function sanitizeText(value: unknown, maxLength: number): string {
  if (typeof value !== 'string') return '';
  return value
    .replace(/[\u0000-\u001F\u007F]/g, ' ')
    .replace(/[<>]/g, '')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, maxLength);
}

function sanitizeMultiline(value: unknown, maxLength: number): string {
  if (typeof value !== 'string') return '';
  return value
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '')
    .replace(/[<>]/g, '')
    .trim()
    .slice(0, maxLength);
}

function isRateLimited(ip: string): { limited: boolean; retryAfterSec: number } {
  const now = Date.now();
  const entry = ipHits.get(ip);

  if (!entry || now > entry.resetAt) {
    ipHits.set(ip, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
    return { limited: false, retryAfterSec: 0 };
  }

  if (entry.count >= RATE_LIMIT_MAX_REQUESTS) {
    return {
      limited: true,
      retryAfterSec: Math.max(1, Math.ceil((entry.resetAt - now) / 1000)),
    };
  }

  entry.count += 1;
  return { limited: false, retryAfterSec: 0 };
}

function jsonResponse(
  body: Record<string, unknown>,
  status = 200,
  extraHeaders: Record<string, string> = {}
): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
      'X-Content-Type-Options': 'nosniff',
      ...extraHeaders,
    },
  });
}

async function handleEnquiry(request: Request, env: WorkerEnv): Promise<Response> {
  if (request.method !== 'POST') {
    return jsonResponse({ ok: false, error: 'Method not allowed.' }, 405, {
      Allow: 'POST',
    });
  }

  const contentLength = Number(request.headers.get('content-length') || '0');
  if (contentLength > 16384) {
    return jsonResponse({ ok: false, error: 'Payload too large.' }, 413);
  }

  const clientIp =
    request.headers.get('CF-Connecting-IP') ||
    request.headers.get('X-Forwarded-For')?.split(',')[0]?.trim() ||
    'unknown';

  const rate = isRateLimited(clientIp);
  if (rate.limited) {
    return jsonResponse(
      {
        ok: false,
        error: 'Too many enquiries submitted recently. Please wait a few minutes or reach us via WhatsApp.',
      },
      429,
      { 'Retry-After': String(rate.retryAfterSec) }
    );
  }

  let raw: EnquiryPayload;
  try {
    raw = (await request.json()) as EnquiryPayload;
  } catch {
    return jsonResponse({ ok: false, error: 'Invalid request body.' }, 400);
  }

  // Honeypot check
  if (typeof raw.website === 'string' && raw.website.trim().length > 0) {
    return jsonResponse({ ok: false, error: 'Spam protection triggered.' }, 400);
  }

  // Minimum fill-time check (blocks instant scripted submissions)
  if (typeof raw.startedAt === 'number' && Number.isFinite(raw.startedAt)) {
    const elapsed = Date.now() - raw.startedAt;
    if (elapsed >= 0 && elapsed < 1200) {
      return jsonResponse(
        { ok: false, error: 'Please take a moment to review your details before submitting.' },
        400
      );
    }
  }

  // Optional Turnstile verification when configured
  if (env.TURNSTILE_SECRET_KEY) {
    const token = sanitizeText(raw.turnstileToken, 2048);
    if (!token) {
      return jsonResponse({ ok: false, error: 'Verification check is required.' }, 400);
    }
    const verifyRes = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({
        secret: env.TURNSTILE_SECRET_KEY,
        response: token,
        remoteip: clientIp,
      }),
    });
    const verifyData = (await verifyRes.json()) as { success?: boolean };
    if (!verifyData.success) {
      return jsonResponse({ ok: false, error: 'Verification failed. Please try again.' }, 400);
    }
  }

  const fullName = sanitizeText(raw.fullName, 100);
  const companyName = sanitizeText(raw.companyName, 120);
  const email = sanitizeText(raw.email, 160).toLowerCase();
  const phone = sanitizeText(raw.phone, 24);
  const service = sanitizeText(raw.service, 80);
  const budget = sanitizeText(raw.budget, 60);
  const message = sanitizeMultiline(raw.message, 2500);

  const fieldErrors: Record<string, string> = {};

  if (fullName.length < 2) {
    fieldErrors.fullName = 'Please enter your full name (at least 2 characters).';
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
    fieldErrors.email = 'Please enter a valid email address.';
  }
  const digitsOnly = phone.replace(/\D/g, '');
  if (digitsOnly.length < 7 || digitsOnly.length > 15) {
    fieldErrors.phone = 'Please enter a valid phone or WhatsApp number.';
  }
  if (!VALID_SERVICES.has(service)) {
    fieldErrors.service = 'Please select a valid service.';
  }
  if (!VALID_BUDGETS.has(budget)) {
    fieldErrors.budget = 'Please select a valid budget range.';
  }
  if (message.length < 10) {
    fieldErrors.message = 'Please share a brief description of your requirement (at least 10 characters).';
  }

  if (Object.keys(fieldErrors).length > 0) {
    return jsonResponse(
      {
        ok: false,
        error: 'Please check the highlighted fields.',
        fieldErrors,
      },
      400
    );
  }

  const sanitized = {
    fullName,
    companyName: companyName || 'Not provided',
    email,
    phone,
    service,
    budget: budget || 'Not specified',
    message,
  };

  let deliveredByServer = false;

  if (env.ENQUIRY_WEBHOOK_URL) {
    try {
      const hookRes = await fetch(env.ENQUIRY_WEBHOOK_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          source: 'kaamanti-website',
          submittedAt: new Date().toISOString(),
          ...sanitized,
        }),
      });
      if (hookRes.ok) {
        deliveredByServer = true;
      }
    } catch {
      // Allow fallback response check
    }
  }

  return jsonResponse({
    ok: true,
    deliveredByServer,
    sanitized,
  });
}

const worker = {
  async fetch(request: Request, env: WorkerEnv): Promise<Response> {
    const url = new URL(request.url);

    if (url.pathname === '/api/enquiry' || url.pathname === '/api/enquiry/') {
      return handleEnquiry(request, env);
    }

    const assetResponse = await env.ASSETS.fetch(request);
    if (env.ALLOW_INDEXING === 'false') {
      const headers = new Headers(assetResponse.headers);
      headers.set('X-Robots-Tag', 'noindex, nofollow');
      return new Response(assetResponse.body, {
        status: assetResponse.status,
        statusText: assetResponse.statusText,
        headers,
      });
    }
    return assetResponse;
  },
};

export default worker;
