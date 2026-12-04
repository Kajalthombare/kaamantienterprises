import { createPageMetadata } from '@/lib/metadata';
import { getServiceBySlug } from '@/data/services';
import { ServicePageContent } from '@/components/services/ServicePageContent';

const service = getServiceBySlug('inventory-management-software')!;

export const metadata = createPageMetadata({
  title: service.metaTitle,
  description: service.metaDescription,
  path: `/${service.slug}`,
  keywords: service.keywords,
  noIndex: true,
});

export default function LegacyInventoryManagementPage() {
  return <ServicePageContent service={service} />;
}
