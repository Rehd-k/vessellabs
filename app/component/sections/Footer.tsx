import Link from 'next/link';
import { FLEET } from '@/lib/commerce';
import { BrandLogo } from '../BrandLogo';

export const Footer = () => {
  const productLinks = FLEET.filter((p) => p.available).map((p) => ({
    label: p.name,
    href: `/products/${p.slug}`,
  }));

  return (
    <footer className="band-ocean border-t border-glass-border py-16 text-sm text-on-surface-variant md:py-20">
      <div className="mx-auto grid max-w-container-max grid-cols-1 gap-10 px-5 md:grid-cols-2 lg:grid-cols-4 md:px-12 xl:px-20">
        <div>
          <div className="mb-4 flex items-center gap-2 text-on-surface">
            <BrandLogo size={24} className="h-6 w-6" alt="Vessel" />
            <span className="font-display text-lg font-bold leading-tight text-primary">
              Vessel
            </span>
          </div>
          <p className="italic text-on-surface-variant">Technology that takes you further.</p>
        </div>

        <div>
          <h4 className="mb-4 font-display font-bold text-on-surface">Navigate</h4>
          <ul className="space-y-2">
            {[
              { label: 'Our story', href: '/about' },
              { label: 'Our products', href: '/products' },
              { label: 'Industries', href: '/industries' },
              { label: 'Engineering', href: '/#engineering' },
              { label: 'Portfolio', href: '/#portfolio' },
              { label: 'Contact', href: '/contact' },
            ].map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="transition-colors hover:text-surface-tint">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="mb-4 font-display font-bold text-on-surface">Products</h4>
          <ul className="space-y-2">
            {productLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="transition-colors hover:text-surface-tint">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="mb-4 font-display font-bold text-on-surface">Commercial</h4>
          <ul className="space-y-2">
            {[
              { label: 'Get started', href: '/configure' },
              { label: 'Request a consultation', href: '/contact' },
              { label: 'Support', href: '/contact' },
              { label: 'Privacy policy', href: '/privacy' },
              { label: 'Terms and conditions', href: '/terms' },
            ].map((link, i) => (
              <li key={i}>
                <Link href={link.href} className="transition-colors hover:text-surface-tint">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-6 space-y-1 text-on-surface-variant">
            <p>
              <a href="mailto:contact@jointhevessel.com" className="hover:text-surface-tint">
                contact@jointhevessel.com
              </a>
            </p>
            <p>
              <a href="tel:+2348120766716" className="hover:text-surface-tint">
                +234 812 076 6716
              </a>
            </p>
            <p>
              <a
                href="https://wa.me/2348120766716"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-surface-tint"
              >
                WhatsApp
              </a>
            </p>
          </div>
        </div>
      </div>

      <div className="mx-auto mt-12 max-w-container-max border-t border-glass-border px-5 pt-8 text-center text-xs md:px-12 xl:px-20">
        <p>© {new Date().getFullYear()} Vessel. All rights reserved.</p>
        <p className="mt-2 text-on-surface-variant">Until the next horizon.</p>
      </div>
    </footer>
  );
};
