import type {
  DoctorId,
  DurationUnit,
  GoalId,
  LoyaltyId,
  MethodId,
} from "@/lib/calculator";

export type Locale = "ar" | "fr";

export type PluralCategory = "zero" | "one" | "two" | "few" | "many" | "other";
export type PluralForms = Record<PluralCategory, string>;

export interface NavItem {
  href: string;
  label: string;
}

export interface ServiceContent {
  id: string;
  title: string;
  /** Short body shown in the glass panel when the card expands. */
  description: string;
  image: string;
  imageAlt: string;
  /** First card uses the white-background tooth photo blended into the card. */
  blend?: boolean;
}

export interface StatContent {
  id: string;
  value: string;
  label: string;
}

export interface DoctorContent {
  id: DoctorId;
  name: string;
  specialty: string;
  bio: string;
  image: string;
  imageAlt: string;
}

export interface StoryContent {
  id: string;
  tab: string;
  title: string;
  body: string;
  bullets: [string, string];
}

export interface CalculatorCopy {
  eyebrow: string;
  title: string;
  body: string;
  goalStep: string;
  methodStep: string;
  loyaltyStep: string;
  teethStep: string;
  goals: Record<GoalId, string>;
  methods: Record<MethodId, { tab: string; name: string }>;
  loyalty: Record<LoyaltyId, string>;
  allTeeth: string;
  selectHint: string;
  selectionCount: string;
  archAria: string;
  toothAria: string;
  resultTitle: string;
  complexityLabel: string;
  complexityNote: string;
  durationLabel: string;
  durationNote: string;
  doctorsTitle: string;
  planTitle: string;
  costLabel: string;
  discountNote: string;
  costTemplate: string;
  currency: string;
  disclaimer: string;
  plans: Record<MethodId, [string, string, string]>;
  durationForms: Record<DurationUnit, PluralForms>;
}

export interface BookingCopy {
  eyebrow: string;
  title: string;
  body: string;
  nameLabel: string;
  namePlaceholder: string;
  phoneLabel: string;
  phonePlaceholder: string;
  serviceLabel: string;
  servicePlaceholder: string;
  serviceOptions: string[];
  dateLabel: string;
  submit: string;
  privacy: string;
  errors: {
    name: string;
    phone: string;
    service: string;
    date: string;
  };
  notActiveTitle: string;
  notActiveBody: string;
  callCta: string;
}

export interface FooterCopy {
  navTitle: string;
  about: string;
  contactTitle: string;
  hoursTitle: string;
  hoursWeek: string;
  hoursFriday: string;
  address: string;
  followTitle: string;
  socialsSoon: string;
  copyright: string;
  privacy: string;
  terms: string;
}

export interface Dictionary {
  locale: Locale;
  dir: "rtl" | "ltr";
  meta: {
    title: string;
    description: string;
  };
  brand: {
    name: string;
    tagline: string;
    homeLabel: string;
  };
  nav: {
    label: string;
    items: NavItem[];
    contactCta: string;
    menuOpen: string;
    menuClose: string;
    skipToContent: string;
  };
  localeSwitch: {
    label: string;
    short: string;
  };
  hero: {
    lines: string[];
    subtext: string;
    sideTitle: [string, string];
    cta: string;
    toothAlt: string;
    watermark: string;
  };
  about: {
    eyebrow: string;
    title: string;
    body: string;
    imageAlt: string;
    stats: StatContent[];
  };
  services: {
    eyebrow: string;
    title: string;
    body: string;
    cta: string;
    items: ServiceContent[];
  };
  specialists: {
    eyebrow: string;
    title: string;
    body: string;
    cta: string;
    moreCount: string;
    prevLabel: string;
    nextLabel: string;
    avatarsAlt: [string, string, string];
    doctors: Record<DoctorId, DoctorContent>;
  };
  calculator: CalculatorCopy;
  testimonials: {
    eyebrow: string;
    title: string;
    body: string;
    illustrativeBadge: string;
    illustrativeNote: string;
    beforeLabel: string;
    afterLabel: string;
    dragLabel: string;
    sliderAria: string;
    whatWeDid: string;
    beforeAlt: string;
    afterAlt: string;
    portraitAlt: string;
    stories: StoryContent[];
  };
  booking: BookingCopy;
  footer: FooterCopy;
  notFound: {
    title: string;
    body: string;
    back: string;
  };
}
