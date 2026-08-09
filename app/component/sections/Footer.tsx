import Link from 'next/link';
import Image from 'next/image';
import { PRODUCT_LIST } from '../constants';

interface FooterLink {
  label: string;
  href?: string;
}

interface FooterColumn {
  title?: string;
  links: FooterLink[];
}

const FooterSection = ({ title, links }: FooterColumn) => {
  if (title) {
    return (
      <div>
        <h4 className="mb-4 font-display font-bold text-on-surface">{title}</h4>
        <ul className="space-y-2">
          {links.map((link, idx) => {
            if (link.href) {
              return (
                <li key={idx}>
                  <Link
                    href={link.href}
                    className="text-on-surface-variant transition-colors hover:text-surface-tint"
                  >
                    {link.label}
                  </Link>
                </li>
              );
            }
            return (
              <li key={idx} className="text-on-surface-variant">
                {link.label}
              </li>
            );
          })}
        </ul>
      </div>
    );
  }

  return (
    <div className="col-span-1 md:col-span-1">
      <div className="mb-4 flex items-center gap-2 text-on-surface">
        <Image src="/icon.svg" alt="Vessel" width={24} height={24} className="h-6 w-6" />
        <div>
          <span className="block font-display text-lg font-bold leading-tight text-primary">Vessel</span>
          <span className="text-[10px] uppercase tracking-wide text-on-surface-variant">by Vessel Studio</span>
        </div>
      </div>
      <p className="text-on-surface-variant">{links[0]?.label}</p>
    </div>
  );
};

export const Footer = () => {
  const productLinks: FooterLink[] = PRODUCT_LIST.map((p) => ({
    label: p.productName,
    href: `/request-demo?product=${p.slug}`,
  }));

  const companyLinks: FooterLink[] = [
    { label: "About Us", href: "/about" },
    { label: "Careers", href: "/careers" },
    { label: "Partners", href: "/partners" },
    { label: "Contact", href: "/contact" },
  ];

  const legalLinks: FooterLink[] = [
    { label: "Privacy Policy", href: "/privacy" },
    { label: "Terms of Service", href: "/terms" },
    { label: "Security", href: "/security" },
  ];

  const companyInfo: FooterLink[] = [
    { label: "ICT solutions to navigate every industry. Docked in Lagos, Nigeria." },
  ];

  return (
    <footer className="border-t border-glass-border bg-surface-lowest py-12 text-sm text-on-surface-variant">
      <div className="mx-auto grid max-w-container-max grid-cols-1 gap-8 px-5 md:grid-cols-4 md:px-12 xl:px-20">
        <FooterSection links={companyInfo} />
        <FooterSection title="Products" links={productLinks} />
        <FooterSection title="Company" links={companyLinks} />
        <FooterSection title="Legal" links={legalLinks} />
      </div>
      <div className="mx-auto mt-12 max-w-container-max border-t border-glass-border px-5 pt-8 text-center text-xs md:px-12 xl:px-20">
        © {new Date().getFullYear()} Vessel Studio. All rights reserved.
      </div>
    </footer>
  );
};
