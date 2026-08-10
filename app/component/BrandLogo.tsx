import Image from 'next/image';

interface BrandLogoProps {
  size: number;
  className?: string;
  alt?: string;
}

export function BrandLogo({ size, className = '', alt = 'Vessel logo' }: BrandLogoProps) {
  const shared = `${className}`.trim();

  return (
    <>
      <Image
        src="/logo/logo_black.png"
        alt={alt}
        width={size}
        height={size}
        className={`dark:hidden ${shared}`.trim()}
      />
      <Image
        src="/logo/logo_white.png"
        alt={alt}
        width={size}
        height={size}
        className={`hidden dark:block ${shared}`.trim()}
      />
    </>
  );
}
