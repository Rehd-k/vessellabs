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
} from 'lucide-react';
import { IndustryConfig, IndustryType } from '../../types';

export const INDUSTRIES: Record<IndustryType, IndustryConfig> = {
  [IndustryType.HEALTHCARE]: {
    id: IndustryType.HEALTHCARE,
    productName: "Helty",
    slug: "helty",
    appDomain: "helty.app",
    name: "Healthcare",
    tagline: "Clinical Precision & Patient Safety",
    description: "Purpose-built hospital and clinic software for patient intake, staff management, and regulatory compliance.",
    colors: {
      primary: "bg-teal-600 dark:bg-teal-500",
      secondary: "bg-teal-50 dark:bg-teal-950/60",
      text: "text-teal-700 dark:text-teal-300",
      badge: "bg-teal-100 text-teal-800 dark:bg-teal-900/70 dark:text-teal-200",
      border: "border-teal-200 dark:border-teal-800",
      gradientFrom: "from-teal-900",
      gradientTo: "to-slate-900"
    },
    icon: Stethoscope,
    features: [
      { title: "Patient Vitals Sync", description: "Real-time integration with IoT monitoring devices.", icon: Activity },
      { title: "Staff Rostering", description: "AI-driven shift management to prevent burnout.", icon: Users },
      { title: "Compliance Audit", description: "Automated logging for regulatory standards.", icon: ShieldCheck }
    ]
  },
  [IndustryType.HOSPITALITY]: {
    id: IndustryType.HOSPITALITY,
    productName: "Avira Suite",
    slug: "avira-suite",
    appDomain: "avirasuite.com",
    name: "Hospitality",
    tagline: "Five-Star Service Automation",
    description: "Complete hospitality management for hotels, restaurants, and venues — bookings, tables, staff, and guest experience in one dedicated suite.",
    colors: {
      primary: "bg-amber-500 dark:bg-amber-500",
      secondary: "bg-amber-50 dark:bg-amber-950/60",
      text: "text-amber-700 dark:text-amber-300",
      badge: "bg-amber-100 text-amber-800 dark:bg-amber-900/70 dark:text-amber-200",
      border: "border-amber-200 dark:border-amber-800",
      gradientFrom: "from-amber-900",
      gradientTo: "to-slate-900"
    },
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
    colors: {
      primary: "bg-rose-600 dark:bg-rose-500",
      secondary: "bg-rose-50 dark:bg-rose-950/60",
      text: "text-rose-700 dark:text-rose-300",
      badge: "bg-rose-100 text-rose-800 dark:bg-rose-900/70 dark:text-rose-200",
      border: "border-rose-200 dark:border-rose-800",
      gradientFrom: "from-rose-900",
      gradientTo: "to-slate-900"
    },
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
    colors: {
      primary: "bg-indigo-600 dark:bg-indigo-500",
      secondary: "bg-indigo-50 dark:bg-indigo-950/60",
      text: "text-indigo-700 dark:text-indigo-300",
      badge: "bg-indigo-100 text-indigo-800 dark:bg-indigo-900/70 dark:text-indigo-200",
      border: "border-indigo-200 dark:border-indigo-800",
      gradientFrom: "from-indigo-900",
      gradientTo: "to-slate-900"
    },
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
    colors: {
      primary: "bg-sky-600 dark:bg-sky-500",
      secondary: "bg-sky-50 dark:bg-sky-950/60",
      text: "text-sky-700 dark:text-sky-300",
      badge: "bg-sky-100 text-sky-800 dark:bg-sky-900/70 dark:text-sky-200",
      border: "border-sky-200 dark:border-sky-800",
      gradientFrom: "from-sky-900",
      gradientTo: "to-slate-900"
    },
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
    colors: {
      primary: "bg-violet-600 dark:bg-violet-500",
      secondary: "bg-violet-50 dark:bg-violet-950/60",
      text: "text-violet-700 dark:text-violet-300",
      badge: "bg-violet-100 text-violet-800 dark:bg-violet-900/70 dark:text-violet-200",
      border: "border-violet-200 dark:border-violet-800",
      gradientFrom: "from-violet-900",
      gradientTo: "to-slate-900"
    },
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
    colors: {
      primary: "bg-emerald-600 dark:bg-emerald-500",
      secondary: "bg-emerald-50 dark:bg-emerald-950/60",
      text: "text-emerald-700 dark:text-emerald-300",
      badge: "bg-emerald-100 text-emerald-800 dark:bg-emerald-900/70 dark:text-emerald-200",
      border: "border-emerald-200 dark:border-emerald-800",
      gradientFrom: "from-emerald-900",
      gradientTo: "to-slate-900"
    },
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
    colors: {
      primary: "bg-slate-700 dark:bg-slate-500",
      secondary: "bg-slate-100 dark:bg-slate-900/60",
      text: "text-slate-700 dark:text-slate-300",
      badge: "bg-slate-200 text-slate-800 dark:bg-slate-800/70 dark:text-slate-200",
      border: "border-slate-300 dark:border-slate-700",
      gradientFrom: "from-indigo-900",
      gradientTo: "to-slate-900"
    },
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
    colors: {
      primary: "bg-cyan-600 dark:bg-cyan-500",
      secondary: "bg-cyan-50 dark:bg-cyan-950/60",
      text: "text-cyan-700 dark:text-cyan-300",
      badge: "bg-cyan-100 text-cyan-800 dark:bg-cyan-900/70 dark:text-cyan-200",
      border: "border-cyan-200 dark:border-cyan-800",
      gradientFrom: "from-cyan-900",
      gradientTo: "to-slate-900"
    },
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
    colors: {
      primary: "bg-orange-600 dark:bg-orange-500",
      secondary: "bg-orange-50 dark:bg-orange-950/60",
      text: "text-orange-700 dark:text-orange-300",
      badge: "bg-orange-100 text-orange-800 dark:bg-orange-900/70 dark:text-orange-200",
      border: "border-orange-200 dark:border-orange-800",
      gradientFrom: "from-amber-900",
      gradientTo: "to-slate-900"
    },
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
