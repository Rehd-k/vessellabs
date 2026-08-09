'use client';

import React from 'react';
import { Shield, Lock, Eye, Zap, CheckCircle, Key, BarChart3 } from 'lucide-react';
import Link from 'next/link';
import { SecondaryPageShell } from '../component/SecondaryPageShell';

interface SecurityFeature {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  description: string;
}

const SecurityCard = ({ feature, delay }: { feature: SecurityFeature; delay: number }) => {
  const { icon: Icon, title, description } = feature;

  return (
    <div
      className="glass-card rounded-xl p-6"
      style={{
        animation: `slideUp 0.6s ease-out ${delay}s forwards`,
        opacity: 0,
      }}
    >
      <Icon className="mb-4 h-8 w-8 text-surface-tint" />
      <h3 className="mb-2 font-display text-lg font-semibold text-on-surface">{title}</h3>
      <p className="text-sm leading-relaxed text-on-surface-variant">{description}</p>
    </div>
  );
};

const ComplianceBadge = ({ name, delay }: { name: string; delay: number }) => (
  <div
    className="glass-card rounded-xl p-4 text-center"
    style={{
      animation: `slideUp 0.6s ease-out ${delay}s forwards`,
      opacity: 0,
    }}
  >
    <CheckCircle className="mx-auto mb-2 h-6 w-6 text-surface-tint" />
    <p className="text-sm font-semibold text-on-surface">{name}</p>
  </div>
);

const TimelineItem = ({
  title,
  description,
  delay,
}: {
  title: string;
  description: string;
  delay: number;
}) => (
  <div
    className="group relative border-l-2 border-surface-tint/30 pb-8 pl-8 transition-colors hover:border-surface-tint"
    style={{
      animation: `slideUp 0.6s ease-out ${delay}s forwards`,
      opacity: 0,
    }}
  >
    <div className="absolute -left-3.5 top-0 h-5 w-5 rounded-full border-4 border-background bg-surface-tint" />
    <div className="glass-card rounded-xl p-4">
      <h4 className="mb-1 font-display font-semibold text-on-surface">{title}</h4>
      <p className="text-sm text-on-surface-variant">{description}</p>
    </div>
  </div>
);

