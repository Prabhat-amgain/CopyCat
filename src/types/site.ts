export type IconKey =
  | 'zap'
  | 'scan'
  | 'scissors'
  | 'shield'
  | 'circleDot'
  | 'batteryCharging';

export type ExtractionMode = 'native' | 'ocr';

export type SiteRoute = 'home' | 'careers' | 'guide' | 'support';

export interface NavLinkItem {
  label: string;
  href: string;
  route?: SiteRoute;
  hasLiveDot?: boolean;
}

export interface DemoTextBlock {
  id: string;
  kind: 'caption' | 'otp' | 'recipe' | 'receipt';
  label: string;
  text: string;
  /** Whether this block requires OCR mode or is also readable via Native UI tree */
  sourceMode: ExtractionMode;
  appHeader?: string;
}

export interface HeroStatItem {
  value: string;
  label: string;
}

export interface FeatureTabItem {
  id: string;
  tabLabel: string;
  title: string;
  description: string;
  schematicTitle: string;
  schematicRows: { key: string; value: string }[];
  icon: IconKey;
}

export interface WorkflowStep {
  number: string;
  title: string;
  description: string;
}

export interface ComparisonRow {
  criterion: string;
  copyCat: string;
  screenshotOcr: string;
  manualRetype: string;
}

export interface PrivacyGuaranteeItem {
  title: string;
  detail: string;
}

export interface PricingTier {
  id: string;
  name: string;
  badge?: string;
  tagline: string;
  price: string;
  billingNote: string;
  highlighted?: boolean;
  ctaLabel: string;
  features: string[];
}

export interface SupportPreset {
  amount: number;
  label: string;
  paymentUrl?: string;
}

export interface NepalWalletConfig {
  id: string;
  accountName: string;
  qrUrl: string;
  logoUrl?: string;
}

export interface NepalSupportConfig {
  presets: SupportPreset[];
  esewa: NepalWalletConfig;
  khalti: NepalWalletConfig;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface ChangelogEntry {
  version: string;
  date: string;
  status: 'Upcoming' | 'Pre-Release';
  title: string;
  summary: string;
  changes: string[];
}

export interface PressColorSwatch {
  name: string;
  hex: string;
  role: string;
}

export interface PressKitConfig {
  title: string;
  subtitle: string;
  boilerplate: string;
  fastFacts: { label: string; value: string }[];
  palette: PressColorSwatch[];
  pressEmail: string;
}

export interface LegalDocument {
  id: 'privacy' | 'terms' | 'changelog';
  title: string;
  updatedAt: string;
  summary: string;
  sections: {
    heading: string;
    body: string;
  }[];
}

export type CareerDepartment =
  | 'Android Engineering'
  | 'Design'
  | 'Growth'
  | 'Legal'
  | 'People & HR';
export type CareerEmploymentType = 'Full-Time' | 'Internship' | 'Contributor';

export interface CareerRole {
  id: string;
  title: string;
  department: CareerDepartment;
  type: CareerEmploymentType;
  location: string;
  summary: string;
  responsibilities: string[];
  requirements: string[];
}

export interface CareersConfig {
  headline: string;
  subheadline: string;
  contactEmail: string;
  departments: ('All' | CareerDepartment)[];
  employmentTypes: ('All' | CareerEmploymentType)[];
  roles: CareerRole[];
  googleFormTemplateUrl: string;
  generalRole: {
    title: string;
    description: string;
    ctaLabel: string;
  };
}

export interface SiteConfig {
  product: {
    version: string;
    apkFileSize: string;
    apkSha256: string;
    apkDownloadUrl: string;
    minAndroidVersion: string;
  };
  brand: {
    name: string;
    tagline: string;
    contactEmail: string;
  };
  navigation: {
    links: NavLinkItem[];
    primaryCta: string;
  };
  hero: {
    headline: string;
    subheadline: string;
    primaryCtaPrefix: string;
    secondaryCta: string;
    stats: HeroStatItem[];
  };
  demo: {
    sectionTitle: string;
    hintText: string;
    photoUrl: string;
    photoAlt: string;
    blocks: DemoTextBlock[];
  };
  features: {
    heading: string;
    tabs: FeatureTabItem[];
  };
  howItWorks: {
    heading: string;
    steps: WorkflowStep[];
  };
  comparison: {
    heading: string;
    columns: {
      criterion: string;
      copyCat: string;
      screenshotOcr: string;
      manualRetype: string;
    };
    rows: ComparisonRow[];
  };
  privacy: {
    heading: string;
    subheading: string;
    badgeText: string;
    manifestTitle: string;
    manifestSnippet: string;
    guarantees: PrivacyGuaranteeItem[];
  };
  pricing: {
    heading: string;
    tiers: PricingTier[];
  };
  support: {
    heading: string;
    subheading: string;
    presets: SupportPreset[];
    defaultPaymentUrl: string;
    kofiLogoUrl?: string;
    paypalMerchantId: string;
    paypalLogoUrl?: string;
    nepal: NepalSupportConfig;
    fundingTitle: string;
    fundingPoints: string[];
    ctaLabel: string;
  };
  faq: {
    heading: string;
    items: FaqItem[];
  };
  contact: {
    heading: string;
    googleFormUrl: string;
    waitlistEndpoint: string;
    queryPanel: {
      heading: string;
      description: string;
      ctaLabel: string;
    };
    emailPanel: {
      label: string;
      emailCtaLabel: string;
      copyCtaLabel: string;
    };
  };
  changelog: {
    heading: string;
    subheading: string;
    entries: ChangelogEntry[];
  };
  pressKit: PressKitConfig;
  careers: CareersConfig;
  footer: {
    description: string;
    copyright: string;
    columns: {
      title: string;
      links: {
        label: string;
        href: string;
        modalId?: LegalDocument['id'] | 'press-kit';
        route?: SiteRoute;
      }[];
    }[];
  };
  legalDocs: Record<LegalDocument['id'], LegalDocument>;
}
