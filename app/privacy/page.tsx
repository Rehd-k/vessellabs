'use client';

import React, { useState } from 'react';
import { ChevronDown, Lock, Eye, Share2 } from 'lucide-react';
import Link from 'next/link';
import { SecondaryPageShell } from '../component/SecondaryPageShell';

interface PolicySection {
  title: string;
  content: string;
}

const AccordionItem = ({
  section,
  isOpen,
  onToggle,
}: {
  section: PolicySection;
  index: number;
  isOpen: boolean;
  onToggle: () => void;
}) => (
  <div className="glass-card overflow-hidden rounded-xl">
    <button
      onClick={onToggle}
      className="flex w-full items-center justify-between p-6 transition-colors"
    >
      <h3 className="text-left font-display text-lg font-semibold text-on-surface">{section.title}</h3>
      <ChevronDown
        className={`h-5 w-5 text-surface-tint transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}
      />
    </button>
    {isOpen && (
      <div
        className="border-t border-glass-border px-6 py-4"
        style={{
          animation: `slideDown 0.3s ease-out forwards`,
        }}
      >
        <p className="leading-relaxed text-on-surface-variant">{section.content}</p>
      </div>
    )}
  </div>
);

export default function PrivacyPolicyPage() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const policySections: PolicySection[] = [
    {
      title: '1. Information We Collect',
      content:
        'We collect information you provide directly to us, such as when you create an account, subscribe to our services, or contact us for support. This includes your name, email address, company information, and payment details. We also automatically collect certain information about your device and usage patterns, including IP addresses, browser type, pages visited, and time spent on our platform. This data helps us improve our services and understand how users interact with Vessel Studio.',
    },
    {
      title: '2. How We Use Your Information',
      content:
        'We use the information we collect to provide, maintain, and improve our services, process transactions, send you service-related announcements and support messages, respond to your inquiries, and send marketing communications (with your consent). We may also use your information to detect and prevent fraud, enforce our terms of service, and comply with legal obligations. All processing is done in accordance with applicable data protection regulations.',
    },
    {
      title: '3. Information Sharing & Disclosure',
      content:
        'We do not sell or rent your personal information to third parties. We may share your information with service providers who assist us in operating our website and conducting our business, such as payment processors and cloud hosting providers. These vendors are contractually obligated to use your information only to provide services to us. We may also disclose information when required by law or when we believe in good faith that disclosure is necessary to protect our rights, your safety, or the safety of others.',
    },
    {
      title: '4. Data Security',
      content:
        'We implement comprehensive security measures to protect your personal information, including encryption, secure socket layer (SSL) technology, and regular security audits. Our infrastructure is hosted on enterprise-grade cloud platforms with multiple layers of security. While we strive to protect your information, no security system is impenetrable. We encourage you to use strong passwords and to never share your login credentials with others.',
    },
    {
      title: '5. Your Privacy Rights',
      content:
        'Depending on your location, you may have certain rights regarding your personal data, including the right to access, correct, delete, or port your data. You can manage your account preferences through your dashboard. To exercise these rights or submit a privacy request, please contact us at privacy@jointhevessel.com. We will respond to valid requests within 30 days or as required by applicable law.',
    },
    {
      title: '6. Cookies & Tracking Technologies',
      content:
        'We use cookies and similar tracking technologies to enhance your user experience and analyze how you use our platform. These include session cookies (which expire when you close your browser) and persistent cookies (which remain on your device). You can control cookie preferences through your browser settings. Please note that disabling cookies may affect the functionality of certain features of our platform.',
    },
    {
      title: '7. Third-Party Links',
      content:
        'Our website may contain links to third-party websites and services that are not operated by us. This Privacy Policy applies only to information collected through our website. We are not responsible for the privacy practices of third-party websites. We encourage you to review the privacy policies of any third-party services before providing your personal information.',
    },
    {
      title: '8. International Data Transfers',
      content:
        'Your information may be transferred to and processed in countries other than the country where you reside. These countries may have data protection laws that differ from your home country. By using our services, you consent to the transfer of your information to countries outside your country of residence, including the United States.',
    },
    {
      title: "9. Children's Privacy",
      content:
        "Our services are not intended for children under the age of 13. We do not knowingly collect personal information from children under 13. If we become aware that we have collected personal information from a child under 13, we will take steps to delete such information and terminate the child's account. Please contact us immediately if you believe we have collected information from a child under 13.",
    },
    {
      title: '10. Policy Updates',
      content:
        'We may update this Privacy Policy periodically to reflect changes in our practices, technology, legal requirements, or other factors. We will notify you of any material changes by posting the updated policy on our website and updating the "Last Updated" date. Your continued use of our services following the posting of changes constitutes your acceptance of the revised Privacy Policy.',
    },
  ];

  return (
    <SecondaryPageShell rhythm="ice">
      <style>{`
        @keyframes slideDown {
          from {
            opacity: 0;
            transform: translateY(-10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>

      <section className="px-5 pb-16 pt-8 md:px-12 xl:px-20">
        <div className="mx-auto max-w-4xl text-center">
          <h1 className="mb-6 font-display text-4xl font-bold text-primary sm:text-5xl md:text-6xl">
            Privacy Policy
          </h1>
          <p className="text-xl text-on-surface-variant">Last Updated: December 2024</p>
        </div>
      </section>

      <section className="px-5 py-16 md:px-12 xl:px-20">
        <div className="mx-auto max-w-5xl">
          <div className="mb-12 grid grid-cols-1 gap-6 md:grid-cols-3">
            <div className="glass-card rounded-xl p-6">
              <Lock className="mb-4 h-8 w-8 text-surface-tint" />
              <h3 className="mb-2 font-display text-lg font-semibold text-on-surface">Your Data is Safe</h3>
              <p className="text-sm text-on-surface-variant">
                Enterprise-grade encryption protects all your information
              </p>
            </div>

            <div className="glass-card rounded-xl p-6">
              <Eye className="mb-4 h-8 w-8 text-surface-tint" />
              <h3 className="mb-2 font-display text-lg font-semibold text-on-surface">Transparency First</h3>
              <p className="text-sm text-on-surface-variant">
                We clearly explain how we collect and use your data
              </p>
            </div>

            <div className="glass-card rounded-xl p-6">
              <Share2 className="mb-4 h-8 w-8 text-surface-tint" />
              <h3 className="mb-2 font-display text-lg font-semibold text-on-surface">Your Control</h3>
              <p className="text-sm text-on-surface-variant">
                You have full control over your personal information
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="px-5 py-12 md:px-12 xl:px-20">
        <div className="mx-auto max-w-3xl">
          <div className="glass-card rounded-xl p-8">
            <h2 className="mb-4 font-display text-2xl font-bold text-on-surface">
              Our Commitment to Your Privacy
            </h2>
            <p className="mb-4 leading-relaxed text-on-surface-variant">
              At Vessel Studio, we respect your privacy and are committed to protecting your personal data. This
              Privacy Policy explains how we collect, use, disclose, and safeguard your information when you use
              our website and services.
            </p>
            <p className="leading-relaxed text-on-surface-variant">
              Please read this Privacy Policy carefully. If you do not agree with our policies and practices,
              please do not use our services. By accessing and using Vessel Studio, you acknowledge that you have
              read, understood, and agree to be bound by all the terms of this Privacy Policy.
            </p>
          </div>
        </div>
      </section>

      <section className="px-5 py-16 md:px-12 xl:px-20">
        <div className="mx-auto max-w-3xl">
          <h2 className="mb-8 font-display text-3xl font-bold text-primary">Policy Details</h2>
          <div className="space-y-4">
            {policySections.map((section, index) => (
              <AccordionItem
                key={index}
                section={section}
                index={index}
                isOpen={openIndex === index}
                onToggle={() => setOpenIndex(openIndex === index ? null : index)}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="px-5 py-16 md:px-12 xl:px-20">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="mb-6 font-display text-3xl font-bold text-primary">
            Questions About Our Privacy Policy?
          </h2>
          <p className="mb-8 text-on-surface-variant">
            If you have any questions or concerns about our Privacy Policy or our privacy practices, please contact
            us at:
          </p>
          <div className="glass-card mb-8 rounded-xl p-8">
            <p className="mb-2 text-on-surface-variant">privacy@jointhevessel.com</p>
            <p className="text-on-surface-variant">Vessel Studio, Uyo, Akwa Ibom State, Nigeria</p>
          </div>
          <Link href="/contact" className="btn-primary-bloom inline-block rounded-full px-8 py-3 font-semibold">
            Contact Us
          </Link>
        </div>
      </section>
    </SecondaryPageShell>
  );
}
