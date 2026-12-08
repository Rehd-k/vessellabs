export type ProductFamily = 'helty' | 'standalone';

export type ProductCategory =
  | 'healthcare'
  | 'diagnostics'
  | 'pharmacy'
  | 'hospitality'
  | 'retail'
  | 'distribution'
  | 'accounting'
  | 'education'
  | 'manufacturing'
  | 'real-estate'
  | 'logistics'
  | 'enterprise'
  | 'custom';

export type IndustryDestinationId =
  | 'healthcare'
  | 'diagnostics'
  | 'pharmacy'
  | 'retail-supermarkets'
  | 'hospitality'
  | 'enterprise'
  | 'education'
  | 'manufacturing'
  | 'real-estate'
  | 'logistics'
  | 'distribution'
  | 'accounting'
  | 'custom';

export interface CatalogueProduct {
  id: string;
  name: string;
  slug: string;
  family: ProductFamily;
  category: ProductCategory;
  industryLabel: string;
  tagline: string;
  description: string;
  appDomain?: string;
  available: boolean;
  filterTags: string[];
}

export interface IndustryDestination {
  id: IndustryDestinationId;
  name: string;
  description: string;
  /** When set, show a focused chooser instead of jumping straight to a product */
  chooser?: {
    question: string;
    options: { id: string; label: string; description: string; productId: string }[];
  };
  productId?: string;
}

export const FLEET: CatalogueProduct[] = [
  {
    id: 'helty',
    name: 'Helty',
    slug: 'helty',
    family: 'helty',
    category: 'healthcare',
    industryLabel: 'Healthcare',
    tagline: 'Hospital and clinic operations',
    description:
      'Complete hospital and clinic management — patients, wards, billing, and clinical workflows.',
    appDomain: 'helty.app',
    available: true,
    filterTags: ['Healthcare', 'All products'],
  },
  {
    id: 'helty-diagnostics',
    name: 'Helty Diagnostics',
    slug: 'helty-diagnostics',
    family: 'helty',
    category: 'diagnostics',
    industryLabel: 'Diagnostics',
    tagline: 'Laboratory and imaging operations',
    description:
      'Laboratory, collection centre, and diagnostic imaging workflows with result delivery.',
    available: true,
    filterTags: ['Healthcare', 'All products'],
  },
  {
    id: 'helty-pharmacy',
    name: 'Helty Pharmacy',
    slug: 'helty-pharmacy',
    family: 'helty',
    category: 'pharmacy',
    industryLabel: 'Pharmacy',
    tagline: 'Dispensing, inventory, and compliance',
    description:
      'Pharmacy sales, dispensing, batch/expiry tracking, and multi-branch stock visibility.',
    available: true,
    filterTags: ['Healthcare', 'All products'],
  },
  {
    id: 'avira-suite',
    name: 'Avira Suite',
    slug: 'avira-suite',
    family: 'standalone',
    category: 'hospitality',
    industryLabel: 'Hospitality',
    tagline: 'Hotels, restaurants, and venues',
    description:
      'Bookings, tables, kitchen, inventory, and guest experience in one hospitality suite.',
    appDomain: 'avirasuite.com',
    available: true,
    filterTags: ['Hospitality', 'All products'],
  },
  {
    id: 'shelf-sense',
    name: 'Shelf Sense',
    slug: 'shelf-sense',
    family: 'standalone',
    category: 'retail',
    industryLabel: 'Retail & Supermarkets',
    tagline: 'Inventory and retail intelligence',
    description:
      'High-volume retail inventory, checkout velocity, and loss-prevention intelligence.',
    appDomain: 'shelfsense.app',
    available: true,
    filterTags: ['Retail', 'All products'],
  },
  {
    id: 'routeflow',
    name: 'RouteFlow',
    slug: 'routeflow',
    family: 'standalone',
    category: 'distribution',
    industryLabel: 'Distribution',
    tagline: 'Wholesale to doorstep visibility',
    description: 'Distribution software with warehouse, fleet, and delivery orchestration.',
    appDomain: 'routeflow.app',
    available: true,
    filterTags: ['Enterprise', 'All products'],
  },
  {
    id: 'clearledger',
    name: 'ClearLedger',
    slug: 'clearledger',
    family: 'standalone',
    category: 'accounting',
    industryLabel: 'Accounting',
    tagline: 'Financial clarity and compliance',
    description: 'Reconciliation, expense workflows, and audit-ready reporting.',
    appDomain: 'clearledger.app',
    available: true,
    filterTags: ['Enterprise', 'All products'],
  },
  {
    id: 'super-staff',
    name: 'Super Staff',
    slug: 'super-staff',
    family: 'standalone',
    category: 'education',
    industryLabel: 'Education',
    tagline: 'Campus and workforce operations',
    description: 'Attendance, scheduling, and staff operations for schools and universities.',
    appDomain: 'superstaff.app',
    available: true,
    filterTags: ['Enterprise', 'All products'],
  },
  {
    id: 'shoppulse',
    name: 'ShopPulse',
    slug: 'shoppulse',
    family: 'standalone',
    category: 'retail',
    industryLabel: 'Retail',
    tagline: 'Omnichannel commerce',
    description: 'Unified inventory, POS, and loyalty for in-store and online retail.',
    appDomain: 'shoppulse.app',
    available: true,
    filterTags: ['Retail', 'Commerce', 'All products'],
  },
  {
    id: 'forgeline',
    name: 'ForgeLine',
    slug: 'forgeline',
    family: 'standalone',
    category: 'manufacturing',
    industryLabel: 'Manufacturing',
    tagline: 'Production and throughput',
    description: 'Shop-floor scheduling, quality gates, and predictive maintenance.',
    appDomain: 'forgeline.app',
    available: true,
    filterTags: ['Enterprise', 'All products'],
  },
  {
    id: 'estatemind',
    name: 'EstateMind',
    slug: 'estatemind',
    family: 'standalone',
    category: 'real-estate',
    industryLabel: 'Real Estate',
    tagline: 'Properties and tenants',
    description: 'Listings, leasing, and maintenance across your property portfolio.',
    appDomain: 'estatemind.app',
    available: true,
    filterTags: ['Enterprise', 'All products'],
  },
  {
    id: 'cargopulse',
    name: 'CargoPulse',
    slug: 'cargopulse',
    family: 'standalone',
    category: 'logistics',
    industryLabel: 'Logistics',
    tagline: 'Delivery and supply chain',
    description: 'Carrier coordination, load planning, and live tracking for customers.',
    appDomain: 'cargopulse.app',
    available: true,
    filterTags: ['Enterprise', 'All products'],
  },
];

