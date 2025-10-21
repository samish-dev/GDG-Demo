/**
 * TypeScript interfaces for the Toothbrush Landing Page
 * Based on functional requirements document
 */

export interface HeroSectionProps {
  headline: string;
  subheadline: string;
  ctaText: string;
  ctaUrl: string;
  heroImage: {
    src: string;
    alt: string;
    width: number;
    height: number;
  };
  videoLoop?: {
    src: string;
    poster: string;
  };
}

export interface BenefitItem {
  icon: string;
  title: string;
  description: string;
  ctaLink?: string;
}

export interface ProductBenefitsProps {
  benefits: BenefitItem[];
  sectionTitle: string;
}

export interface ShowcaseImage {
  src: string;
  alt: string;
  caption?: string;
}

export interface ProductShowcaseProps {
  images: ShowcaseImage[];
  show360View?: boolean;
  demoVideo?: {
    src: string;
    poster: string;
    caption: string;
  };
}

export interface Testimonial {
  id: string;
  customerName: string;
  customerPhoto?: string;
  rating: number;
  review: string;
  isVerified: boolean;
  date: string;
}

export interface SocialProofProps {
  testimonials: Testimonial[];
  mediaEndorsements?: {
    logo: string;
    quote: string;
    source: string;
  }[];
}

export interface PricingTier {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  features: string[];
  ctaText: string;
  ctaUrl: string;
  isPopular?: boolean;
  urgencyBadge?: string;
}

export interface PricingSectionProps {
  tiers: PricingTier[];
  sectionTitle: string;
}

export interface EmailCaptureProps {
  headline: string;
  subheadline?: string;
  placeholder: string;
  ctaText: string;
  requireGdprConsent: boolean;
  onSubmit: (email: string, consent?: boolean) => Promise<void>;
}

export interface BrandStoryProps {
  title: string;
  narrative: string;
  founderStory?: string;
  values: string[];
  sustainabilityMessage?: string;
  lifestyleImage?: {
    src: string;
    alt: string;
  };
}

export interface FooterProps {
  companyName: string;
  links: {
    about?: string;
    contact?: string;
    faqs?: string;
    privacy?: string;
    terms?: string;
  };
  socialMedia: {
    platform: string;
    url: string;
    icon: string;
  }[];
  trustBadges: {
    name: string;
    logo: string;
  }[];
  newsletterSignup?: boolean;
}

// Complete landing page data structure
export interface LandingPageData {
  hero: HeroSectionProps;
  benefits: ProductBenefitsProps;
  showcase: ProductShowcaseProps;
  socialProof: SocialProofProps;
  pricing: PricingSectionProps;
  emailCapture: EmailCaptureProps;
  brandStory: BrandStoryProps;
  footer: FooterProps;
}

// Analytics and tracking types
export interface AnalyticsEvent {
  event: string;
  category: string;
  label?: string;
  value?: number;
  position?: string;
}

// Form validation types
export interface FormErrors {
  email?: string;
  consent?: string;
}

export interface FormState {
  email: string;
  consent: boolean;
  isSubmitting: boolean;
  errors: FormErrors;
  success: boolean;
}