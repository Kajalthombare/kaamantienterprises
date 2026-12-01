import type { Metadata } from 'next';
import { BarChart3, PieChart, Activity, Eye, Database, Bell } from 'lucide-react';
import { ServiceDetailLayout } from '@/components/services/ServiceDetailLayout';

export const metadata: Metadata = {
  title: 'Dashboard & Data Solutions',
  description: 'Business intelligence dashboards and data solutions by Kaamanti Enterprises. Data visualisation, automated reporting, real-time analytics and custom KPI tracking.',
};

export default function DashboardDataPage() {
  return (
    <ServiceDetailLayout
      title="Dashboard & Data Solutions"
      heroSubtitle="Interactive dashboards and reporting systems that turn your business data into actionable insights."
      mainIcon={BarChart3}
      overviewTitle="See Your Business Clearly"
      overviewParagraphs={[
        "Most businesses have more data than they know what to do with — scattered across spreadsheets, databases and disconnected systems. Our dashboard and data solutions bring everything together into clear, visual interfaces that help you understand what is happening in your business at a glance.",
        "We build interactive dashboards that display your most important metrics in real-time, automated reports that arrive in your inbox on schedule, and analytics tools that help you spot trends, identify problems and make confident decisions.",
        "Whether you need a management dashboard for executive overview, operational dashboards for day-to-day monitoring, or analytical tools for deep data exploration, we design solutions that match your specific business intelligence needs.",
      ]}
      features={[
        { icon: BarChart3, title: 'Business Intelligence Dashboards', description: 'Centralised dashboards displaying KPIs, metrics and performance indicators in real-time visual formats.' },
        { icon: PieChart, title: 'Interactive Data Visualisation', description: 'Charts, graphs and visual elements that make complex data easy to understand and explore.' },
        { icon: Activity, title: 'Automated Reporting Systems', description: 'Scheduled reports generated and delivered automatically — daily, weekly or monthly — without manual effort.' },
        { icon: Eye, title: 'Real-Time Analytics', description: 'Live data feeds and real-time updates so you always see the current state of your business.' },
        { icon: Database, title: 'Data Integration & Aggregation', description: 'Pull data from multiple sources into a unified view — databases, APIs, spreadsheets and third-party tools.' },
        { icon: Bell, title: 'Custom KPI Tracking', description: 'Define and track the metrics that matter most to your business with custom alerts and thresholds.' },
      ]}
      useCasesTitle="Data Solutions for Decision Makers"
      useCasesIntro="Our dashboard solutions are designed for teams and leaders who need clear visibility into business performance."
      useCases={[
        'Management teams needing a unified business overview',
        'Operations managers monitoring daily performance metrics',
        'Sales teams tracking targets, pipelines and conversion rates',
        'Finance teams with reporting and compliance requirements',
        'Marketing teams measuring campaign performance and ROI',
        'Any data-driven business seeking better visibility and insights',
      ]}
      approach={[
        { title: 'Data Assessment', description: 'We identify your data sources, key metrics and reporting requirements across departments.' },
        { title: 'Dashboard Design', description: 'We design intuitive layouts, choose the right chart types and plan the data flow architecture.' },
        { title: 'Build & Integrate', description: 'We build the dashboards, connect data sources and implement real-time update mechanisms.' },
        { title: 'Deploy & Iterate', description: 'We deploy, gather user feedback and refine the dashboards to ensure maximum usability and value.' },
      ]}
    />
  );
}
