import { LucideIcon } from 'lucide-react';

export enum IndustryType {
  HEALTHCARE = 'HEALTHCARE',
  DIAGNOSTICS = 'DIAGNOSTICS',
  PHARMACY = 'PHARMACY',
  HOSPITALITY = 'HOSPITALITY',
  SUPERMARKETS = 'SUPERMARKETS',
  DISTRIBUTION = 'DISTRIBUTION',
  ACCOUNTING = 'ACCOUNTING',
  EDUCATION = 'EDUCATION',
  RETAIL = 'RETAIL',
  LOGISTICS = 'LOGISTICS',
  MANUFACTURING = 'MANUFACTURING',
  RealEstate = 'REALESTATE',
}

export interface IndustryConfig {
  id: IndustryType;
  productName: string;
  slug: string;
  appDomain: string;
  name: string;
  tagline: string;
  description: string;
  colors: {
    primary: string;
    secondary: string;
    text: string;
    badge: string;
    border: string;
    gradientFrom: string;
    gradientTo: string;
  };
  icon: LucideIcon;
  features: {
    title: string;
    description: string;
    icon: LucideIcon;
  }[];
}

export interface DemoAdvantage {
  title: string;
  description: string;
  icon: LucideIcon;
}

export interface DemoMediaItem {
  type: 'screenshot' | 'video';
  src: string;
  alt: string;
  caption: string;
}

export interface IndustryDemoConfig extends IndustryConfig {
  advantages: DemoAdvantage[];
  media: DemoMediaItem[];
}

export interface DemoFormData {
  fullName: string;
  company: string;
  email: string;
  phone: string;
  industry: IndustryType;
  product: string;
  companySize: string;
  challenges: string;
  timeline: string;
  message: string;
}

export type ViewState = 'HUB' | IndustryType;
