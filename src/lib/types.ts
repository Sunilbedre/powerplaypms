export interface SiteSettings {
  companyName: string;
  tagline: string;
  domain: string;
  phone: string;
  email: string;
  contactPerson: string;
  contactDesignation: string;
  addressLine1: string;
  addressLine2: string;
  addressLine3: string;
  city: string;
  logoUrl: string;
  partnerPhotoUrl: string;
  whatsappEnabled: boolean;
  whatsappNumber: string;
  mapsEmbedEnabled: boolean;
  mapsEmbedUrl: string;
  heroDesktopImage: string;
  heroMobileImage: string;
  aboutImage: string;
  ogImage: string;
  socialFacebook: string;
  socialLinkedin: string;
  socialInstagram: string;
}

export interface HomepageContent {
  heroEyebrow: string;
  heroHeadingPrefix: string;
  heroHeadingHighlight: string;
  heroDescription: string;
  heroPrimaryCta: string;
  heroSecondaryCta: string;
  heroSupportingLine: string;
  commitments: { title: string; description: string; icon: string }[];
  aboutEyebrow: string;
  aboutHeading: string;
  aboutParagraphs: string[];
  aboutExperienceNumber: string;
  aboutExperienceLabel: string;
  aboutCta: string;
  divisionsEyebrow: string;
  divisionsHeading: string;
  divisionsDescription: string;
  divisions: {
    id: string;
    number: string;
    title: string;
    description: string;
    services: string[];
    ctaLabel: string;
    href: string;
    imageUrl: string;
  }[];
  servicesEyebrow: string;
  servicesHeading: string;
  servicesDescription: string;
  industriesEyebrow: string;
  industriesHeading: string;
  industriesDescription: string;
  whyEyebrow: string;
  whyHeading: string;
  whyDescription: string;
  whyFeatures: { title: string; description: string; icon: string }[];
  whyCta: string;
  methodologyEyebrow: string;
  methodologyHeading: string;
  methodologyNote: string;
  methodologySteps: { step: string; title: string; description: string }[];
  leadershipEyebrow: string;
  leadershipHeading: string;
  leadershipCopy: string;
  leadershipCta: string;
  ctaHeading: string;
  ctaDescription: string;
  ctaPrimary: string;
  ctaSecondary: string;
}

export interface AboutPageContent {
  pageTitle: string;
  subtitle: string;
  bannerImage: string;
  overviewParagraphs: string[];
  objective: string;
  mission: string;
  policy: string;
  strategy: string;
  coreValues: string[];
}

export interface LeadershipContent {
  pageTitle: string;
  subtitle: string;
  bannerImage: string;
  name: string;
  designation: string;
  experienceHighlight: string;
  bioParagraphs: string[];
  academicQualifications: string[];
  leadershipTraining: string[];
  serviceCommunityExperience: string[];
  previousProfessionalExposure: string[];
  previousExposureDisclaimer: string;
  clientBenefits: string[];
  credentialsDisclaimer: string;
}

export interface WhyPowerplayContent {
  pageTitle: string;
  description: string;
  bannerImage: string;
  differentiators: { title: string; description: string }[];
  commitmentHeading: string;
  commitmentCopy: string;
  closingStatement: string;
}

export interface LegalPageContent {
  pageTitle: string;
  lastUpdated: string;
  intro: string;
  sections: { heading: string; body: string[] }[];
}

export interface ServiceRecord {
  slug: string;
  division: "ifm" | "painting";
  title: string;
  shortDesc: string;
  heroHeading: string;
  heroDesc: string;
  imageUrl: string;
  bannerUrl: string;
  sortOrder: number;
  isFeaturedHome: boolean;
  content: {
    introParagraphs?: string[];
    sections: {
      heading: string;
      description?: string;
      items?: string[];
    }[];
    benefits?: { title: string; description: string }[];
    processSteps?: { step: string; title: string; description: string }[];
    processNote?: string;
    complianceNote?: string;
    closingHeading: string;
    closingCtaLabel: string;
  };
  seoTitle: string;
  seoDescription: string;
}

export interface IndustryRecord {
  slug: string;
  title: string;
  shortDesc: string;
  detailedDesc: string;
  imageUrl: string;
  capabilities: string[];
  sortOrder: number;
}

export interface PageSeoRecord {
  path: string;
  title: string;
  description: string;
  keywords: string;
  ogImage: string;
}

export type EnquiryStatus = "New" | "Contacted" | "In Progress" | "Qualified" | "Closed";

export interface EnquiryRecord {
  id: number;
  reference_no: string;
  full_name: string;
  company: string;
  email: string;
  mobile: string;
  property_location: string;
  property_type: string;
  required_service: string;
  message: string;
  consent: number;
  source_page: string;
  status: EnquiryStatus;
  internal_notes: string;
  ip_address: string;
  created_at: string;
  updated_at: string;
}
