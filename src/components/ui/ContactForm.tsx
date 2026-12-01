'use client';

import { useState, type FormEvent } from 'react';
import { Send, CheckCircle, AlertCircle, Loader2, Mail } from 'lucide-react';

const serviceOptions = [
  'Custom Software Development',
  'Inventory Management Solutions',
  'Billing & Business Automation',
  'Website Development',
  'Dashboard & Data Solutions',
  'Digital Transformation Consulting',
  'Other',
];

const WEB3FORMS_ACCESS_KEY = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY ?? '';
const RECIPIENT_EMAIL = 'kaamanti22@gmail.com';

interface FormData {
  name: string;
  email: string;
  phone: string;
  company: string;
  service: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

export function ContactForm() {
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    phone: '',
    company: '',
    service: '',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [submitError, setSubmitError] = useState<string>('');

  const validate = (): boolean => {
    const newErrors: FormErrors = {};
    if (!formData.name.trim()) newErrors.name = 'Name is required.';
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address.';
    }
    if (!formData.message.trim()) newErrors.message = 'Please describe your project or requirements.';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const buildMailtoHref = () => {
    const subject = encodeURIComponent(
      `Project Enquiry${formData.service ? `: ${formData.service}` : ''} - ${formData.name}`
    );
    const body = encodeURIComponent(
      [
        `Name: ${formData.name}`,
        `Email: ${formData.email}`,
        formData.phone ? `Phone: ${formData.phone}` : '',
        formData.company ? `Company: ${formData.company}` : '',
        formData.service ? `Service: ${formData.service}` : '',
        '',
        'Project Details:',
        formData.message,
      ]
        .filter(Boolean)
        .join('\n')
    );
    return `mailto:${RECIPIENT_EMAIL}?subject=${subject}&body=${body}`;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    setSubmitError('');

    if (!WEB3FORMS_ACCESS_KEY) {
      setIsSubmitting(false);
      setSubmitStatus('error');
      setSubmitError(
        'Direct web form delivery is not configured yet. Please send your enquiry via email or WhatsApp.'
      );
      return;
    }

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: WEB3FORMS_ACCESS_KEY,
          subject: `New Website Enquiry - ${formData.name}`,
          from_name: 'Kaamanti Enterprises Website',
          replyto: formData.email,
          name: formData.name,
          email: formData.email,
          phone: formData.phone || 'Not provided',
          company: formData.company || 'Not provided',
          service: formData.service || 'Not specified',
          message: formData.message,
        }),
      });

      const result = (await response.json()) as { success?: boolean; message?: string };
      if (!response.ok || !result.success) {
        throw new Error(result.message || 'Failed to send message.');
      }

      setSubmitStatus('success');
      setFormData({ name: '', email: '', phone: '', company: '', service: '', message: '' });
    } catch (err) {
      setSubmitStatus('error');
      setSubmitError(
        err instanceof Error
          ? err.message
          : 'Unable to send your message right now. Please try email or WhatsApp.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  if (submitStatus === 'success') {
    return (
      <div className="card text-center py-12">
        <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
        <h3 className="text-xl font-bold text-navy mb-2">Thank You!</h3>
        <p className="text-grey-text mb-6">
          Your message has been received. We&apos;ll get back to you within 24 hours.
        </p>
        <button
          onClick={() => setSubmitStatus('idle')}
          className="btn-primary"
        >
          Send Another Message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5" noValidate>
      {submitStatus === 'error' && (
        <div className="p-4 rounded-lg bg-red-50 border border-red-200 text-sm text-red-700 space-y-2">
          <div className="flex items-start gap-2">
            <AlertCircle className="w-4 h-4 mt-0.5 shrink-0" />
            <span>{submitError}</span>
          </div>
          <a
            href={buildMailtoHref()}
            className="inline-flex items-center gap-1.5 font-semibold text-royal hover:underline"
          >
            <Mail className="w-4 h-4" />
            Open Email App ({RECIPIENT_EMAIL})
          </a>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="name" className="block text-sm font-medium text-charcoal mb-1.5">
            Full Name <span className="text-red-500">*</span>
          </label>
          <input
            id="name"
            type="text"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            className={`w-full px-4 py-3 rounded-lg border ${errors.name ? 'border-red-400' : 'border-grey-border'} bg-white text-charcoal text-sm focus:outline-none focus:ring-2 focus:ring-royal/20 focus:border-royal transition-colors`}
            placeholder="Your name"
          />
          {errors.name && (
            <p className="mt-1 text-xs text-red-500 flex items-center gap-1">
              <AlertCircle className="w-3 h-3" /> {errors.name}
            </p>
          )}
        </div>
        <div>
          <label htmlFor="email" className="block text-sm font-medium text-charcoal mb-1.5">
            Email Address <span className="text-red-500">*</span>
          </label>
          <input
            id="email"
            type="email"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            className={`w-full px-4 py-3 rounded-lg border ${errors.email ? 'border-red-400' : 'border-grey-border'} bg-white text-charcoal text-sm focus:outline-none focus:ring-2 focus:ring-royal/20 focus:border-royal transition-colors`}
            placeholder="your@email.com"
          />
          {errors.email && (
            <p className="mt-1 text-xs text-red-500 flex items-center gap-1">
              <AlertCircle className="w-3 h-3" /> {errors.email}
            </p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="phone" className="block text-sm font-medium text-charcoal mb-1.5">
            Phone Number
          </label>
          <input
            id="phone"
            type="tel"
            value={formData.phone}
            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
            className="w-full px-4 py-3 rounded-lg border border-grey-border bg-white text-charcoal text-sm focus:outline-none focus:ring-2 focus:ring-royal/20 focus:border-royal transition-colors"
            placeholder="+91 81694 15273"
          />
        </div>
        <div>
          <label htmlFor="company" className="block text-sm font-medium text-charcoal mb-1.5">
            Company Name
          </label>
          <input
            id="company"
            type="text"
            value={formData.company}
            onChange={(e) => setFormData({ ...formData, company: e.target.value })}
            className="w-full px-4 py-3 rounded-lg border border-grey-border bg-white text-charcoal text-sm focus:outline-none focus:ring-2 focus:ring-royal/20 focus:border-royal transition-colors"
            placeholder="Your company"
          />
        </div>
      </div>

      <div>
        <label htmlFor="service" className="block text-sm font-medium text-charcoal mb-1.5">
          Service You&apos;re Interested In
        </label>
        <select
          id="service"
          value={formData.service}
          onChange={(e) => setFormData({ ...formData, service: e.target.value })}
          className="w-full px-4 py-3 rounded-lg border border-grey-border bg-white text-charcoal text-sm focus:outline-none focus:ring-2 focus:ring-royal/20 focus:border-royal transition-colors"
        >
          <option value="">Select a service</option>
          {serviceOptions.map((s) => (
            <option key={s} value={s}>{s}</option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="message" className="block text-sm font-medium text-charcoal mb-1.5">
          Project Details <span className="text-red-500">*</span>
        </label>
        <textarea
          id="message"
          rows={5}
          value={formData.message}
          onChange={(e) => setFormData({ ...formData, message: e.target.value })}
          className={`w-full px-4 py-3 rounded-lg border ${errors.message ? 'border-red-400' : 'border-grey-border'} bg-white text-charcoal text-sm focus:outline-none focus:ring-2 focus:ring-royal/20 focus:border-royal transition-colors resize-none`}
          placeholder="Tell us about your project, requirements, or business challenges..."
        />
        {errors.message && (
          <p className="mt-1 text-xs text-red-500 flex items-center gap-1">
            <AlertCircle className="w-3 h-3" /> {errors.message}
          </p>
        )}
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="btn-primary w-full sm:w-auto disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {isSubmitting ? (
          <>
            <Loader2 className="w-4 h-4 animate-spin mr-2" />
            Sending...
          </>
        ) : (
          <>
            <Send className="w-4 h-4 mr-2" />
            Send Message
          </>
        )}
      </button>
    </form>
  );
}
