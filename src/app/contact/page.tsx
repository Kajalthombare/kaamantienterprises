import type { Metadata } from 'next';
import { Mail, Phone, MapPin, Clock, MessageCircle, Linkedin, Instagram } from 'lucide-react';
import { PageHero } from '@/components/ui/PageHero';
import { ContactForm } from '@/components/ui/ContactForm';

export const metadata: Metadata = {
  title: 'Contact Us',
  description: 'Get in touch with Kaamanti Enterprises for custom software development, IT solutions and technology consulting. Request a free consultation today.',
};

const contactInfo = [
  {
    icon: Mail,
    title: 'Email Us',
    value: 'kaamanti22@gmail.com',
    href: 'mailto:kaamanti22@gmail.com',
    description: 'We respond within 24 hours.',
  },
  {
    icon: Phone,
    title: 'Call Us',
    value: '+91 81694 15273',
    href: 'tel:+918169415273',
    description: 'Monday – Saturday, 10 AM – 7 PM IST',
  },
  {
    icon: MapPin,
    title: 'Visit Us',
    value: '[Your Office Address]',
    href: undefined,
    description: '[City, State, India]',
  },
  {
    icon: Clock,
    title: 'Business Hours',
    value: 'Mon – Sat, 10:00 AM – 7:00 PM',
    href: undefined,
    description: 'Indian Standard Time (IST)',
  },
];

export default function ContactPage() {
  return (
    <>
      <PageHero
        title="Get In Touch"
        subtitle="Have a project in mind or want to learn how we can help your business? We'd love to hear from you."
        breadcrumbs={[{ name: 'Home', href: '/' }, { name: 'Contact' }]}
      />

      <section className="section-padding bg-white">
        <div className="container-max">
          <div className="grid lg:grid-cols-5 gap-10 lg:gap-12">
            {/* Left — Contact Info */}
            <div className="lg:col-span-2 space-y-6">
              <div>
                <h2 className="text-2xl font-bold text-navy mb-2">Let&apos;s Start a Conversation</h2>
                <p className="text-grey-text leading-relaxed">
                  Whether you have a detailed project brief or just an idea, reach out and we&apos;ll help you figure out the next steps.
                </p>
              </div>

              <div className="space-y-4">
                {contactInfo.map((item) => (
                  <div key={item.title} className="flex items-start gap-4 p-4 rounded-xl border border-grey-border hover:border-royal/20 hover:shadow-md transition-all duration-300">
                    <div className="w-10 h-10 rounded-lg bg-royal/10 flex items-center justify-center shrink-0">
                      <item.icon className="w-5 h-5 text-royal" />
                    </div>
                    <div>
                      <h3 className="text-sm font-semibold text-navy">{item.title}</h3>
                      {item.href ? (
                        <a href={item.href} className="text-sm text-royal hover:underline">{item.value}</a>
                      ) : (
                        <p className="text-sm text-charcoal">{item.value}</p>
                      )}
                      <p className="text-xs text-grey-text mt-0.5">{item.description}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Alternative Contact */}
              <div className="p-5 rounded-xl bg-grey-bg border border-grey-border">
                <h3 className="text-sm font-semibold text-navy mb-3">Other Ways to Reach Us</h3>
                <div className="space-y-3">
                  <a
                    href="https://wa.me/918169415273?text=Hello%20Kaamanti%20Enterprises"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 text-sm text-grey-text hover:text-green-600 transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" />
                    WhatsApp — Quick Enquiry
                  </a>
                  <a
                    href="https://www.linkedin.com/in/kaamanti-enterprises-65b412452/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 text-sm text-grey-text hover:text-royal transition-colors"
                  >
                    <Linkedin className="w-4 h-4" />
                    Connect on LinkedIn
                  </a>
                  <a
                    href="https://www.instagram.com/kaamanti_enterprises/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 text-sm text-grey-text hover:text-royal transition-colors"
                  >
                    <Instagram className="w-4 h-4" />
                    Follow on Instagram
                  </a>
                </div>
              </div>

              <p className="text-xs text-grey-text italic">
                Google Maps integration will be added once the office address is confirmed.
              </p>
            </div>

            {/* Right — Contact Form */}
            <div className="lg:col-span-3">
              <div className="card">
                <h3 className="text-xl font-bold text-navy mb-6">Send Us a Message</h3>
                <ContactForm />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
