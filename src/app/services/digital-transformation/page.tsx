import type { Metadata } from 'next';
import { Compass, GitBranch, Puzzle, LineChart, RefreshCw, CheckCircle } from 'lucide-react';
import { ServiceDetailLayout } from '@/components/services/ServiceDetailLayout';

export const metadata: Metadata = {
  title: 'Digital Transformation Consulting',
  description: 'Digital transformation consulting by Kaamanti Enterprises. Business process analysis, digital workflow improvement, software integration and technology consulting.',
};

export default function DigitalTransformationPage() {
  return (
    <ServiceDetailLayout
      title="Digital Transformation Consulting"
      heroSubtitle="Strategic guidance to modernise your business processes and implement the right technology solutions."
      mainIcon={Compass}
      overviewTitle="Transform How Your Business Operates"
      overviewParagraphs={[
        "Digital transformation is not about adopting technology for the sake of it — it is about finding the right technology to solve real business problems. Many businesses struggle with manual processes, disconnected systems and outdated tools that slow down operations and limit growth.",
        "Our consulting service starts with a thorough analysis of your current business processes. We identify bottlenecks, inefficiencies and opportunities where technology can make a meaningful difference. Then we create a practical, phased roadmap that transforms your operations without disrupting your day-to-day work.",
        "We are not just consultants who hand over a document and leave. We work with you to implement the recommendations, build the solutions and ensure your team is equipped to work with the new systems effectively.",
      ]}
      features={[
        { icon: Compass, title: 'Business Process Analysis', description: 'Detailed mapping and analysis of your current workflows to identify inefficiencies and improvement opportunities.' },
        { icon: GitBranch, title: 'Digital Workflow Improvement', description: 'Redesign manual and paper-based processes into streamlined digital workflows that save time and reduce errors.' },
        { icon: Puzzle, title: 'Software Integration Strategy', description: 'Connect disconnected systems and tools into a unified ecosystem that shares data and works together.' },
        { icon: LineChart, title: 'Technology Consulting & Roadmaps', description: 'Practical technology roadmaps with prioritised initiatives, timelines and budget considerations.' },
        { icon: RefreshCw, title: 'Change Management Support', description: 'Help your team adapt to new systems with training, documentation and ongoing support during the transition.' },
        { icon: CheckCircle, title: 'Performance Optimisation', description: 'Continuous monitoring and optimisation of implemented solutions to maximise their business impact.' },
      ]}
      useCasesTitle="For Businesses Ready to Evolve"
      useCasesIntro="Our consulting services are designed for businesses that recognise the need for technology but are unsure where to start or how to prioritise."
      useCases={[
        'Businesses still relying on manual processes, spreadsheets and paper-based systems',
        'Companies with multiple disconnected software tools that do not share data',
        'Growing businesses that need scalable systems to support expansion',
        'Organisations planning technology investments and needing objective guidance',
        'Teams frustrated by inefficient workflows and repetitive manual tasks',
        'Business leaders who want to leverage technology but lack in-house IT expertise',
      ]}
      approach={[
        { title: 'Assessment', description: 'We conduct a comprehensive review of your current processes, tools and technology landscape.' },
        { title: 'Strategy', description: 'We develop a prioritised digital transformation roadmap aligned with your business goals and budget.' },
        { title: 'Implementation', description: 'We work alongside your team to implement solutions, integrate systems and automate workflows.' },
        { title: 'Optimisation', description: 'We monitor results, gather feedback and refine the solutions to ensure long-term success.' },
      ]}
    />
  );
}
