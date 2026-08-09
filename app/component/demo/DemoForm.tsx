'use client';

import React, { useState } from 'react';
import { DemoFormData, IndustryType } from '@/types';
import { PRODUCT_LIST } from '@/app/component/constants';
import { Send, AlertCircle } from 'lucide-react';

interface DemoFormProps {
  industry: IndustryType;
  onSubmit?: (data: DemoFormData) => void;
}

export const DemoForm: React.FC<DemoFormProps> = ({ industry, onSubmit }) => {
  const defaultProduct = PRODUCT_LIST.find(p => p.id === industry);

  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  const [formData, setFormData] = useState<DemoFormData>({
    fullName: '',
    company: '',
    email: '',
    phone: '',
    industry: industry,
    product: defaultProduct?.slug ?? '',
    companySize: '',
    challenges: '',
    timeline: 'within_30_days',
    message: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => {
      const updated = { ...prev, [name]: value };
      if (name === 'product') {
        const selected = PRODUCT_LIST.find(p => p.slug === value);
        if (selected) {
          updated.industry = selected.id;
        }
      }
      return updated;
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setIsLoading(true);

    try {
      if (!formData.fullName || !formData.email || !formData.company || !formData.phone || !formData.product) {
        throw new Error('Please fill in all required fields');
      }

      if (onSubmit) {
        onSubmit(formData);
        setSuccess(true);
      } else {
        const response = await fetch('/api/demo', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(formData),
        });

        const result = await response.json();

        if (!response.ok) {
          throw new Error(result.error || 'Failed to submit demo request');
        }

        setSuccess(true);
      }

      setFormData({
        fullName: '',
        company: '',
        email: '',
        phone: '',
        industry: industry,
        product: defaultProduct?.slug ?? '',
        companySize: '',
        challenges: '',
        timeline: 'within_30_days',
        message: ''
      });

      setTimeout(() => setSuccess(false), 5000);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="glass-card mx-auto w-full max-w-2xl rounded-2xl p-8">
      <h2 className="mb-2 font-display text-3xl font-bold text-on-surface">Request Passage (Demo)</h2>
      <p className="mb-8 text-on-surface-variant">Our crew will reach out within 24 hours to schedule your personalized walkthrough.</p>

      {error && (
        <div className="mb-6 flex items-start gap-3 rounded-lg border border-red-400/30 bg-red-500/10 p-4">
          <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-500" />
          <p className="text-sm text-red-500">{error}</p>
        </div>
      )}

      {success && (
        <div className="mb-6 rounded-lg border border-emerald-400/30 bg-emerald-500/10 p-4">
          <p className="font-medium text-emerald-500">Welcome aboard! Request submitted. Our crew will signal you shortly.</p>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label htmlFor="fullName" className="mb-2 block text-sm font-medium text-on-surface">
            Full Name *
          </label>
          <input
            type="text"
            id="fullName"
            name="fullName"
            value={formData.fullName}
            onChange={handleChange}
            required
            className="w-full rounded-lg border border-glass-border bg-surface-low px-4 py-3 text-on-surface transition-all focus:border-surface-tint focus:outline-none focus:ring-1 focus:ring-surface-tint"
            placeholder="John Doe"
          />
        </div>

        <div>
          <label htmlFor="company" className="mb-2 block text-sm font-medium text-on-surface">
            Company Name *
          </label>
          <input
            type="text"
            id="company"
            name="company"
            value={formData.company}
            onChange={handleChange}
            required
            className="w-full rounded-lg border border-glass-border bg-surface-low px-4 py-3 text-on-surface transition-all focus:border-surface-tint focus:outline-none focus:ring-1 focus:ring-surface-tint"
            placeholder="Your Company Inc."
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label htmlFor="email" className="mb-2 block text-sm font-medium text-on-surface">
              Email Address *
            </label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              className="w-full rounded-lg border border-glass-border bg-surface-low px-4 py-3 text-on-surface transition-all focus:border-surface-tint focus:outline-none focus:ring-1 focus:ring-surface-tint"
              placeholder="john@example.com"
            />
          </div>
          <div>
            <label htmlFor="phone" className="mb-2 block text-sm font-medium text-on-surface">
              Phone Number *
            </label>
            <input
              type="tel"
              id="phone"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              required
              className="w-full rounded-lg border border-glass-border bg-surface-low px-4 py-3 text-on-surface transition-all focus:border-surface-tint focus:outline-none focus:ring-1 focus:ring-surface-tint"
              placeholder="+234 812 076 6716"
            />
          </div>
        </div>

        <div>
          <label htmlFor="product" className="mb-2 block text-sm font-medium text-on-surface">
            Vessel of Interest *
          </label>
          <select
            id="product"
            name="product"
            value={formData.product}
            onChange={handleChange}
            required
            className="w-full rounded-lg border border-glass-border bg-surface-low px-4 py-3 text-on-surface transition-all focus:border-surface-tint focus:outline-none focus:ring-1 focus:ring-surface-tint"
          >
            <option value="">Select a vessel...</option>
            {PRODUCT_LIST.map((p) => (
              <option key={p.slug} value={p.slug}>
                {p.productName} — {p.name}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="companySize" className="mb-2 block text-sm font-medium text-on-surface">
            Company Size
          </label>
          <select
            id="companySize"
            name="companySize"
            value={formData.companySize}
            onChange={handleChange}
            className="w-full rounded-lg border border-glass-border bg-surface-low px-4 py-3 text-on-surface transition-all focus:border-surface-tint focus:outline-none focus:ring-1 focus:ring-surface-tint"
          >
            <option value="">Select company size...</option>
            <option value="1-10">1-10 employees</option>
            <option value="11-50">11-50 employees</option>
            <option value="51-200">51-200 employees</option>
            <option value="201-500">201-500 employees</option>
            <option value="501-1000">501-1,000 employees</option>
            <option value="1000+">1,000+ employees</option>
          </select>
        </div>

        <div>
          <label htmlFor="challenges" className="mb-2 block text-sm font-medium text-on-surface">
            What rough seas are you currently navigating? (Operational challenges)
          </label>
          <textarea
            id="challenges"
            name="challenges"
            value={formData.challenges}
            onChange={handleChange}
            rows={4}
            className="w-full resize-none rounded-lg border border-glass-border bg-surface-low px-4 py-3 text-on-surface transition-all focus:border-surface-tint focus:outline-none focus:ring-1 focus:ring-surface-tint"
            placeholder="Tell us about the specific challenges you're facing..."
          />
        </div>

        <div>
          <label htmlFor="timeline" className="mb-2 block text-sm font-medium text-on-surface">
            Implementation Timeline
          </label>
          <select
            id="timeline"
            name="timeline"
            value={formData.timeline}
            onChange={handleChange}
            className="w-full rounded-lg border border-glass-border bg-surface-low px-4 py-3 text-on-surface transition-all focus:border-surface-tint focus:outline-none focus:ring-1 focus:ring-surface-tint"
          >
            <option value="within_30_days">Within 30 days</option>
            <option value="1-3_months">1-3 months</option>
            <option value="3-6_months">3-6 months</option>
            <option value="6_plus_months">6+ months</option>
            <option value="exploring">Still exploring options</option>
          </select>
        </div>

        <div>
          <label htmlFor="message" className="mb-2 block text-sm font-medium text-on-surface">
            Logbook notes (Additional info)
          </label>
          <textarea
            id="message"
            name="message"
            value={formData.message}
            onChange={handleChange}
            rows={3}
            className="w-full resize-none rounded-lg border border-glass-border bg-surface-low px-4 py-3 text-on-surface transition-all focus:border-surface-tint focus:outline-none focus:ring-1 focus:ring-surface-tint"
            placeholder="Anything else you'd like us to know?"
          />
        </div>

        <button
          type="submit"
          disabled={isLoading}
          className="btn-primary-bloom flex w-full items-center justify-center gap-2 rounded-full px-6 py-3 font-bold disabled:opacity-60"
        >
          <Send className="h-5 w-5" />
          {isLoading ? 'Submitting...' : 'Request Passage'}
        </button>

        <p className="text-center text-xs text-on-surface-variant">
          We respect your privacy. Your information will only be used to contact you about your demo request.
        </p>
      </form>
    </div>
  );
};
