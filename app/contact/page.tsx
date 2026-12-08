'use client';

import React, { Suspense, useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { Mail, Phone, MapPin, Send, Zap, Clock, AlertCircle } from 'lucide-react';
import { SecondaryPageShell } from '../component/SecondaryPageShell';
import { fieldClass } from '../component/UIComponents';

const ContactCard = ({
  icon: Icon,
  title,
  content,
  href,
}: {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  content: string;
  href?: string;
}) => (
  <div className="glass-card rounded-xl p-6">
    <Icon className="mb-4 h-8 w-8 text-surface-tint" />
    <h3 className="mb-2 font-display text-lg font-semibold text-on-surface">{title}</h3>
    {href ? (
      <a href={href} className="text-on-surface-variant transition-colors hover:text-primary">
        {content}
      </a>
    ) : (
      <p className="text-on-surface-variant">{content}</p>
    )}
  </div>
);

interface FormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

function ContactContent() {
  const searchParams = useSearchParams();
  const subjectFromQuery = searchParams.get('subject') ?? '';
  const messageFromQuery = searchParams.get('message') ?? '';

  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    subject: subjectFromQuery,
    message: messageFromQuery,
  });
  const [submitted, setSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [errors, setErrors] = useState<Partial<FormData>>({});

  useEffect(() => {
    if (!subjectFromQuery && !messageFromQuery) return;
    setFormData((prev) => ({
      ...prev,
      subject: subjectFromQuery || prev.subject,
      message: messageFromQuery || prev.message,
    }));
  }, [subjectFromQuery, messageFromQuery]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormData]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const validateForm = () => {
    const newErrors: Partial<FormData> = {};
    if (!formData.name.trim()) newErrors.name = 'Name is required';
    if (!formData.email.trim()) newErrors.email = 'Email is required';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) newErrors.email = 'Invalid email';
    if (!formData.subject.trim()) newErrors.subject = 'Subject is required';
    if (!formData.message.trim()) newErrors.message = 'Message is required';
    return newErrors;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors = validateForm();

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setIsLoading(true);
    setSubmitError(null);

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || 'Failed to send message');
      }

      setSubmitted(true);
      setFormData({ name: '', email: '', subject: '', message: '' });
      window.setTimeout(() => setSubmitted(false), 5000);
    } catch (err) {
      setSubmitError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <SecondaryPageShell>
      <section className="px-5 pt-8 pb-16 md:px-12 xl:px-20">
        <div className="mx-auto max-w-4xl text-center">
          <h1 className="mb-6 font-display text-4xl font-bold text-primary sm:text-5xl md:text-6xl">Contact us</h1>
          <p className="text-lg text-on-surface-variant sm:text-xl">
            Questions about a product or partnership? Send us a message.
          </p>
        </div>
      </section>

      <section className="px-5 py-16 md:px-12 xl:px-20">
        <div className="mx-auto grid max-w-5xl grid-cols-1 gap-5 md:grid-cols-3">
          <ContactCard
            icon={Mail}
            title="Email"
            content="contact@jointhevessel.com"
            href="mailto:contact@jointhevessel.com"
          />
          <ContactCard icon={Phone} title="Phone" content="+234 812 0766 716" href="tel:+2348120766716" />
          <ContactCard icon={MapPin} title="Address" content="Uyo, Akwa Ibom State, Nigeria" />
        </div>
      </section>

      <section className="px-5 py-16 md:px-12 xl:px-20">
        <div className="mx-auto grid max-w-5xl grid-cols-1 gap-12 lg:grid-cols-2">
          <div>
            <h2 className="mb-8 font-display text-3xl font-bold text-primary">Send a message</h2>

            {submitted && (
              <div className="mb-6 rounded-lg border border-surface-tint/30 bg-surface-tint/10 p-4">
                <p className="flex items-center gap-2 text-surface-tint">
                  <Zap className="h-4 w-4" />
                  Message received. We&apos;ll respond shortly.
                </p>
              </div>
            )}

            {submitError && (
              <div className="mb-6 flex items-start gap-3 rounded-lg border border-red-400/30 bg-red-500/10 p-4">
                <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-500" />
                <p className="text-sm text-red-500">{submitError}</p>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="mb-2 block text-sm font-medium text-on-surface">
                  Name
                </label>
                <input
                  id="name"
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className={`${fieldClass} ${errors.name ? 'border-red-500' : ''}`}
                  placeholder="Your name"
                />
                {errors.name && <p className="mt-1 text-sm text-red-500">{errors.name}</p>}
              </div>

              <div>
                <label htmlFor="email" className="mb-2 block text-sm font-medium text-on-surface">
                  Email
                </label>
                <input
                  id="email"
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className={`${fieldClass} ${errors.email ? 'border-red-500' : ''}`}
                  placeholder="your@email.com"
                />
                {errors.email && <p className="mt-1 text-sm text-red-500">{errors.email}</p>}
              </div>

              <div>
                <label htmlFor="subject" className="mb-2 block text-sm font-medium text-on-surface">
                  Subject
                </label>
                <input
                  id="subject"
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  className={`${fieldClass} ${errors.subject ? 'border-red-500' : ''}`}
                  placeholder="Message subject"
                />
                {errors.subject && <p className="mt-1 text-sm text-red-500">{errors.subject}</p>}
              </div>

              <div>
                <label htmlFor="message" className="mb-2 block text-sm font-medium text-on-surface">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows={5}
                  className={`${fieldClass} resize-none ${errors.message ? 'border-red-500' : ''}`}
                  placeholder="Tell us more..."
                />
                {errors.message && <p className="mt-1 text-sm text-red-500">{errors.message}</p>}
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="btn-primary-bloom flex w-full items-center justify-center gap-2 rounded-full px-6 py-3 font-semibold disabled:opacity-60"
              >
                <Send className="h-4 w-4" />
                {isLoading ? 'Sending...' : 'Send message'}
              </button>
            </form>
          </div>

          <div>
            <div className="glass-card rounded-2xl p-8">
              <h3 className="mb-6 font-display text-2xl font-bold text-on-surface">How to reach us</h3>

              <div className="space-y-6">
                <div className="flex gap-4">
                  <Clock className="mt-1 h-6 w-6 shrink-0 text-surface-tint" />
                  <div>
                    <h4 className="mb-1 font-semibold text-on-surface">Business hours</h4>
                    <p className="text-sm text-on-surface-variant">Monday – Friday, 9 AM – 6 PM WAT (West Africa Time)</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <Zap className="mt-1 h-6 w-6 shrink-0 text-surface-tint" />
                  <div>
                    <h4 className="mb-1 font-semibold text-on-surface">Response time</h4>
                    <p className="text-sm text-on-surface-variant">We typically respond within 24 hours</p>
                  </div>
                </div>

                <div className="border-t border-glass-border pt-6">
                  <h4 className="mb-4 font-semibold text-on-surface">Direct email</h4>
                  <ul className="space-y-3">
                    <li>
                      <a
                        href="mailto:support@jointhevessel.com"
                        className="text-sm text-on-surface-variant hover:text-primary"
                      >
                        Support: support@jointhevessel.com
                      </a>
                    </li>
                    <li>
                      <a
                        href="mailto:partnerships@jointhevessel.com"
                        className="text-sm text-on-surface-variant hover:text-primary"
                      >
                        Partnerships: partnerships@jointhevessel.com
                      </a>
                    </li>
                    <li>
                      <a
                        href="mailto:sales@jointhevessel.com"
                        className="text-sm text-on-surface-variant hover:text-primary"
                      >
                        Sales: sales@jointhevessel.com
                      </a>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </SecondaryPageShell>
  );
}

export default function ContactPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center text-on-surface-variant">Loading...</div>
      }
    >
      <ContactContent />
    </Suspense>
  );
}
