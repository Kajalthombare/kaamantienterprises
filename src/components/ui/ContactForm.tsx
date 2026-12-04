'use client';

import { useState, useEffect, type FormEvent } from 'react';
import { Send, CheckCircle2, AlertCircle, Loader2, Mail, ShieldCheck } from 'lucide-react';
import { siteConfig } from '@/config/site';

const serviceOptions = [
  'Website Development',
  'Custom Software Development',
  'Inventory Management Solutions',
  'Billing & Business Automation',
  'Dashboard & Data Analytics',
  'Digital Transformation Consulting',
  'InvenPro Demo / Pricing',
  'Other',
];

const budgetOptions = [
  'Need Consultation to Estimate',
  'Under ₹25,000',
  '₹25,000 – ₹75,000',
  '₹75,000 – ₹2,00,000',
  '₹2,00,000+',
];

const WEB3FORMS_ACCESS_KEY = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY ?? '';

interface FormState {
  fullName: string;
  companyName: string;
  email: string;
  phone: string;
  service: string;
  budget: string;
  message: string;
  website: string; // Honeypot
}

interface FieldErrors {
  fullName?: string;
  email?: string;
  phone?: string;
  service?: string;
  message?: string;
}

export function ContactForm({ defaultService = '' }: { defaultService?: string }) {
  const [formData, setFormData] = useState<FormState>({
    fullName: '',
    companyName: '',
    email: '',
    phone: '',
    service: defaultService,
    budget: 'Need Consultation to Estimate',
    message: '',
    website: '',
  });
  const [startedAt, setStartedAt] = useState<number>(() => Date.now());
  const [errors, setErrors] = useState<FieldErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [serverError, setServerError] = useState('');

  useEffect(() => {
    if (defaultService) {
      setFormData((prev) => ({ ...prev, service: defaultService }));
    }
  }, [defaultService]);

  const validateClient = (): boolean => {
    const nextErrors: FieldErrors = {};
    if (formData.fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(formData.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    const phoneDigits = formData.phone.replace(/\D/g, '');
    if (phoneDigits.length < 7 || phoneDigits.length > 15) {
      nextErrors.phone = 'Please enter a valid phone or WhatsApp number.';
    }
    if (!formData.service) {
      nextErrors.service = 'Please select the service you need.';
    }
    if (formData.message.trim().length < 10) {
      nextErrors.message = 'Please describe your requirement (at least 10 characters).';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const buildMailtoHref = () => {
    const subject = encodeURIComponent(
      `Project Enquiry (${formData.service || 'General'}) - ${formData.fullName}`
    );
    const body = encodeURIComponent(
      [
        `Name: ${formData.fullName}`,
        `Company: ${formData.companyName || 'Not provided'}`,
        `Email: ${formData.email}`,
        `Phone: ${formData.phone}`,
        `Service: ${formData.service}`,
        `Estimated Budget: ${formData.budget}`,
        '',
        'Project Description:',
        formData.message,
      ].join('\n')
    );
    return `mailto:${siteConfig.email}?subject=${subject}&body=${body}`;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setServerError('');

    if (!validateClient()) return;

    setIsSubmitting(true);

    try {
      // 1. Always validate, sanitize, spam-check, and rate-limit on the Worker backend
      const backendRes = await fetch('/api/enquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          fullName: formData.fullName,
          companyName: formData.companyName,
          email: formData.email,
          phone: formData.phone,
          service: formData.service,
          budget: formData.budget,
          message: formData.message,
          website: formData.website,
          startedAt,
        }),
      });

      const contentType = backendRes.headers.get('content-type') || '';
      if (!contentType.includes('application/json')) {
        throw new Error(
          'Backend enquiry service is unavailable in this preview mode. Please send your enquiry via Email or WhatsApp.'
        );
      }

      const backendData = (await backendRes.json()) as {
        ok?: boolean;
        error?: string;
        fieldErrors?: FieldErrors;
        deliveredByServer?: boolean;
        sanitized?: {
          fullName: string;
          companyName: string;
          email: string;
          phone: string;
          service: string;
          budget: string;
          message: string;
        };
      };

      if (!backendRes.ok || !backendData.ok || !backendData.sanitized) {
        if (backendData.fieldErrors) {
          setErrors(backendData.fieldErrors);
        }
        throw new Error(backendData.error || 'Enquiry could not be validated by the server.');
      }

      // 2. If server webhook did not already deliver, complete delivery via Web3Forms browser endpoint
      if (!backendData.deliveredByServer) {
        if (!WEB3FORMS_ACCESS_KEY) {
          throw new Error(
            'Email forwarding key is not configured yet. Please reach us directly by email or WhatsApp.'
          );
        }

        const web3Res = await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            access_key: WEB3FORMS_ACCESS_KEY,
            subject: `New Enquiry: ${backendData.sanitized.service} — ${backendData.sanitized.fullName}`,
            from_name: 'Kaamanti Enterprises Website',
            replyto: backendData.sanitized.email,
            name: backendData.sanitized.fullName,
            company: backendData.sanitized.companyName,
            email: backendData.sanitized.email,
            phone: backendData.sanitized.phone,
            service: backendData.sanitized.service,
            budget: backendData.sanitized.budget,
            message: backendData.sanitized.message,
          }),
        });

        const web3Data = (await web3Res.json()) as { success?: boolean; message?: string };
        if (!web3Res.ok || !web3Data.success) {
          throw new Error(web3Data.message || 'Delivery service failed to accept the enquiry.');
        }
      }

      // Only show success after BOTH backend gate and delivery succeeded
      setStatus('success');
      setFormData({
        fullName: '',
        companyName: '',
        email: '',
        phone: '',
        service: defaultService,
        budget: 'Need Consultation to Estimate',
        message: '',
        website: '',
      });
      setStartedAt(Date.now());
    } catch (err) {
      setStatus('error');
      setServerError(
        err instanceof Error
          ? err.message
          : 'Unable to submit enquiry right now. Please try email or WhatsApp.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  if (status === 'success') {
    return (
      <div className="rounded-2xl bg-[#050B18]/80 border border-[#00D9FF]/30 text-center py-12 px-6">
        <CheckCircle2 className="w-14 h-14 text-[#00D9FF] mx-auto mb-4" />
        <h3 className="text-2xl font-bold text-white mb-2">Enquiry Received</h3>
        <p className="text-[#94A3B8] max-w-md mx-auto mb-6 text-sm leading-relaxed">
          Thank you for reaching out to Kaamanti Enterprises. Your enquiry has been accepted and we will respond within one business day.
        </p>
        <button
          type="button"
          onClick={() => setStatus('idle')}
          className="cta-primary"
        >
          Send Another Enquiry
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5" noValidate>
      {/* Honeypot field hidden from human users */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="website">Website</label>
        <input
          id="website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={formData.website}
          onChange={(e) => setFormData({ ...formData, website: e.target.value })}
        />
      </div>

      {status === 'error' && serverError && (
        <div
          role="alert"
          className="p-4 rounded-xl bg-red-500/10 border border-red-400/35 text-sm text-red-200 space-y-2.5"
        >
          <div className="flex items-start gap-2.5">
            <AlertCircle className="w-4 h-4 mt-0.5 shrink-0 text-red-400" />
            <span>{serverError}</span>
          </div>
          <a
            href={buildMailtoHref()}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#00D9FF] hover:underline"
          >
            <Mail className="w-3.5 h-3.5" />
            Send via Email App ({siteConfig.email})
          </a>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="fullName" className="block text-xs font-mono uppercase tracking-wider text-[#94A3B8] mb-2">
            Full Name <span className="text-[#00D9FF]">*</span>
          </label>
          <input
            id="fullName"
            type="text"
            required
            value={formData.fullName}
            onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
            className={`w-full px-4 py-3 rounded-xl border ${
              errors.fullName ? 'border-red-400' : 'border-white/15'
            } bg-[#050B18]/80 text-white placeholder-[#94A3B8]/50 text-sm focus:outline-none focus:border-[#00D9FF] transition-colors`}
            placeholder="Your full name"
          />
          {errors.fullName && (
            <p className="mt-1.5 text-xs text-red-400 flex items-center gap-1">
              <AlertCircle className="w-3 h-3" /> {errors.fullName}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="companyName" className="block text-xs font-mono uppercase tracking-wider text-[#94A3B8] mb-2">
            Company Name
          </label>
          <input
            id="companyName"
            type="text"
            value={formData.companyName}
            onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
            className="w-full px-4 py-3 rounded-xl border border-white/15 bg-[#050B18]/80 text-white placeholder-[#94A3B8]/50 text-sm focus:outline-none focus:border-[#00D9FF] transition-colors"
            placeholder="Business or firm name"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="email" className="block text-xs font-mono uppercase tracking-wider text-[#94A3B8] mb-2">
            Email Address <span className="text-[#00D9FF]">*</span>
          </label>
          <input
            id="email"
            type="email"
            required
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            className={`w-full px-4 py-3 rounded-xl border ${
              errors.email ? 'border-red-400' : 'border-white/15'
            } bg-[#050B18]/80 text-white placeholder-[#94A3B8]/50 text-sm focus:outline-none focus:border-[#00D9FF] transition-colors`}
            placeholder="you@company.com"
          />
          {errors.email && (
            <p className="mt-1.5 text-xs text-red-400 flex items-center gap-1">
              <AlertCircle className="w-3 h-3" /> {errors.email}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="phone" className="block text-xs font-mono uppercase tracking-wider text-[#94A3B8] mb-2">
            Phone / WhatsApp <span className="text-[#00D9FF]">*</span>
          </label>
          <input
            id="phone"
            type="tel"
            required
            value={formData.phone}
            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
            className={`w-full px-4 py-3 rounded-xl border ${
              errors.phone ? 'border-red-400' : 'border-white/15'
            } bg-[#050B18]/80 text-white placeholder-[#94A3B8]/50 text-sm focus:outline-none focus:border-[#00D9FF] transition-colors`}
            placeholder="+91 98XXX XXXXX"
          />
          {errors.phone && (
            <p className="mt-1.5 text-xs text-red-400 flex items-center gap-1">
              <AlertCircle className="w-3 h-3" /> {errors.phone}
            </p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="service" className="block text-xs font-mono uppercase tracking-wider text-[#94A3B8] mb-2">
            Required Service <span className="text-[#00D9FF]">*</span>
          </label>
          <select
            id="service"
            required
            value={formData.service}
            onChange={(e) => setFormData({ ...formData, service: e.target.value })}
            className={`w-full px-4 py-3 rounded-xl border ${
              errors.service ? 'border-red-400' : 'border-white/15'
            } bg-[#050B18] text-white text-sm focus:outline-none focus:border-[#00D9FF] transition-colors`}
          >
            <option value="">Select a service</option>
            {serviceOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
          {errors.service && (
            <p className="mt-1.5 text-xs text-red-400 flex items-center gap-1">
              <AlertCircle className="w-3 h-3" /> {errors.service}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="budget" className="block text-xs font-mono uppercase tracking-wider text-[#94A3B8] mb-2">
            Estimated Budget
          </label>
          <select
            id="budget"
            value={formData.budget}
            onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
            className="w-full px-4 py-3 rounded-xl border border-white/15 bg-[#050B18] text-white text-sm focus:outline-none focus:border-[#00D9FF] transition-colors"
          >
            {budgetOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="message" className="block text-xs font-mono uppercase tracking-wider text-[#94A3B8] mb-2">
          Project Description <span className="text-[#00D9FF]">*</span>
        </label>
        <textarea
          id="message"
          rows={4}
          required
          value={formData.message}
          onChange={(e) => setFormData({ ...formData, message: e.target.value })}
          className={`w-full px-4 py-3 rounded-xl border ${
            errors.message ? 'border-red-400' : 'border-white/15'
          } bg-[#050B18]/80 text-white placeholder-[#94A3B8]/50 text-sm focus:outline-none focus:border-[#00D9FF] transition-colors resize-none`}
          placeholder="Describe your workflow, website goals, or software requirements..."
        />
        {errors.message && (
          <p className="mt-1.5 text-xs text-red-400 flex items-center gap-1">
            <AlertCircle className="w-3 h-3" /> {errors.message}
          </p>
        )}
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-1">
        <button
          type="submit"
          disabled={isSubmitting}
          className="cta-primary w-full sm:w-auto disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              Validating &amp; Sending...
            </>
          ) : (
            <>
              <Send className="w-4 h-4" />
              Request Free Consultation
            </>
          )}
        </button>

        <p className="flex items-center gap-1.5 text-xs text-[#94A3B8]">
          <ShieldCheck className="w-4 h-4 text-[#00D9FF] shrink-0" />
          <span>Protected by server-side validation &amp; rate limiting</span>
        </p>
      </div>
    </form>
  );
}