export default function SecurityPage() {
  const securityFeatures: SecurityFeature[] = [
    {
      icon: Lock,
      title: 'End-to-End Encryption',
      description: 'All data in transit and at rest is encrypted using industry-standard AES-256 encryption',
    },
    {
      icon: Shield,
      title: 'DDoS Protection',
      description: 'Advanced DDoS mitigation strategies protect our infrastructure from attacks',
    },
    {
      icon: Key,
      title: 'API Security',
      description: 'OAuth 2.0 and API key management with role-based access controls',
    },
    {
      icon: Eye,
      title: 'Monitoring & Logging',
      description: '24/7 security monitoring with comprehensive audit logs for all activities',
    },
    {
      icon: Zap,
      title: 'Intrusion Detection',
      description: 'Real-time intrusion detection and prevention systems',
    },
    {
      icon: BarChart3,
      title: 'Vulnerability Management',
      description: 'Regular penetration testing and vulnerability assessments',
    },
  ];

  const complianceStandards = [
    'SOC 2 Type II',
    'GDPR Compliant',
    'HIPAA Ready',
    'ISO 27001',
    'CCPA Compliant',
    'PCI DSS',
    'TISAX Certified',
    'ISO 9001',
  ];

  const securityTimeline = [
    {
      title: 'User Authentication',
      description: 'Multi-factor authentication (MFA) with TOTP, SMS, and hardware key support',
    },
    {
      title: 'Access Control',
      description: 'Role-based access control (RBAC) and fine-grained permission management',
    },
    {
      title: 'Data Protection',
      description: 'Automated backups, disaster recovery, and data residency options',
    },
    {
      title: 'Security Updates',
      description: 'Automatic security patches and proactive vulnerability management',
    },
  ];

  return (
    <SecondaryPageShell>
      <style>{`
        @keyframes slideUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
        }
      `}</style>

      <section className="px-5 pb-16 pt-8 md:px-12 xl:px-20">
        <div className="mx-auto max-w-4xl text-center">
          <h1 className="mb-6 font-display text-4xl font-bold text-primary sm:text-5xl md:text-6xl">
            Security First
          </h1>
          <p className="mb-8 text-xl text-on-surface-variant">
            Enterprise-grade security to protect your data
          </p>
        </div>
      </section>

      <section className="px-5 py-12 md:px-12 xl:px-20">
        <div className="mx-auto max-w-5xl">
          <div className="glass-card flex gap-4 rounded-xl p-8">
            <CheckCircle className="mt-1 h-6 w-6 shrink-0 text-surface-tint" />
            <div>
              <h2 className="mb-2 font-display text-xl font-bold text-on-surface">Security is Our Priority</h2>
              <p className="text-on-surface-variant">
                We implement defense-in-depth strategies, conduct regular security audits, and maintain the highest
                standards of data protection to ensure your information is always safe.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="px-5 py-16 md:px-12 xl:px-20">
        <div className="mx-auto max-w-6xl">
          <h2 className="mb-12 text-center font-display text-3xl font-bold text-primary md:text-4xl">
            Security Features
          </h2>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {securityFeatures.map((feature, idx) => (
              <SecurityCard key={idx} feature={feature} delay={idx * 0.1} />
            ))}
          </div>
        </div>
      </section>

      <section className="px-5 py-16 md:px-12 xl:px-20">
        <div className="mx-auto max-w-5xl">
          <h2 className="mb-12 text-center font-display text-3xl font-bold text-primary md:text-4xl">
            Compliance & Certifications
          </h2>
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
            {complianceStandards.map((standard, idx) => (
              <ComplianceBadge key={idx} name={standard} delay={idx * 0.05} />
            ))}
          </div>
        </div>
      </section>

      <section className="px-5 py-16 md:px-12 xl:px-20">
        <div className="mx-auto max-w-3xl">
          <h2 className="mb-12 text-center font-display text-3xl font-bold text-primary md:text-4xl">
            Our Security Measures
          </h2>
          <div className="space-y-6">
            {securityTimeline.map((item, idx) => (
              <TimelineItem key={idx} {...item} delay={idx * 0.1} />
            ))}
          </div>
        </div>
      </section>

      <section className="px-5 py-16 md:px-12 xl:px-20">
        <div className="mx-auto max-w-5xl">
          <h2 className="mb-12 text-center font-display text-3xl font-bold text-primary md:text-4xl">
            Enterprise Infrastructure
          </h2>
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            <div className="glass-card rounded-xl p-8">
              <h3 className="mb-4 font-display text-2xl font-bold text-on-surface">Global Data Centers</h3>
              <ul className="space-y-3 text-on-surface-variant">
                <li className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-surface-tint" />
                  Multiple availability zones for redundancy
                </li>
                <li className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-surface-tint" />
                  Automatic failover and recovery
                </li>
                <li className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-surface-tint" />
                  99.99% uptime SLA
                </li>
                <li className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-surface-tint" />
                  Data residency options
                </li>
              </ul>
            </div>

            <div className="glass-card rounded-xl p-8">
              <h3 className="mb-4 font-display text-2xl font-bold text-on-surface">Incident Response</h3>
              <ul className="space-y-3 text-on-surface-variant">
                <li className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-surface-tint" />
                  24/7 security operations center
                </li>
                <li className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-surface-tint" />
                  Rapid response to security events
                </li>
                <li className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-surface-tint" />
                  Transparent communication
                </li>
                <li className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-surface-tint" />
                  Continuous improvement process
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="px-5 py-16 md:px-12 xl:px-20">
        <div className="mx-auto max-w-3xl">
          <h2 className="mb-12 text-center font-display text-3xl font-bold text-primary md:text-4xl">
            Responsible Disclosure
          </h2>
          <div className="glass-card rounded-xl p-8">
            <p className="mb-6 text-on-surface-variant">
              We take security vulnerabilities seriously. If you discover a security issue, please responsibly
              disclose it to our security team rather than posting it publicly.
            </p>
            <div className="glass-card mb-6 rounded-lg p-6">
              <p className="mb-2 font-semibold text-on-surface-variant">📧 Report Security Issues:</p>
              <p className="text-surface-tint">security@jointhevessel.com</p>
            </div>
            <p className="text-sm text-on-surface-variant">
              Our security team will acknowledge receipt within 24 hours and work with you on resolution. Please
              include as much detail as possible about the vulnerability.
            </p>
          </div>
        </div>
      </section>

      <section className="px-5 py-16 md:px-12 xl:px-20">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="mb-6 font-display text-3xl font-bold text-primary">
            Ready to Trust Your Data With Us?
          </h2>
          <p className="mb-8 text-xl text-on-surface-variant">
            Experience enterprise-grade security for your business.
          </p>
          <Link
            href="/request-demo"
            className="btn-primary-bloom inline-block rounded-full px-8 py-3 font-semibold"
          >
            Request Demo
          </Link>
        </div>
      </section>
    </SecondaryPageShell>
  );
}
