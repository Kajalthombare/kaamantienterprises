import type { Metadata } from 'next';
import { Globe, Smartphone, Search, Zap, Palette, Shield } from 'lucide-react';
import { ServiceDetailLayout } from '@/components/services/ServiceDetailLayout';

export const metadata: Metadata = {
  title: 'Website Development',
  description: 'Professional website development by Kaamanti Enterprises. Corporate websites, business websites, portfolio sites, landing pages and responsive web design.',
};

export default function WebDevelopmentPage() {
  return (
    <ServiceDetailLayout
      title="Website Development"
      heroSubtitle="Professional, responsive websites that establish your digital presence and drive business growth."
      mainIcon={Globe}
      overviewTitle="Your Digital Presence, Done Right"
      overviewParagraphs={[
        "Your website is often the first interaction a potential client has with your business. It needs to be professional, fast, mobile-friendly and designed to communicate your value clearly. We build websites that make a strong first impression and convert visitors into enquiries.",
        "We go beyond aesthetics. Every website we develop is built with clean code, search engine optimisation, fast loading speeds and responsive design that works flawlessly on every device. The result is a website that looks great, ranks well and performs reliably.",
        "Whether you need a corporate website to establish credibility, a business website to showcase your services, a portfolio to display your work, or a landing page to drive conversions — we build it with the same attention to quality and detail.",
      ]}
      features={[
        { icon: Globe, title: 'Corporate Websites', description: 'Professional multi-page websites that establish credibility and communicate your brand identity effectively.' },
        { icon: Smartphone, title: 'Responsive Design', description: 'Websites that look and function perfectly on desktops, tablets and mobile devices — no compromises.' },
        { icon: Search, title: 'SEO Optimisation', description: 'Built-in search engine optimisation with proper meta tags, structured data, fast loading and clean URLs.' },
        { icon: Zap, title: 'Performance Focused', description: 'Optimised code, compressed images and modern hosting for lightning-fast page load speeds.' },
        { icon: Palette, title: 'Custom Design', description: 'Unique designs tailored to your brand — no generic templates or cookie-cutter layouts.' },
        { icon: Shield, title: 'Secure & Reliable', description: 'SSL certificates, security best practices and reliable hosting for a website you can depend on.' },
      ]}
      useCasesTitle="Websites for Every Business"
      useCasesIntro="We build websites for businesses of all sizes and industries, each designed to meet specific goals."
      useCases={[
        'Startups needing a professional online presence quickly',
        'Established businesses refreshing an outdated website',
        'Professional service firms showcasing expertise and case studies',
        'Product companies needing feature-rich marketing websites',
        'Agencies and freelancers building portfolio websites',
        'Businesses launching specific campaigns with targeted landing pages',
      ]}
      approach={[
        { title: 'Strategy & Planning', description: 'We define your website goals, target audience, sitemap and content strategy.' },
        { title: 'UI/UX Design', description: 'We create wireframes and visual designs that align with your brand and user expectations.' },
        { title: 'Development', description: 'We build with modern frameworks, ensuring clean code, fast performance and SEO readiness.' },
        { title: 'Launch & Support', description: 'We handle deployment, analytics setup and provide ongoing maintenance and updates.' },
      ]}
    />
  );
}
