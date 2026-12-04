'use client';

import { useSearchParams } from 'next/navigation';
import { ContactForm } from '@/components/ui/ContactForm';

export function ContactFormClientWrapper() {
  const params = useSearchParams();
  const serviceParam = params.get('service') || '';
  return <ContactForm defaultService={serviceParam} />;
}
