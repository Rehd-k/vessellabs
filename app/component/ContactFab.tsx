'use client';

import { useEffect, useMemo, useState } from 'react';
import { usePathname } from 'next/navigation';
import { MessageCircle, Phone, Mail, Share2, X } from 'lucide-react';

const PHONE = '+2348120766716';
const EMAIL = 'contact@jointhevessel.com';
const WHATSAPP_NUMBER = '2348120766716';

function buildWhatsAppUrl(pathname: string): string {
  let context = "I'm interested in Vessel and would like to discuss further.";
  if (pathname.includes('helty-diagnostics')) {
    context =
      "I'm interested in Helty Diagnostics. I'd like to discuss implementation.";
  } else if (pathname.includes('helty-pharmacy')) {
    context =
      "I'm interested in Helty Pharmacy. I'd like to discuss implementation.";
  } else if (pathname.includes('/products/helty') || pathname.includes('product=helty')) {
    context =
      "I'm interested in Helty for a healthcare facility. I'd like to discuss implementation.";
  } else if (pathname.includes('/products/')) {
    const slug = pathname.split('/products/')[1]?.split('/')[0] ?? 'a Vessel product';
    context = `I'm interested in ${slug.replace(/-/g, ' ')}. I'd like to discuss implementation.`;
  } else if (pathname.includes('/industries')) {
    context = "I'm exploring Vessel solutions for my industry and would like guidance.";
  } else if (pathname.includes('configure')) {
    context = "I'm configuring a Vessel solution and would like to discuss implementation.";
  } else if (pathname.includes('contact')) {
    context = "I'd like to speak with the Vessel team.";
  }

  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(context)}`;
}

export default function ContactFab() {
  const pathname = usePathname() ?? '/';
  const [open, setOpen] = useState(false);
  const whatsappUrl = useMemo(() => buildWhatsAppUrl(pathname), [pathname]);
  const hidden =
    pathname.startsWith('/admin') ||
    pathname.startsWith('/configure') ||
    pathname.startsWith('/checkout');

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  if (hidden) return null;

  return (
    <div className="fixed right-5 bottom-5 z-50 md:right-6 md:bottom-6">
      {open && (
        <div
          id="vessel-contact-panel"
          role="dialog"
          aria-modal="false"
          aria-labelledby="vessel-contact-title"
          className="absolute right-0 bottom-16 w-[min(100vw-2.5rem,20rem)] overflow-hidden rounded-2xl border border-glass-border bg-[#102C40] text-[#F4F8FA] shadow-xl"
        >
          <div className="flex items-center justify-between border-b border-white/10 px-4 py-3">
            <div>
              <h2 id="vessel-contact-title" className="font-display text-base font-semibold">
                Let&apos;s talk.
              </h2>
              <p className="text-xs text-[#A9BBC7]">Choose how you would like to reach Vessel.</p>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full text-[#A9BBC7] hover:bg-white/5 hover:text-[#F4F8FA]"
              aria-label="Close contact panel"
            >
              <X size={18} />
            </button>
          </div>

          <div className="flex flex-col p-2">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-12 items-center gap-3 rounded-xl px-3 py-2.5 transition-colors hover:bg-white/5"
            >
              <MessageCircle className="h-5 w-5 text-[#39D6C1]" />
              <span>
                <span className="block text-sm font-medium">WhatsApp</span>
                <span className="block text-xs text-[#A9BBC7]">Start an instant conversation</span>
              </span>
            </a>
            <a
              href={`tel:${PHONE}`}
              className="flex min-h-12 items-center gap-3 rounded-xl px-3 py-2.5 transition-colors hover:bg-white/5"
            >
              <Phone className="h-5 w-5 text-[#39D6C1]" />
              <span>
                <span className="block text-sm font-medium">Call us</span>
                <span className="block text-xs text-[#A9BBC7]">Speak directly to the team</span>
              </span>
            </a>
            <a
              href={`mailto:${EMAIL}`}
              className="flex min-h-12 items-center gap-3 rounded-xl px-3 py-2.5 transition-colors hover:bg-white/5"
            >
              <Mail className="h-5 w-5 text-[#39D6C1]" />
              <span>
                <span className="block text-sm font-medium">Email</span>
                <span className="block text-xs text-[#A9BBC7]">Send us a detailed enquiry</span>
              </span>
            </a>
            <a
              href="/contact"
              className="flex min-h-12 items-center gap-3 rounded-xl px-3 py-2.5 transition-colors hover:bg-white/5"
              onClick={() => setOpen(false)}
            >
              <Share2 className="h-5 w-5 text-[#D7B77A]" />
              <span>
                <span className="block text-sm font-medium">Contact form</span>
                <span className="block text-xs text-[#A9BBC7]">Send a detailed brief</span>
              </span>
            </a>
          </div>
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        className="inline-flex min-h-12 items-center gap-2 rounded-full bg-[#39D6C1] px-4 py-3 text-sm font-semibold text-[#071725] shadow-lg transition-transform hover:scale-[1.02]"
        aria-expanded={open}
        aria-controls="vessel-contact-panel"
        aria-label={open ? 'Close contact options' : 'Open contact options'}
      >
        {open ? <X size={18} /> : <MessageCircle size={18} />}
        <span className="hidden sm:inline">Let&apos;s talk</span>
      </button>
    </div>
  );
}
