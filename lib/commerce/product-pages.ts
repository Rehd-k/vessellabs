import type { CatalogueProduct } from './catalogue';
import { FLEET, getProductBySlug } from './catalogue';

export interface ProductMedia {
  type: 'screenshot' | 'video';
  src: string;
  alt: string;
  caption: string;
}

export interface ProductPageContent {
  slug: string;
  headline: string;
  challenge: string;
  engineered: string;
  outcomes: string[];
  capabilities: { title: string; description: string }[];
  /** Only real product UI assets , leave empty until screenshots exist */
  media: ProductMedia[];
  relatedSlugs: string[];
}

const CONTENT: Record<string, Omit<ProductPageContent, 'slug'>> = {
  helty: {
    headline: 'Hospital and clinic operations, engineered as one voyage.',
    challenge:
      'Healthcare teams juggle intake, wards, billing, and compliance across disconnected tools , slowing care and obscuring the operational picture.',
    engineered:
      'Helty unifies clinical and administrative workflows so hospitals and clinics can move patients, staff, and revenue with clarity.',
    outcomes: [
      'Patient intake through discharge in one system',
      'Ward, theatre, and departmental workflows',
      'Billing and reporting without spreadsheet glue',
      'Unlimited users within each subscription tier',
    ],
    capabilities: [
      {
        title: 'Clinical operations',
        description: 'Appointments, records, wards, and care pathways built for real facilities.',
      },
      {
        title: 'Revenue & compliance',
        description: 'Billing, audit trails, and reporting that keep the business side seaworthy.',
      },
      {
        title: 'Premium modules',
        description: 'Telemedicine, ICU, radiology, blood bank, and more , add only what you need.',
      },
    ],
    media: [],
    relatedSlugs: ['helty-diagnostics', 'helty-pharmacy'],
  },
  'helty-diagnostics': {
    headline: 'Laboratories and imaging centres that turn samples into answers faster.',
    challenge:
      'Collection centres and diagnostic facilities lose time between registration, machines, results, and referring clinicians.',
    engineered:
      'Helty Diagnostics connects sample lifecycle, imaging workflows, and billing so diagnostic operations stay accurate and accountable.',
    outcomes: [
      'Collection-to-result visibility',
      'Imaging-ready workflows for growing centres',
      'HMO and B2B billing when you need it',
      'Optional RIS, PACS, and machine interfacing',
    ],
    capabilities: [
      {
        title: 'Laboratory workflows',
        description: 'Registration, processing, and result release for collection and full labs.',
      },
      {
        title: 'Imaging integrations',
        description: 'RIS and PACS/DICOM modules for centres that need them.',
      },
      {
        title: 'Network scale',
        description: 'Multi-branch licensing for diagnostic networks , with consultation for custom scope.',
      },
    ],
    media: [],
    relatedSlugs: ['helty', 'helty-pharmacy'],
  },
  'helty-pharmacy': {
    headline: 'Dispensing, inventory, and expiry control for pharmacies that cannot sail blindly.',
    challenge:
      'Pharmacies lose margin to expired stock, fragmented dispensing, and weak multi-branch visibility.',
    engineered:
      'Helty Pharmacy covers sales, prescriptions, batch tracking, and procurement , from a single counter to a chain.',
    outcomes: [
      'Sales and dispensing with inventory sync',
      'Batch and expiry tracking',
      'Supplier and procurement management',
      'Multi-branch stock visibility on higher tiers',
    ],
    capabilities: [
      {
        title: 'Dispensing desk',
        description: 'Fast sales and prescription fulfilment without inventory surprises.',
      },
      {
        title: 'Stock integrity',
        description: 'Batch, expiry, and purchase-order controls that protect margin.',
      },
      {
        title: 'Chain readiness',
        description: 'Grow from one location to a network with discounted branch licensing.',
      },
    ],
    media: [],
    relatedSlugs: ['helty', 'helty-diagnostics'],
  },
  'avira-suite': {
    headline: 'Hospitality operations from front desk to kitchen, in one suite.',
    challenge:
      'Hotels and restaurants run bookings, tables, kitchen, and inventory in silos , guests feel the friction.',
    engineered:
      'Avira Suite coordinates hospitality operations so service, stock, and reporting stay in sync across outlets.',
    outcomes: [
      'POS and sales with table and waiter flows',
      'Kitchen and bar operations',
      'Inventory and recipe costing',
      'Multi-outlet centralised management',
    ],
    capabilities: [
      {
        title: 'Guest experience',
        description: 'Bookings, tables, and service workflows designed for live venues.',
      },
      {
        title: 'Back-of-house',
        description: 'Kitchen, bar, and inventory linked to what is actually selling.',
      },
      {
        title: 'Multi-outlet',
        description: 'Scale from a single outlet to a hospitality group.',
      },
    ],
    media: [],
    relatedSlugs: ['shelf-sense', 'clearledger'],
  },
  'shelf-sense': {
    headline: 'Retail and supermarket intelligence built for high-volume shelves.',
    challenge:
      'High-frequency retail loses money to stockouts, expiry, and reconciliation gaps between sales and inventory.',
    engineered:
      'Shelf Sense tracks stock movement, expiry, purchasing, and sales reconciliation for stores that cannot afford blind spots.',
    outcomes: [
      'FIFO and expiry-aware inventory',
      'Purchase orders and supplier management',
      'Sales and inventory reconciliation',
      'Multi-location visibility',
    ],
    capabilities: [
      {
        title: 'Shelf control',
        description: 'Know what is on the floor, what is expiring, and what to reorder.',
      },
      {
        title: 'Checkout velocity',
        description: 'Keep high-volume transactions aligned with inventory truth.',
      },
      {
        title: 'Analytics',
        description: 'Operational reporting that helps stores grow without guesswork.',
      },
    ],
    media: [],
    relatedSlugs: ['shoppulse', 'routeflow'],
  },
  routeflow: {
    headline: 'Wholesale and distribution from warehouse grid to doorstep.',
    challenge:
      'Distributors struggle to see stock, routes, and deliveries as one continuous operation.',
    engineered:
      'RouteFlow gives end-to-end visibility , warehouse picking, fleet telematics, and delivery orchestration.',
    outcomes: [
      'Warehouse and picking visibility',
      'Route optimisation and fleet monitoring',
      'Delivery accountability to the doorstep',
    ],
    capabilities: [
      {
        title: 'Warehouse grid',
        description: 'Locate stock and guide picking paths with operational clarity.',
      },
      {
        title: 'Fleet & routes',
        description: 'Reduce fuel waste with smarter pathfinding and live vehicle awareness.',
      },
      {
        title: 'Delivery proof',
        description: 'Keep customers and ops aligned on what left the warehouse and what arrived.',
      },
    ],
    media: [],
    relatedSlugs: ['cargopulse', 'shelf-sense'],
  },
  clearledger: {
    headline: 'Financial clarity for organisations that need audit-ready books.',
    challenge:
      'Finance teams waste weeks reconciling bank feeds, expenses, and multi-entity rollups by hand.',
    engineered:
      'ClearLedger automates reconciliation, expense workflows, and export-ready reporting.',
    outcomes: [
      'Faster month-end close',
      'Multi-entity consolidation',
      'Immutable audit-friendly ledgers',
    ],
    capabilities: [
      {
        title: 'Reconciliation',
        description: 'Match bank feeds and invoices without spreadsheet theatre.',
      },
      {
        title: 'Expense workflows',
        description: 'Approvals and spend visibility that finance can actually control.',
      },
      {
        title: 'Audit readiness',
        description: 'Export-ready reports and logs for reviewers and regulators.',
      },
    ],
    media: [],
    relatedSlugs: ['avira-suite', 'forgeline'],
  },
  'super-staff': {
    headline: 'Campus and workforce operations for schools that run on schedules.',
    challenge:
      'Education institutions juggle attendance, staffing, rooms, and guardians across disconnected tools.',
    engineered:
      'Super Staff connects campus scheduling, attendance, and staff operations in one place.',
    outcomes: [
      'Attendance and scheduling clarity',
      'Staff operations without spreadsheet rotas',
      'Facility booking without conflicts',
    ],
    capabilities: [
      {
        title: 'Campus rhythm',
        description: 'Keep classes, rooms, and people aligned day to day.',
      },
      {
        title: 'Workforce',
        description: 'Rostering and staff operations that respect real campus constraints.',
      },
      {
        title: 'Student context',
        description: 'Profiles and interventions that help teams act earlier.',
      },
    ],
    media: [],
    relatedSlugs: ['clearledger', 'helty'],
  },
  shoppulse: {
    headline: 'Omnichannel retail , inventory, POS, and loyalty in one pulse.',
    challenge:
      'Retailers lose sales when in-store and online stock, promotions, and checkout disagree.',
    engineered:
      'ShopPulse unifies inventory, POS, and customer loyalty so every channel sells from the same truth.',
    outcomes: [
      'Unified inventory across channels',
      'Targeted promotions at checkout',
      'Frictionless split-tender POS flows',
    ],
    capabilities: [
      {
        title: 'Channel sync',
        description: 'Push stock and offers where customers actually buy.',
      },
      {
        title: 'Loyalty',
        description: 'Segment customers and deliver offers that feel personal, not noisy.',
      },
      {
        title: 'Checkout',
        description: 'Fast POS with modern tender options.',
      },
    ],
    media: [],
    relatedSlugs: ['shelf-sense', 'avira-suite'],
  },
  forgeline: {
    headline: 'Manufacturing throughput with quality gates that hold the line.',
    challenge:
      'Shop floors miss delivery SLAs when work orders, materials, and maintenance are disconnected.',
    engineered:
      'ForgeLine orchestrates production scheduling, quality inspections, and predictive maintenance.',
    outcomes: [
      'Work-order sequencing against delivery dates',
      'Quality gates and non-conformance workflows',
      'Less unplanned downtime',
    ],
    capabilities: [
      {
        title: 'Production orchestration',
        description: 'Sequence tasks and materials to hit SLAs.',
      },
      {
        title: 'Quality',
        description: 'Automate inspections before defects leave the floor.',
      },
      {
        title: 'Maintenance',
        description: 'Forecast equipment risk before it stops the line.',
      },
    ],
    media: [],
    relatedSlugs: ['clearledger', 'routeflow'],
  },
  estatemind: {
    headline: 'Property portfolios managed with tenants still delighted.',
    challenge:
      'Property teams scatter listings, leases, and maintenance tickets across inboxes and spreadsheets.',
    engineered:
      'EstateMind covers listing syndication, lease lifecycle, and maintenance dispatch in one portfolio view.',
    outcomes: [
      'Listings and enquiry tracking',
      'Lease renewals and rent collections',
      'Maintenance SLAs with vendor dispatch',
    ],
    capabilities: [
      {
        title: 'Portfolio view',
        description: 'See properties, occupancy, and issues without hunting files.',
      },
      {
        title: 'Lease lifecycle',
        description: 'Automate renewals and collections with clearer accountability.',
      },
      {
        title: 'Maintenance portal',
        description: 'Ticketing that keeps tenants informed and vendors moving.',
      },
    ],
    media: [],
    relatedSlugs: ['clearledger', 'super-staff'],
  },
  cargopulse: {
    headline: 'Logistics that keep loads, carriers, and ETAs in one pulse.',
    challenge:
      'Shippers lose trust when carrier booking, load planning, and customer ETAs live in separate chats.',
    engineered:
      'CargoPulse coordinates carriers, optimises loads, and delivers live tracking to customers.',
    outcomes: [
      'Higher truck utilisation',
      'Programmatic carrier comparison',
      'Predictive ETAs for customers',
    ],
    capabilities: [
      {
        title: 'Load planning',
        description: 'Constraint-aware builds that fill trucks intelligently.',
      },
      {
        title: 'Carrier marketplace',
        description: 'Compare rates and SLAs before you book.',
      },
      {
        title: 'Live tracking',
        description: 'Geofenced updates that reduce “where is my shipment?” noise.',
      },
    ],
    media: [],
    relatedSlugs: ['routeflow', 'shelf-sense'],
  },
};

export function getProductPageContent(slug: string): ProductPageContent | undefined {
  const base = CONTENT[slug];
  if (!base) return undefined;
  return { slug, ...base };
}

export function getProductWithPage(slug: string): {
  product: CatalogueProduct;
  page: ProductPageContent;
} | undefined {
  const product = getProductBySlug(slug);
  const page = getProductPageContent(slug);
  if (!product || !page) return undefined;
  return { product, page };
}

export function listProductSlugs(): string[] {
  return FLEET.map((p) => p.slug);
}

export function getRelatedProducts(slug: string): CatalogueProduct[] {
  const page = getProductPageContent(slug);
  if (!page) return [];
  return page.relatedSlugs
    .map((related) => getProductBySlug(related))
    .filter((p): p is CatalogueProduct => Boolean(p));
}