export const INDUSTRY_DESTINATIONS: IndustryDestination[] = [
  {
    id: 'healthcare',
    name: 'Healthcare',
    description: 'Hospitals, clinics, and multi-specialist networks',
    chooser: {
      question: 'What kind of healthcare institution do you operate?',
      options: [
        {
          id: 'hospital-clinic',
          label: 'Hospital or Clinic',
          description: 'Complete hospital management and clinical operations',
          productId: 'helty',
        },
        {
          id: 'laboratory',
          label: 'Medical Laboratory',
          description: 'Collection and laboratory workflows',
          productId: 'helty-diagnostics',
        },
        {
          id: 'diagnostic-imaging',
          label: 'Diagnostic & Imaging Centre',
          description: 'Laboratory, imaging, and diagnostic workflows',
          productId: 'helty-diagnostics',
        },
        {
          id: 'pharmacy',
          label: 'Pharmacy',
          description: 'Pharmacy sales, inventory, and dispensing',
          productId: 'helty-pharmacy',
        },
        {
          id: 'network',
          label: 'Multi-specialist Healthcare Network',
          description: 'Coordinated multi-facility healthcare operations',
          productId: 'helty',
        },
      ],
    },
  },
  {
    id: 'diagnostics',
    name: 'Diagnostics',
    description: 'Laboratories and imaging centres',
    productId: 'helty-diagnostics',
  },
  {
    id: 'pharmacy',
    name: 'Pharmacy',
    description: 'Retail and hospital-linked pharmacies',
    productId: 'helty-pharmacy',
  },
  {
    id: 'retail-supermarkets',
    name: 'Retail & Supermarkets',
    description: 'Inventory and high-volume retail operations',
    productId: 'shelf-sense',
  },
  {
    id: 'hospitality',
    name: 'Hospitality & Restaurants',
    description: 'Hotels, restaurants, and venues',
    productId: 'avira-suite',
  },
  {
    id: 'enterprise',
    name: 'Enterprise & Business Operations',
    description: 'Accounting, distribution, and bespoke systems',
    chooser: {
      question: 'Which enterprise capability do you need?',
      options: [
        {
          id: 'accounting',
          label: 'Accounting',
          description: 'ClearLedger financial operations',
          productId: 'clearledger',
        },
        {
          id: 'distribution',
          label: 'Distribution',
          description: 'RouteFlow wholesale and delivery',
          productId: 'routeflow',
        },
        {
          id: 'manufacturing',
          label: 'Manufacturing',
          description: 'ForgeLine production systems',
          productId: 'forgeline',
        },
        {
          id: 'custom',
          label: 'Custom engineering',
          description: 'Bespoke software built around your operations',
          productId: 'custom',
        },
      ],
    },
  },
  {
    id: 'education',
    name: 'Education',
    description: 'Schools, campuses, and workforce scheduling',
    productId: 'super-staff',
  },
  {
    id: 'logistics',
    name: 'Logistics',
    description: 'Carriers, loads, and live tracking',
    productId: 'cargopulse',
  },
  {
    id: 'real-estate',
    name: 'Real Estate',
    description: 'Property, leasing, and maintenance',
    productId: 'estatemind',
  },
  {
    id: 'custom',
    name: 'Custom Technology & Software Engineering',
    description: 'Systems engineered around your destination',
  },
];

export const FLEET_FILTERS = [
  'All products',
  'Healthcare',
  'Retail',
  'Hospitality',
  'Commerce',
  'Enterprise',
  'Custom solutions',
] as const;

export function getProductBySlug(slug: string): CatalogueProduct | undefined {
  return FLEET.find((p) => p.slug === slug);
}

export function getProductById(id: string): CatalogueProduct | undefined {
  return FLEET.find((p) => p.id === id);
}

export function filterFleet(filter: string): CatalogueProduct[] {
  if (filter === 'All products' || filter === 'Custom solutions') {
    return filter === 'Custom solutions' ? [] : FLEET;
  }
  return FLEET.filter((p) => p.filterTags.includes(filter));
}

export function getIndustryById(id: string): IndustryDestination | undefined {
  return INDUSTRY_DESTINATIONS.find((d) => d.id === id);
}

export function listIndustryIds(): IndustryDestinationId[] {
  return INDUSTRY_DESTINATIONS.map((d) => d.id);
}

export function resolveIndustryHref(destination: IndustryDestination): string {
  if (destination.chooser) return `/industries/${destination.id}`;
  if (destination.productId && destination.productId !== 'custom') {
    const product = getProductById(destination.productId);
    return product ? `/products/${product.slug}` : '/contact';
  }
  return '/contact';
}
