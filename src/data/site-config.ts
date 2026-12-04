import { EQUIPMENT_CATEGORIES, EQUIPMENT_ITEMS, type EquipmentItem } from "./equipment";
import { SPECIES_LIST, type FishSpecies } from "./species";
import {
  OFFICIAL_CITATIONS,
  REGULATION_RULES,
  MINIMUM_SIZE_RULES,
  type LegalCitation,
  type RegulationRule,
  type MinimumSizeRule,
} from "./regulations";

export interface NavChildConfig {
  label: string;
  href: string;
  desc: string;
}

export interface NavItemConfig {
  label: string;
  href?: string;
  children?: NavChildConfig[];
}

export interface ManagedEquipmentItem extends Omit<EquipmentItem, "category"> {
  category: string;
  price?: string;
  stockCount?: number;
  stockStatus?: "In Stock" | "Low Stock" | "Out of Stock" | "Not Tracked";
}

export interface HomepageSectionConfig {
  id: "hero" | "pillars" | "destinations" | "editorial";
  label: string;
  visible: boolean;
}

export interface SiteThemeConfig {
  navyBg: string;
  navySecondary: string;
  oceanAccent: string;
  sandBg: string;
  sandCard: string;
  pageBg: string;
  textInk: string;
  displayFont: "fraunces" | "inter" | "serif";
  bodyFont: "inter" | "system";
}

export interface SiteConfig {
  brand: {
    title: string;
    subtitle: string;
    tagline: string;
  };
  theme: SiteThemeConfig;
  navigation: NavItemConfig[];
  homepage: {
    heroBadge: string;
    heroTitle: string;
    heroTagline: string;
    heroDescription: string;
    heroImage: string;
    pillarsEyebrow: string;
    pillarsTitle: string;
    destinationsEyebrow: string;
    destinationsTitle: string;
    editorialEyebrow: string;
    editorialTitle: string;
    noticeTitle: string;
    noticeBody: string;
    sections: HomepageSectionConfig[];
  };
  footer: {
    description: string;
    disclaimer: string;
    copyright: string;
    authorityLinks: { label: string; url: string }[];
  };
  equipmentCategories: string[];
  equipmentItems: ManagedEquipmentItem[];
  species: FishSpecies[];
  regulations: {
    rules: RegulationRule[];
    minimumSizes: MinimumSizeRule[];
    citations: LegalCitation[];
  };
}

export const DEFAULT_SITE_CONFIG: SiteConfig = {
  brand: {
    title: "TUNIFISH",
    subtitle: "Tunisia Outdoor Guide",
    tagline: "Discover. Explore. Fish Responsibly.",
  },
  theme: {
    navyBg: "#061426",
    navySecondary: "#0A223D",
    oceanAccent: "#0E4D7B",
    sandBg: "#FAF7F2",
    sandCard: "#E8DCC8",
    pageBg: "#FFFFFF",
    textInk: "#0F1E2E",
    displayFont: "fraunces",
    bodyFont: "inter",
  },
  navigation: [
    {
      label: "Fishing",
      children: [
        {
          label: "Sea Fishing Guide",
          href: "/fishing/sea",
          desc: "9 marine techniques from shore to deep-sea",
        },
        {
          label: "Freshwater Fishing",
          href: "/fishing/freshwater",
          desc: "Rivers, lakes, reservoirs, carp & predators",
        },
      ],
    },
    {
      label: "Destinations",
      children: [
        {
          label: "Interactive Tunisia Map",
          href: "/locations",
          desc: "Coastal hubs, reservoirs & protected zones",
        },
        {
          label: "Weather & Sea Conditions",
          href: "/conditions",
          desc: "Live Open-Meteo wind, waves & moon phase",
        },
      ],
    },
    {
      label: "Calendar & Species",
      children: [
        {
          label: "Seasonal Calendar",
          href: "/calendar",
          desc: "Monthly fishing, spearfishing & hunting windows",
        },
        {
          label: "Species Encyclopedia",
          href: "/species",
          desc: "18 Mediterranean & freshwater fish profiles",
        },
      ],
    },
    { label: "Equipment", href: "/equipment" },
    { label: "Laws & Hunting", href: "/regulations" },
    { label: "Learn", href: "/learn" },
  ],
  homepage: {
    heroBadge: "Mediterranean Coast & Inland Reservoirs · Tunisia",
    heroTitle: "TUNIFISH",
    heroTagline: "Discover. Explore. Fish Responsibly.",
    heroDescription:
      "The premier English-language guide to marine angling, freshwater reservoir fishing, underwater hunting, and outdoor stewardship across Tunisia—built with live Open-Meteo marine telemetry and verified official regulations.",
    heroImage: "/images/hero-mediterranean.jpg",
    pillarsEyebrow: "Complete Tunisian Outdoor Platform",
    pillarsTitle: "Every Discipline, Habitat & Legal Rule in One Place",
    destinationsEyebrow: "From Tabarka to Djerba",
    destinationsTitle: "Featured Fishing Destinations",
    editorialEyebrow: "Learning Center & Official Advisories",
    editorialTitle: "Latest Fishing Guides & Verified Notices",
    noticeTitle: "2026–2027 Terrestrial & Wetland Hunting Order + Marine Protected Areas",
    noticeBody:
      "DGF Ministerial Order (8 Sept 2026) sets active 2026–2027 hunting windows, while Law No. 94-13 & APAL enforce strict grouper, 1 kg octopus, and Bluefin Tuna release rules.",
    sections: [
      { id: "hero", label: "Cinematic Hero & Telemetry Strip", visible: true },
      { id: "pillars", label: "Platform Pillars (Sea, Freshwater, Gear)", visible: true },
      { id: "destinations", label: "Featured Fishing Destinations", visible: true },
      { id: "editorial", label: "Latest Guides & Verified Notices", visible: true },
    ],
  },
  footer: {
    description:
      "An independent English-language knowledge platform for marine fishing, freshwater angling, underwater hunting, and legal outdoor stewardship in Tunisia.",
    disclaimer:
      "TUNIFISH is an independent educational guide, not an official government portal. Regulations, closed seasons, and dam permits are subject to ministerial updates in the Official Gazette (JORT) and regional CRDA / Maritime Guard directives.",
    copyright: "© 2026 TUNIFISH — Tunisia Fishing & Outdoor Guide.",
    authorityLinks: [
      { label: "MARHP / DGPA / DGF", url: "https://www.agriculture.tn/" },
      { label: "APAL (Marine Protected Areas)", url: "https://www.apal.nat.tn/" },
      { label: "INSTM (Marine Sciences)", url: "https://www.instm.agrinet.tn/" },
      { label: "ICCAT (Bluefin Tuna Rules)", url: "https://www.iccat.int/en/" },
    ],
  },
  equipmentCategories: [...EQUIPMENT_CATEGORIES],
  equipmentItems: EQUIPMENT_ITEMS.map((item) => ({
    ...item,
    price: "",
    stockCount: undefined,
    stockStatus: "Not Tracked",
  })),
  species: SPECIES_LIST.map((s) => ({
    ...s,
    image: s.image || `/images/species/${s.slug}.jpg`,
  })),
  regulations: {
    rules: REGULATION_RULES,
    minimumSizes: MINIMUM_SIZE_RULES,
    citations: OFFICIAL_CITATIONS,
  },
};
