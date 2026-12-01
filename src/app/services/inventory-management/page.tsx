import type { Metadata } from 'next';
import { Package, TrendingUp, Users, FileText, AlertTriangle, BarChart3 } from 'lucide-react';
import { ServiceDetailLayout } from '@/components/services/ServiceDetailLayout';

export const metadata: Metadata = {
  title: 'Inventory Management Solutions',
  description: 'Inventory management software by Kaamanti Enterprises. Real-time stock tracking, purchase management, supplier management, low-stock alerts and reporting.',
};

export default function InventoryManagementPage() {
  return (
    <ServiceDetailLayout
      title="Inventory Management Solutions"
      heroSubtitle="Take full control of your inventory with real-time tracking, automated alerts and comprehensive reporting."
      mainIcon={Package}
      overviewTitle="Never Lose Track of Your Stock Again"
      overviewParagraphs={[
        "Manual inventory tracking leads to stockouts, overstocking, misplaced items and lost revenue. Our inventory management solutions give you complete, real-time visibility into your stock levels, purchase orders and supplier relationships.",
        "Whether you manage a single warehouse or multiple locations, our systems are designed to handle the complexity of modern inventory operations. Track every item from purchase to sale, set automated alerts for low stock, and generate reports that help you make smarter purchasing decisions.",
        "Built with multi-user access control, your team can work simultaneously while maintaining data accuracy and security. Role-based permissions ensure that each user sees only what they need.",
      ]}
      features={[
        { icon: Package, title: 'Real-Time Stock Tracking', description: 'Monitor stock levels across all locations in real-time with automatic updates on every transaction.' },
        { icon: TrendingUp, title: 'Purchase & Sales Management', description: 'Manage purchase orders, sales orders and returns with complete transaction history and audit trails.' },
        { icon: Users, title: 'Supplier Management', description: 'Maintain a comprehensive supplier database with contact details, pricing history and performance tracking.' },
        { icon: FileText, title: 'Inventory Reports & Analytics', description: 'Generate detailed reports on stock levels, movement patterns, valuation and turnover rates.' },
        { icon: AlertTriangle, title: 'Low-Stock Alerts & Notifications', description: 'Set custom thresholds and receive automatic alerts when stock levels drop below minimum quantities.' },
        { icon: BarChart3, title: 'Multi-User Access Control', description: 'Role-based permissions allowing multiple team members to work securely with appropriate access levels.' },
      ]}
      useCasesTitle="Designed for Inventory-Intensive Businesses"
      useCasesIntro="Our inventory solutions are built for businesses where stock management directly impacts profitability and customer satisfaction."
      useCases={[
        'Retail businesses managing product catalogues and store inventory',
        'Wholesale distributors tracking bulk stock and shipments',
        'Manufacturing companies managing raw materials and finished goods',
        'E-commerce businesses coordinating online and warehouse inventory',
        'Pharmacy and medical supply businesses with expiry tracking needs',
        'Multi-location businesses needing centralised inventory visibility',
      ]}
      approach={[
        { title: 'Inventory Audit', description: 'We analyse your current inventory processes, identify pain points and document your specific tracking needs.' },
        { title: 'System Design', description: 'We design the database schema, user workflows and reporting structure tailored to your product categories.' },
        { title: 'Build & Configure', description: 'We develop the system, configure categories, units, alert thresholds and user roles for your business.' },
        { title: 'Data Migration & Training', description: 'We migrate existing inventory data and train your team to use the system effectively from day one.' },
      ]}
    />
  );
}
