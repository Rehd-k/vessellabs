import type { ProductMedia } from '@/lib/commerce';

/**
 * Renders only when real product UI assets exist.
 * Never invents fake interface screenshots.
 */
export function ProductMediaGallery({ media }: { media: ProductMedia[] }) {
  if (media.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-glass-border bg-surface/30 px-6 py-10">
        <p className="font-mono text-xs uppercase tracking-[0.18em] text-surface-tint">
          Product gallery
        </p>
        <p className="mt-3 max-w-xl text-sm text-on-surface-variant">
          Authentic product screenshots will appear here once they are prepared. We do not show
          invented interfaces.
        </p>
      </div>
    );
  }

  return (
    <div className="grid gap-4 md:grid-cols-2">
      {media.map((item) => (
        <figure
          key={item.src}
          className="overflow-hidden rounded-2xl border border-glass-border bg-surface/40"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={item.src} alt={item.alt} className="h-56 w-full object-cover" />
          <figcaption className="px-4 py-3 text-sm text-on-surface-variant">
            {item.caption}
          </figcaption>
        </figure>
      ))}
    </div>
  );
}
