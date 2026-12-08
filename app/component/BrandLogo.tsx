interface BrandLogoProps {
  size: number;
  className?: string;
  alt?: string;
  variant?: 'mark' | 'wordmark';
  tone?: 'light' | 'dark';
}

const SOURCES = {
  mark: '/logo/just_wheel.svg',
  wordmark: '/logo/vessel_wheel.svg',
} as const;

export function BrandLogo({
  size,
  className = '',
  alt = 'Vessel logo',
  variant = 'mark',
  tone = 'dark',
}: BrandLogoProps) {
  const isWordmark = variant === 'wordmark';
  const width = isWordmark ? Math.round(size * 2.14) : size;

  return (
    // eslint-disable-next-line @next/next/no-img-element -- SVG brand marks; avoid next/image SVG optimizer limits
    <img
      src={SOURCES[variant]}
      alt={alt}
      width={width}
      height={size}
      style={
        isWordmark
          ? { height: size, width: 'auto' }
          : { height: size, width: size }
      }
      className={[
        'object-contain',
        tone === 'light' ? 'brightness-0 invert' : '',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
      decoding="async"
    />
  );
}
