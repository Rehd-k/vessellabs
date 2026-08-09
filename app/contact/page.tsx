'use client';

import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, Zap, Clock } from 'lucide-react';
import { SecondaryPageShell } from '../component/SecondaryPageShell';

const ContactCard = ({
  icon: Icon,
  title,
  content,
}: {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  content: string;
}) => (
  <div className="glass-card rounded-xl p-6">
    <Icon className="mb-4 h-8 w-8 text-surface-tint" />
    <h3 className="mb-2 font-display text-lg font-semibold text-on-surface">{title}</h3>
    <p className="text-on-surface-variant">{content}</p>
  </div>
);

interface FormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

const inputClass =
  'w-full px-4 py-3 bg-surface-low border border-glass-border rounded-lg text-on-surface placeholder:text-on-surface-variant/50 focus:outline-none focus:ring-1 focus:ring-surface-tint transition-all';

export default function ContactPage() {
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState<Partial<FormData>>({});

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
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) newErrors.email = 'Invalid email';
    if (!formData.subject.trim()) newErrors.subject = 'Subject is required';
    if (!formData.message.trim()) newErrors.message = 'Message is required';
    return newErrors;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors = validateForm();

    if (Object.keys(newErrors).length === 0) {
      setSubmitted(true);
      setFormData({ name: '', email: '', subject: '', message: '' });
      setTimeout(() => setSubmitted(false), 3000);
    } else {
      setErrors(newErrors);
    }
  };

  return (
    <SecondaryPageShell>
      <section className="px-5 pb-16 pt-8 md:px-12 xl:px-20">
        <div className="mx-auto max-w-4xl text-center">
          <h1 className="mb-6 font-display text-4xl font-bold text-primary sm:text-5xl md:text-6xl">
            Signal the Bridge
          </h1>
          <p className="text-lg text-on-surface-variant sm:text-xl">
            Have questions? Drop us a line. Send our crew a message!
          </p>
        </div>
      </section>

      <section className="px-5 py-16 md:px-12 xl:px-20">
        <div className="mx-auto grid max-w-5xl grid-cols-1 gap-5 md:grid-cols-3">
          <ContactCard icon={Mail} title="Email" content="hello@jointhevessel.com" />
          <ContactCard icon={Phone} title="Phone" content="+234 812 0766 716" />
          <ContactCard icon={MapPin} title="Address" content="Lekki, Lagos, Nigeria" />
        </div>
      </section>

      <section className="px-5 py-16 md:px-12 xl:px-20">
        <div className="mx-auto grid max-w-5xl grid-cols-1 gap-12 lg:grid-cols-2">
          <div>
            <h2 className="mb-8 font-display text-3xl font-bold text-primary">Send a Signal</h2>

            {submitted && (
              <div className="mb-6 rounded-lg border border-surface-tint/30 bg-surface-tint/10 p-4">
                <p className="flex items-center gap-2 text-surface-tint">
                  <Zap className="h-4 w-4" />
                  Signal received! Our crew will respond shortly.
                </p>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="mb-2 block text-sm font-medium text-on-surface">Name</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className={`${inputClass} ${errors.name ? 'border-red-500' : ''}`}
                  placeholder="Your name"
                />
                {errors.name && <p className="mt-1 text-sm text-red-400">{errors.name}</p>}
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-on-surface">Email</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className={`${inputClass} ${errors.email ? 'border-red-500' : ''}`}
                  placeholder="your@email.com"
                />
                {errors.email && <p className="mt-1 text-sm text-red-400">{errors.email}</p>}
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-on-surface">Subject</label>
                <input
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  className={`${inputClass} ${errors.subject ? 'border-red-500' : ''}`}
                  placeholder="Message subject"
                />
                {errors.subject && <p className="mt-1 text-sm text-red-400">{errors.subject}</p>}
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-on-surface">Message</label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows={5}
                  className={`${inputClass} resize-none ${errors.message ? 'border-red-500' : ''}`}
                  placeholder="Tell us more..."
                />
                {errors.message && <p className="mt-1 text-sm text-red-400">{errors.message}</p>}
              </div>

              <button
                type="submit"
                className="btn-primary-bloom flex w-full items-center justify-center gap-2 rounded-full px-6 py-3 font-semibold"
              >
                <Send className="h-4 w-4" />
                Cast Off (Send Message)
              </button>
            </form>
          </div>

          <div>
            <div className="glass-card rounded-2xl p-8">
              <h3 className="mb-6 font-display text-2xl font-bold text-on-surface">Steady Communication</h3>

              <div className="space-y-6">
                <div className="flex gap-4">
                  <Clock className="mt-1 h-6 w-6 shrink-0 text-surface-tint" />
                  <div>
                    <h4 className="mb-1 font-semibold text-on-surface">Business Hours</h4>
                    <p className="text-sm text-on-surface-variant">Monday - Friday, 9 AM - 6 PM PST</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <Zap className="mt-1 h-6 w-6 shrink-0 text-surface-tint" />
                  <div>
                    <h4 className="mb-1 font-semibold text-on-surface">Response Time</h4>
                    <p className="text-sm text-on-surface-variant">
                      We&apos;ll respond to your signal within 24 hours
                    </p>
                  </div>
                </div>

                <div className="border-t border-glass-border pt-6">
                  <h4 className="mb-4 font-semibold text-on-surface">Direct Channels</h4>
                  <ul className="space-y-3">
                    <li>
                      <p className="text-sm text-on-surface-variant">
                        📧 Support: support@jointhevessel.com
                      </p>
                    </li>
                    <li>
                      <p className="text-sm text-on-surface-variant">
                        🤝 Partnerships: partnerships@jointhevessel.com
                      </p>
                    </li>
                    <li>
                      <p className="text-sm text-on-surface-variant">
                        💼 Sales: sales@jointhevessel.com
                      </p>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              {['Twitter', 'LinkedIn', 'GitHub', 'Discord'].map((social) => (
                <button
                  key={social}
                  type="button"
                  className="flex-1 rounded-full border border-glass-border-hover bg-glass px-4 py-3 text-sm font-medium text-on-surface transition-all hover:bg-glass-hover"
                >
                  {social}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>
    </SecondaryPageShell>
  );
}
