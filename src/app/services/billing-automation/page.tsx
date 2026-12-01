import type { Metadata } from 'next';
import { Receipt, CreditCard, BarChart3, FileOutput, Workflow, Clock } from 'lucide-react';
import { ServiceDetailLayout } from '@/components/services/ServiceDetailLayout';

export const metadata: Metadata = {
  title: 'Billing & Business Automation',
  description: 'Billing automation and business workflow solutions by Kaamanti Enterprises. Invoice management, payment tracking, financial dashboards and automated reporting.',
};

export default function BillingAutomationPage() {
  return (
    <ServiceDetailLayout
      title="Billing & Business Automation"
      heroSubtitle="Streamlined invoicing, payment tracking and automated business workflows that save time and reduce errors."
      mainIcon={Receipt}
      overviewTitle="Automate the Work That Slows You Down"
      overviewParagraphs={[
        "Manual billing processes are time-consuming, error-prone and difficult to scale. Our billing and automation solutions eliminate repetitive tasks, ensure accuracy and give you a clear, real-time view of your financial operations.",
        "From generating professional invoices to tracking payments, sending automated reminders and producing financial reports, our systems handle the entire billing lifecycle. Your team spends less time on paperwork and more time on growing the business.",
        "Beyond billing, we automate broader business workflows — approval chains, notifications, report generation and data processing — creating a more efficient, error-free operation across your entire organisation.",
      ]}
      features={[
        { icon: Receipt, title: 'Invoice Generation & Management', description: 'Create professional invoices with custom templates, automatic numbering, tax calculations and PDF export.' },
        { icon: CreditCard, title: 'Payment Tracking & Reminders', description: 'Track payment status in real-time and send automated reminders for overdue invoices.' },
        { icon: BarChart3, title: 'Financial Dashboards', description: 'Visual dashboards showing revenue, outstanding payments, cash flow trends and financial KPIs.' },
        { icon: FileOutput, title: 'Automated Report Generation', description: 'Schedule daily, weekly or monthly financial reports delivered automatically to stakeholders.' },
        { icon: Workflow, title: 'Business Workflow Automation', description: 'Automate approval processes, notifications, data entry and other repetitive business tasks.' },
        { icon: Clock, title: 'Recurring Billing & Subscriptions', description: 'Set up recurring invoices for subscription-based services with automatic generation and delivery.' },
      ]}
      useCasesTitle="Perfect for Service & Trading Businesses"
      useCasesIntro="Our billing and automation solutions are ideal for businesses that handle frequent transactions and need operational efficiency."
      useCases={[
        'Service businesses managing client billing and project invoicing',
        'Freelancers and consultants tracking time-based billing',
        'Trading companies with high-volume purchase and sales invoicing',
        'Agencies managing multiple client accounts and retainers',
        'Subscription-based businesses with recurring revenue models',
        'Any business looking to reduce manual data entry and paperwork',
      ]}
      approach={[
        { title: 'Process Mapping', description: 'We map your current billing and workflow processes to identify automation opportunities.' },
        { title: 'Solution Design', description: 'We design invoice templates, automation rules, approval workflows and reporting dashboards.' },
        { title: 'Development & Testing', description: 'We build and rigorously test every workflow to ensure accuracy and reliability.' },
        { title: 'Go-Live & Optimisation', description: 'We deploy the system, train your team and continuously optimise based on real usage patterns.' },
      ]}
    />
  );
}
