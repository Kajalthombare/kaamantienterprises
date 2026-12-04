import { notFound } from 'next/navigation';
import { createPageMetadata } from '@/lib/metadata';
import { getServiceBySlug } from '@/data/services';
import { ServicePageContent } from '@/components/services/ServicePageContent';

const service = getServiceBySlug('digital-transformation')!;

export const metadata = createPageMetadata({
  title: service.metaTitle,
  description: service.metaDescription,
  path: `/${service.slug}`,
  keywords: service.keywords,
});

export default function DigitalTransformationPage() {
  if (!service) notFound();
  return <ServicePageContent service={service} />;
}
