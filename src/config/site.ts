export const siteConfig = {
  name: 'Kaamanti Enterprises',
  shortName: 'Kaamanti',
  tagline: 'Engineering Digital Solutions. Empowering Businesses.',
  description:
    'Kaamanti Enterprises is an IT solutions and custom software development company serving Navi Mumbai, Panvel, Mumbai, and businesses across India with intelligent websites, custom software, InvenPro inventory management, and business automation.',
  url: (
    process.env.NEXT_PUBLIC_SITE_URL ||
    'https://kaamantienterprises.kaamanti.workers.dev'
  ).replace(/\/+$/, ''),
  allowIndexing: process.env.NEXT_PUBLIC_ALLOW_INDEXING !== 'false',
  email: 'kaamanti22@gmail.com',
  phoneDisplay: '+91 81694 15273',
  phoneHref: 'tel:+918169415273',
  whatsappNumber: '918169415273',
  businessHours: 'Monday – Saturday, 10:00 AM – 7:00 PM IST',
  location: {
    city: 'Panvel',
    region: 'Navi Mumbai',
    state: 'Maharashtra',
    postalCode: '410206',
    country: 'India',
    serviceAreas: ['Panvel', 'Navi Mumbai', 'Mumbai', 'Raigad', 'Maharashtra', 'India'],
  },
  socials: {
    linkedin: 'https://www.linkedin.com/in/kaamanti-enterprises-65b412452/',
    instagram: 'https://www.instagram.com/kaamanti_enterprises/',
  },
  analytics: {
    gaMeasurementId: process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID || '',
    gscVerification: process.env.NEXT_PUBLIC_GSC_VERIFICATION || '',
    bingVerification: process.env.NEXT_PUBLIC_BING_VERIFICATION || '',
  },
} as const;

export function absoluteUrl(path = '/'): string {
  const normalized = path.startsWith('/') ? path : `/${path}`;
  return `${siteConfig.url}${normalized === '/' ? '/' : normalized.endsWith('/') ? normalized : `${normalized}/`}`;
}
