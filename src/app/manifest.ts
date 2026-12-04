import type { MetadataRoute } from 'next';

export const dynamic = 'force-static';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Kaamanti Enterprises — IT Solutions & Custom Software',
    short_name: 'Kaamanti',
    description:
      'Custom software development, intelligent websites, InvenPro inventory management, and business automation solutions.',
    start_url: '/',
    display: 'standalone',
    background_color: '#050B18',
    theme_color: '#00D9FF',
    icons: [
      {
        src: '/icon.svg',
        sizes: 'any',
        type: 'image/svg+xml',
      },
    ],
  };
}
