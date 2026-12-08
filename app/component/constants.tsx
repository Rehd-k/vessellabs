import {
  Activity,
  Utensils,
  ShoppingBag,
  Truck,
  ShieldCheck,
  Zap,
  BarChart3,
  Users,
  Stethoscope,
  Hotel,
  Tag,
  Package,
  Store,
  Calculator,
  GraduationCap,
  Factory,
  Building2,
  Ship,
  FlaskConical,
  Pill,
} from 'lucide-react';
import { IndustryConfig, IndustryType } from '../../types';

const brandColors = {
  primary: 'bg-button',
  secondary: 'bg-surface-low',
  text: 'text-surface-tint',
  badge: 'bg-surface-container text-surface-tint',
  border: 'border-glass-border',
  gradientFrom: 'from-[#071725]',
  gradientTo: 'to-[#102C40]',
};

export const INDUSTRIES: Record<IndustryType, IndustryConfig> = {
  [IndustryType.HEALTHCARE]: {
    id: IndustryType.HEALTHCARE,
    productName: 'Helty',
    slug: 'helty',
    appDomain: 'helty.app',
    name: 'Healthcare',
    tagline: 'Hospital and clinic operations',
    description:
      'Purpose-built hospital and clinic software for patient intake, clinical workflows, and regulatory compliance.',
    colors: brandColors,
    icon: Stethoscope,
    features: [
      { title: 'Patient Vitals Sync', description: 'Real-time integration with IoT monitoring devices.', icon: Activity },
      { title: 'Staff Rostering', description: 'AI-driven shift management to prevent burnout.', icon: Users },
      { title: 'Compliance Audit', description: 'Automated logging for regulatory standards.', icon: ShieldCheck },
    ],
  },
  [IndustryType.DIAGNOSTICS]: {
    id: IndustryType.DIAGNOSTICS,
    productName: 'Helty Diagnostics',
    slug: 'helty-diagnostics',
    appDomain: 'helty.app',
    name: 'Diagnostics',
    tagline: 'Laboratory and imaging operations',
    description:
      'Laboratory, collection centre, and diagnostic imaging workflows with result delivery and billing.',
    colors: brandColors,
    icon: FlaskConical,
    features: [
      { title: 'Sample Lifecycle', description: 'Registration through result release.', icon: Activity },
      { title: 'Imaging Ready', description: 'Ultrasound, X-ray, CT/MRI capable workflows.', icon: Package },
      { title: 'HMO Billing', description: 'B2B and HMO portals when you need them.', icon: ShieldCheck },
    ],
  },
  [IndustryType.PHARMACY]: {
    id: IndustryType.PHARMACY,
    productName: 'Helty Pharmacy',
    slug: 'helty-pharmacy',
    appDomain: 'helty.app',
    name: 'Pharmacy',
    tagline: 'Dispensing, inventory, and compliance',
    description:
      'Pharmacy sales, dispensing, batch and expiry tracking, and multi-branch stock visibility.',
    colors: brandColors,
    icon: Pill,
    features: [
      { title: 'Dispensing', description: 'Sales and prescription fulfilment.', icon: Pill },
      { title: 'Expiry Control', description: 'Batch and expiry tracking across locations.', icon: Tag },
      { title: 'Procurement', description: 'Supplier and purchase-order management.', icon: Package },
    ],
  },
  [IndustryType.HOSPITALITY]: {
    id: IndustryType.HOSPITALITY,
    productName: "Avira Suite",
    slug: "avira-suite",
    appDomain: "avirasuite.com",
    name: "Hospitality",
    tagline: "Five-Star Service Automation",
    description: "Complete hospitality management for hotels, restaurants, and venues — bookings, tables, staff, and guest experience in one dedicated suite.",
    colors: brandColors,
    icon: Hotel,
    features: [
      { title: "Table Optimization", description: "Smart seating algorithms to maximize cover.", icon: Utensils },
      { title: "Guest Profiles", description: "CRM integration for personalized VIP experiences.", icon: Users },
      { title: "Real-time Inventory", description: "Kitchen stock tracking linked to POS.", icon: BarChart3 }
    ]
  },
  [IndustryType.SUPERMARKETS]: {
    id: IndustryType.SUPERMARKETS,
    productName: "Shelf Sense",
    slug: "shelf-sense",
    appDomain: "shelfsense.app",
    name: "Supermarkets",
    tagline: "High-Volume Retail Velocity",
    description: "Supermarket operations software built for high-frequency transactions — checkout speed, shelf inventory, and loss prevention.",
    colors: brandColors,
    icon: Store,
    features: [
      { title: "Flash Sales Engine", description: "Deploy dynamic pricing updates across all terminals instantly.", icon: Zap },
      { title: "Stock Alerts", description: "Predictive low-stock warnings before you run out.", icon: Tag },
      { title: "Loss Prevention", description: "Anomaly detection in transaction patterns.", icon: ShieldCheck }
    ]
  },
  [IndustryType.DISTRIBUTION]: {
    id: IndustryType.DISTRIBUTION,
    productName: "RouteFlow",
    slug: "routeflow",
    appDomain: "routeflow.app",
    name: "Distribution",
    tagline: "Logistics at Light Speed",
    description: "Wholesale and distribution software with end-to-end visibility from warehouse to doorstep.",
    colors: brandColors,
    icon: Truck,
    features: [
      { title: "Fleet Telematics", description: "Live GPS and vehicle health monitoring.", icon: Activity },
      { title: "Route Optimization", description: "Reduce fuel costs with AI pathfinding.", icon: Package },
      { title: "Warehouse Grid", description: "3D bin location mapping and picking paths.", icon: BarChart3 }
    ]
  },
  [IndustryType.ACCOUNTING]: {
    id: IndustryType.ACCOUNTING,
    productName: "ClearLedger",
    slug: "clearledger",
    appDomain: "clearledger.app",
    name: "Accounting",
    tagline: "Financial Clarity & Compliance",
    description: "Dedicated accounting software for reconciliation, expense workflows, and audit-ready reporting.",
    colors: brandColors,
    icon: Calculator,
    features: [
      { title: "Automated Reconciliation", description: "Match bank feeds and invoices instantly to close books faster.", icon: Zap },
      { title: "Multi-Entity Consolidation", description: "Roll up subsidiaries and currency conversions with precision.", icon: Users },
      { title: "Audit-Ready Ledgers", description: "Immutable logs and export-ready reports for auditors.", icon: ShieldCheck }
    ]
  },
  [IndustryType.EDUCATION]: {
    id: IndustryType.EDUCATION,
    productName: "Super Staff",
    slug: "super-staff",
    appDomain: "superstaff.app",
    name: "Education",
    tagline: "Connected Learning & Campus Operations",
    description: "Campus and workforce management for schools and universities — attendance, scheduling, and staff operations.",
    colors: brandColors,
    icon: GraduationCap,
    features: [
      { title: "Smart Curriculum Planner", description: "Create adaptive learning paths and auto-schedule classes.", icon: Activity },
      { title: "Student 360 Profiles", description: "Track performance, interventions, and guardians in one view.", icon: Users },
      { title: "Facility Booking", description: "Reserve rooms and resources with conflict-free scheduling.", icon: Package }
    ]
  },
  [IndustryType.RETAIL]: {
    id: IndustryType.RETAIL,
    productName: "ShopPulse",
    slug: "shoppulse",
    appDomain: "shoppulse.app",
    name: "Retail",
    tagline: "Omnichannel Commerce, Personalized",
    description: "Retail software that unifies inventory, POS, and customer loyalty for seamless in-store and online shopping.",
    colors: brandColors,
    icon: ShoppingBag,
    features: [
      { title: "Unified Inventory", description: "Sync stock across channels and push low-stock alerts.", icon: BarChart3 },
      { title: "Personalized Promotions", description: "Segment customers and deliver targeted offers at checkout.", icon: Tag },
      { title: "Frictionless Checkout", description: "Fast POS flows with split-tender and contactless support.", icon: ShoppingBag }
    ]
  },
  [IndustryType.MANUFACTURING]: {
    id: IndustryType.MANUFACTURING,
    productName: "ForgeLine",
    slug: "forgeline",
    appDomain: "forgeline.app",
    name: "Manufacturing",
    tagline: "Precision Production & Throughput",
    description: "Manufacturing software for shop-floor scheduling, quality control, and predictive maintenance.",
    colors: brandColors,
    icon: Factory,
    features: [
      { title: "Work Order Orchestration", description: "Sequence tasks and materials to meet delivery SLAs.", icon: Activity },
      { title: "Quality Gates", description: "Automate inspections and non-conformance workflows.", icon: ShieldCheck },
      { title: "Predictive Maintenance", description: "Forecast equipment failures to reduce downtime.", icon: BarChart3 }
    ]
  },
  [IndustryType.RealEstate]: {
    id: IndustryType.RealEstate,
    productName: "EstateMind",
    slug: "estatemind",
    appDomain: "estatemind.app",
    name: "Real Estate",
    tagline: "Properties Managed, Tenants Delighted",
    description: "Property management software for listings, leasing, and maintenance across your portfolio.",
    colors: brandColors,
    icon: Building2,
    features: [
      { title: "Listing Syndication", description: "Publish properties and track inquiries from a single dashboard.", icon: Activity },
      { title: "Lease Lifecycle", description: "Automate contracts, renewals, and rent collections.", icon: Users },
      { title: "Maintenance Portal", description: "Ticketing and vendor dispatch with SLA tracking.", icon: Truck }
    ]
  },
  [IndustryType.LOGISTICS]: {
    id: IndustryType.LOGISTICS,
    productName: "CargoPulse",
    slug: "cargopulse",
    appDomain: "cargopulse.app",
    name: "Logistics",
    tagline: "Real-Time Delivery & Supply Chain Resilience",
    description: "Logistics software to coordinate carriers, optimize loads, and deliver live tracking to customers.",
    colors: brandColors,
    icon: Ship,
    features: [
      { title: "Dynamic Load Planning", description: "Maximize truck utilization with constraint-aware load builds.", icon: Package },
      { title: "Carrier Marketplace", description: "Compare rates, SLAs, and book carriers programmatically.", icon: Users },
      { title: "Live Tracking & ETA", description: "Provide geofenced updates and predictive ETAs to customers.", icon: Activity }
    ]
  }
};

export const PRODUCT_LIST = Object.values(INDUSTRIES);

export function getIndustryBySlug(slug: string): IndustryType | undefined {
  return PRODUCT_LIST.find((p) => p.slug === slug)?.id;
}

export function getIndustryConfigBySlug(slug: string): IndustryConfig | undefined {
  return PRODUCT_LIST.find((p) => p.slug === slug);
}
