import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Kaamanti Enterprises | IT Solutions & Custom Software Development",
    template: "%s | Kaamanti Enterprises",
  },
  description:
    "Kaamanti Enterprises helps businesses simplify operations and grow through customised software, web applications, automation and technology solutions. IT Solutions Company in India.",
  keywords: [
    "IT Solutions Company in India",
    "Custom Software Development",
    "Inventory Management Software",
    "Business Automation Solutions",
    "Website Development Company",
    "Custom Business Applications",
    "Billing Software Development",
  ],
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: "Kaamanti Enterprises",
    title: "Kaamanti Enterprises | IT Solutions & Custom Software Development",
    description:
      "Turning Business Challenges Into Digital Solutions. Custom software, web applications, automation and technology solutions.",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="antialiased">
        <Header />
        <main>{children}</main>
        <Footer />
        <WhatsAppButton />
      </body>
    </html>
  );
}
