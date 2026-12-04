import { notFound } from 'next/navigation';
import { createPageMetadata } from '@/lib/metadata';
import { getServiceBySlug } from '@/data/services';
import { ServicePageContent } from '@/components/services/ServicePageContent';

const service = getServiceBySlug('inventory-management-software')!;

export const metadata = createPageMetadata({
  title: service.metaTitle,
  description: service.metaDescription,
  path: `/${service.slug}`,
  keywords: service.keywords,
});

export default function InventoryManagementSoftwarePage() {
  if (!service) notFound();
  return <ServicePageContent service={service} />;
}
