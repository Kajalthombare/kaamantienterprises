import type { Metadata } from 'next';
import { Code2, Layers, Workflow, Wrench, Database, Shield } from 'lucide-react';
import { ServiceDetailLayout } from '@/components/services/ServiceDetailLayout';

export const metadata: Metadata = {
  title: 'Custom Software Development',
  description: 'Custom software development services by Kaamanti Enterprises. Tailored business applications, web apps, workflow systems and industry-specific software solutions.',
};

export default function CustomSoftwarePage() {
  return (
    <ServiceDetailLayout
      title="Custom Software Development"
      heroSubtitle="Tailored applications designed to match your unique business processes and operational requirements."
      mainIcon={Code2}
      overviewTitle="Software Built Around Your Business"
      overviewParagraphs={[
        "Off-the-shelf software forces you to adapt your business to its limitations. Custom software does the opposite — it adapts to the way you work. At Kaamanti Enterprises, we design and develop applications that match your exact business processes, eliminating workarounds and inefficiencies.",
        "Whether you need a comprehensive business management platform, a specialised workflow system, or an application unique to your industry, we build it from scratch with clean architecture, intuitive interfaces and scalable technology.",
        "Our development process begins with understanding — your operations, your team, your challenges. This business-first approach ensures that every feature we build serves a real purpose and delivers measurable value.",
      ]}
      features={[
        { icon: Code2, title: 'Business Management Applications', description: 'End-to-end platforms to manage operations, teams, clients and business processes from a single interface.' },
        { icon: Layers, title: 'Custom Web Applications', description: 'Browser-based applications with responsive design, real-time features and secure user management.' },
        { icon: Workflow, title: 'Workflow Management Systems', description: 'Automated workflows that enforce business rules, track progress and eliminate manual bottlenecks.' },
        { icon: Wrench, title: 'Industry-Specific Software', description: 'Specialised solutions for manufacturing, healthcare, education, trading and service industries.' },
        { icon: Database, title: 'API Development & Integration', description: 'Connect your systems with robust APIs and integrate with third-party services and platforms.' },
        { icon: Shield, title: 'Legacy System Modernisation', description: 'Upgrade outdated systems to modern, maintainable architectures without disrupting your operations.' },
      ]}
      useCasesTitle="Built for Businesses Like Yours"
      useCasesIntro="Our custom software solutions serve businesses across industries that need technology tailored to their specific workflows."
      useCases={[
        'Manufacturing businesses needing production and order tracking',
        'Service companies managing projects, teams and client relationships',
        'Trading firms requiring purchase, sales and inventory coordination',
        'Healthcare organisations with patient management needs',
        'Educational institutions needing administration platforms',
        'Any business with unique processes that generic software cannot handle',
      ]}
      approach={[
        { title: 'Discovery & Requirements', description: 'We study your business processes, interview stakeholders and document detailed requirements.' },
        { title: 'Architecture & Design', description: 'We design the system architecture, database structure and user interface before coding begins.' },
        { title: 'Iterative Development', description: 'We build in sprints, delivering working features regularly so you can review and provide feedback.' },
        { title: 'Testing & Deployment', description: 'Thorough testing followed by smooth deployment and team training to ensure successful adoption.' },
      ]}
    />
  );
}
