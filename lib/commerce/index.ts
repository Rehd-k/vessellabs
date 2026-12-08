export * from './catalogue';
export * from './configurator';
export * from './pricing/types';
export * from './product-pages';
export {
  calculateQuote,
  formatFromPrice,
  formatNaira,
  getProductPricing,
  listProductPricing,
} from './pricing/engine';

// Server-only modules (Prisma) — import from their paths, not this barrel:
//   '@/lib/commerce/pricing/repository'
//   '@/lib/commerce/quotations'
