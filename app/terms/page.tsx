'use client';

import React, { useState } from 'react';
import { FileText, AlertCircle, CheckCircle, Scale, ChevronDown } from 'lucide-react';
import Link from 'next/link';
import { SecondaryPageShell } from '../component/SecondaryPageShell';

interface TermsSection {
  title: string;
  subsections?: { subtitle: string; content: string }[];
  content?: string;
}

const TermsAccordion = ({
  section,
  isOpen,
  onToggle,
}: {
  section: TermsSection;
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
        className="space-y-4 border-t border-glass-border px-6 py-4"
        style={{
          animation: `slideDown 0.3s ease-out forwards`,
        }}
      >
        {section.subsections ? (
          section.subsections.map((sub, idx) => (
            <div key={idx}>
              <h4 className="mb-2 font-semibold text-surface-tint">{sub.subtitle}</h4>
              <p className="leading-relaxed text-on-surface-variant">{sub.content}</p>
            </div>
          ))
        ) : (
          <p className="leading-relaxed text-on-surface-variant">{section.content}</p>
        )}
      </div>
    )}
  </div>
);

export default function TermsOfServicePage() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const termsSections: TermsSection[] = [
    {
      title: '1. Acceptance of Terms',
      content:
        'By accessing and using Vessel Studio ("the Service"), you agree to be bound by these Terms of Service. If you do not agree to these terms, please do not use our service. We reserve the right to modify these terms at any time, and your continued use of the Service following such modifications constitutes your acceptance of the updated Terms of Service.',
    },
    {
      title: '2. User Accounts',
      subsections: [
        {
          subtitle: 'Account Registration',
          content:
            'To use certain features of the Service, you must create an account and provide accurate, complete, and current information. You are responsible for maintaining the confidentiality of your account credentials and for all activities that occur under your account.',
        },
        {
          subtitle: 'Account Responsibility',
          content:
            'You agree to notify us immediately of any unauthorized use of your account. We are not responsible for any loss or damage arising from your failure to maintain account security. You are solely responsible for all content posted and actions taken from your account.',
        },
      ],
    },
    {
      title: '3. Permitted Uses',
      subsections: [
        {
          subtitle: 'License Grant',
          content:
            'We grant you a limited, non-exclusive, non-transferable license to use the Service for your personal or business purposes in accordance with these terms. This license does not include the right to reverse engineer, decompile, or create derivative works based on our software.',
        },
        {
          subtitle: 'Restrictions',
          content:
            'You may not: (a) copy, reproduce, or distribute the Service or its content; (b) modify, adapt, or create derivative works; (c) use the Service for any illegal or unauthorized purpose; (d) harass, abuse, or harm other users; (e) attempt to gain unauthorized access to the Service or its systems.',
        },
      ],
    },
    {
      title: '4. Content & Intellectual Property',
      content:
        'All content provided by Vessel Studio, including text, graphics, logos, and software, is our exclusive property or that of our content suppliers. You retain ownership of any content you upload, but grant us a worldwide license to use, reproduce, and distribute your content as necessary to provide the Service. You represent and warrant that you own or have obtained all necessary rights to any content you submit.',
    },
    {
      title: '5. Limitations of Liability',
      content:
        'To the maximum extent permitted by law, Vessel Studio shall not be liable for any indirect, incidental, special, or consequential damages arising from your use of or inability to use the Service. Our total liability shall not exceed the fees paid by you in the 12 months preceding the claim. Some jurisdictions do not allow limitations on liability, so this may not apply to you.',
    },
    {
      title: '6. Disclaimer of Warranties',
      content:
        'The Service is provided on an "as-is" and "as-available" basis. We make no warranties, either express or implied, regarding the Service, including but not limited to warranties of merchantability, fitness for a particular purpose, or non-infringement. We do not warrant that the Service will be uninterrupted or error-free.',
    },
    {
      title: '7. Payment Terms',
      subsections: [
        {
          subtitle: 'Fees & Billing',
          content:
            'You agree to pay all fees stated in your subscription plan. Fees are billed in advance on a monthly or annual basis depending on your plan. We reserve the right to change fees with 30 days notice.',
        },
        {
          subtitle: 'Refunds & Cancellations',
          content:
            'All fees are non-refundable except as required by law. You may cancel your subscription at any time through your account settings. Cancellation takes effect at the end of your current billing cycle.',
        },
      ],
    },
    {
      title: '8. Termination',
      content:
        'We may terminate or suspend your account and access to the Service immediately, without prior notice or liability, for any reason whatsoever, including if you breach these Terms of Service. You may terminate your account at any time by discontinuing use of the Service and canceling your subscription.',
    },
    {
      title: '9. Indemnification',
      content:
        'You agree to indemnify and hold harmless Vessel Studio and its officers, employees, and agents from any claims, damages, losses, and expenses arising from your use of the Service or violation of these Terms of Service. This includes all attorney fees and court costs associated with defending such claims.',
    },
    {
      title: '10. Governing Law',
      content:
        'These Terms of Service are governed by and construed in accordance with the laws of the Federal Republic of Nigeria. You agree to submit to the exclusive jurisdiction of the courts located in Uyo, Akwa Ibom State, Nigeria.',
    },
    {
      title: '11. Severability',
      content:
        'If any provision of these Terms of Service is found to be invalid or unenforceable, that provision shall be severed, and the remaining provisions shall remain in full force and effect to the maximum extent permitted by law.',
    },
    {
      title: '12. Entire Agreement',
      content:
        'These Terms of Service, together with our Privacy Policy, constitute the entire agreement between you and Vessel Studio regarding the Service. Any previous agreements, understandings, or negotiations are superseded by this agreement.',
    },
    {
      title: '13. Contact Information',
      content:
        'If you have any questions about these Terms of Service, please contact us at legal@jointhevessel.com or write to us at Vessel Studio, Uyo, Akwa Ibom State, Nigeria.',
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
            Terms of Service
          </h1>
          <p className="text-xl text-on-surface-variant">Last Updated: December 2024</p>
        </div>
      </section>

      <section className="px-5 py-16 md:px-12 xl:px-20">
        <div className="mx-auto max-w-5xl">
          <div className="mb-12 grid grid-cols-1 gap-6 md:grid-cols-3">
            <div className="glass-card rounded-xl p-6">
              <FileText className="mb-4 h-8 w-8 text-surface-tint" />
              <h3 className="mb-2 font-display text-lg font-semibold text-on-surface">Clear Terms</h3>
              <p className="text-sm text-on-surface-variant">Our terms are written clearly and fairly</p>
            </div>

            <div className="glass-card rounded-xl p-6">
              <Scale className="mb-4 h-8 w-8 text-surface-tint" />
              <h3 className="mb-2 font-display text-lg font-semibold text-on-surface">Fair & Legal</h3>
              <p className="text-sm text-on-surface-variant">We respect your rights and comply with law</p>
            </div>

            <div className="glass-card rounded-xl p-6">
              <CheckCircle className="mb-4 h-8 w-8 text-surface-tint" />
              <h3 className="mb-2 font-display text-lg font-semibold text-on-surface">Your Security</h3>
              <p className="text-sm text-on-surface-variant">We protect your account and data</p>
            </div>
          </div>
        </div>
      </section>

      <section className="px-5 py-12 md:px-12 xl:px-20">
        <div className="mx-auto max-w-3xl">
          <div className="glass-card flex gap-4 rounded-xl p-8">
            <AlertCircle className="mt-1 h-6 w-6 shrink-0 text-surface-tint" />
            <div>
              <h2 className="mb-2 font-display text-xl font-bold text-on-surface">In Summary</h2>
              <p className="text-on-surface-variant">
                By using Vessel Studio, you agree to these Terms of Service. You are responsible for your account
                security and the content you create. We provide the Service as-is and limit our liability. Both
                parties retain ownership of their respective intellectual property. For detailed information, see
                the full terms below.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="px-5 py-16 md:px-12 xl:px-20">
        <div className="mx-auto max-w-3xl">
          <h2 className="mb-8 font-display text-3xl font-bold text-primary">Full Terms & Conditions</h2>
          <div className="space-y-4">
            {termsSections.map((section, index) => (
              <TermsAccordion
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
          <h2 className="mb-6 font-display text-3xl font-bold text-primary">Questions About Our Terms?</h2>
          <p className="mb-8 text-on-surface-variant">
            If you have any questions or concerns about our Terms of Service, please do not hesitate to contact us.
          </p>
          <div className="glass-card mb-8 rounded-xl p-8">
            <p className="text-on-surface-variant">📧 legal@jointhevessel.com</p>
          </div>
          <Link href="/contact" className="btn-primary-bloom inline-block rounded-full px-8 py-3 font-semibold">
            Contact Us
          </Link>
        </div>
      </section>
    </SecondaryPageShell>
  );
}
