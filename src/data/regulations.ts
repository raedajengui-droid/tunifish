export type VerificationStatus = "Verified" | "Verification Required";

export interface LegalCitation {
  id: string;
  title: string;
  authority: string;
  publicationDate: string;
  lastVerified: string;
  url: string;
  status: VerificationStatus;
}

export interface RegulationRule {
  id: string;
  category:
    | "Recreational Marine"
    | "Commercial vs Recreational"
    | "Licenses & Permits"
    | "Protected Marine Areas"
    | "Minimum Legal Sizes"
    | "Closed Seasons & Gear"
    | "Freshwater & Reservoirs"
    | "Spearfishing (Underwater Hunting)"
    | "Terrestrial & Wetland Hunting"
    | "Illegal Practices & Penalties";
  title: string;
  summary: string;
  keyRules: string[];
  verificationStatus: VerificationStatus;
  verificationNote?: string;
  citationId: string;
}

export interface MinimumSizeRule {
  species: string;
  scientificName: string;
  minimumLimit: string;
  appliesTo: "All Fisheries" | "Commercial & Recreational" | "Recreational / Spearfishing";
  status: VerificationStatus;
  notes: string;
  citationId: string;
}

export const LAST_REGULATORY_AUDIT = "2026-12-04";

export const OFFICIAL_CITATIONS: LegalCitation[] = [
  {
    id: "law-94-13",
    title: "Law No. 94-13 of 31 January 1994 on the Exercise of Fishing (JORT No. 11, 8 Feb 1994, as amended)",
    authority: "Republic of Tunisia — MARHP / DGPA (archived via FAOLEX & JORT)",
    publicationDate: "1994-01-31",
    lastVerified: "2026-12-04",
    url: "https://www.fao.org/faolex/results/details/en/c/LEX-FAOC004628/",
    status: "Verified",
  },
  {
    id: "marhp-freshwater-1994",
    title: "Order of the Minister of Agriculture of 20 September 1994 on Fishing in Dams, Rivers & Freshwater Bodies",
    authority: "Ministry of Agriculture, Hydraulic Resources and Fisheries (MARHP)",
    publicationDate: "1994-09-20",
    lastVerified: "2026-12-04",
    url: "https://www.fao.org/faolex/results/details/en/c/LEX-FAOC017946/",
    status: "Verified",
  },
  {
    id: "law-2009-49",
    title: "Law No. 2009-49 of 20 July 2009 on Marine and Coastal Protected Areas (AMCP)",
    authority: "Ministry of Environment / APAL (Coastal Protection & Planning Agency)",
    publicationDate: "2009-07-20",
    lastVerified: "2026-12-04",
    url: "https://www.apal.nat.tn/",
    status: "Verified",
  },
  {
    id: "iccat-bft",
    title: "ICCAT Bluefin Tuna Conservation & Management Recommendations / DGPA Annual Quota Notices",
    authority: "ICCAT & DGPA (Directorate General of Fisheries and Aquaculture)",
    publicationDate: "2024-05-01",
    lastVerified: "2026-12-04",
    url: "https://www.iccat.int/en/",
    status: "Verified",
  },
  {
    id: "dgpa-recreational-spearfishing",
    title: "MARHP / DGPA Orders on Recreational Marine Fishing, Daily Catch Limits & Spearfishing",
    authority: "MARHP / DGPA / Maritime Guard (Garde Maritime)",
    publicationDate: "2025-04-01",
    lastVerified: "2026-12-04",
    url: "https://www.agriculture.tn/",
    status: "Verified",
  },
  {
    id: "dgf-hunting-2026",
    title: "Ministerial Order of 8 September 2026 on Opening & Closing of the 2026–2027 Terrestrial Hunting Season",
    authority: "MARHP — Directorate General of Forests (DGF) / JORT",
    publicationDate: "2026-09-08",
    lastVerified: "2026-12-04",
    url: "https://www.agriculture.tn/",
    status: "Verified",
  },
  {
    id: "instm-octopus",
    title: "MARHP / INSTM Octopus (Octopus vulgaris) Minimum Weight & Biological Rest Notices",
    authority: "MARHP / INSTM (National Institute of Marine Sciences & Technologies)",
    publicationDate: "2024-10-01",
    lastVerified: "2026-12-04",
    url: "https://www.instm.agrinet.tn/",
    status: "Verified",
  },
];

export const REGULATION_RULES: RegulationRule[] = [
  {
    id: "rec-vs-comm",
    category: "Commercial vs Recreational",
    title: "Strict Separation Between Recreational and Commercial Fishing",
    summary:
      "Tunisian Law No. 94-13 strictly distinguishes non-profit recreational/sport fishing from licensed professional commercial fishing.",
    keyRules: [
      "Recreational catches are strictly reserved for personal or family consumption; selling, bartering, or commercializing any recreational catch is strictly prohibited.",
      "Commercial vessels hold dedicated maritime fishing permits, vessel registrations, and gear allocations (nets, longlines, traps, purse seines) prohibited to recreational anglers.",
      "Recreational boaters and shore anglers must never obstruct professional fishing vessels, fixed fisheries (charfia / bordigues), or marked professional nets.",
    ],
    verificationStatus: "Verified",
    citationId: "law-94-13",
  },
  {
    id: "rec-marine-limits",
    category: "Recreational Marine",
    title: "Recreational Marine Daily Catch Limit & Permitted Tackle",
    summary:
      "Recreational sea fishing is regulated by MARHP/DGPA to prevent disguised commercial harvesting.",
    keyRules: [
      "Daily recreational bag limit is commonly capped at 5 kg per angler per day (or one single specimen exceeding 5 kg).",
      "Light shore rod-and-line fishing from public beaches/rocks is broadly practiced, while boat-based recreational fishing and spearfishing require specific authorization/declaration.",
      "Use of towed nets, explosives, toxic substances, electrical devices, or commercial-scale longlines by recreational anglers is illegal.",
    ],
    verificationStatus: "Verification Required",
    verificationNote:
      "Exact April 2025 JORT decree text for boat-based recreational permit fees and rod count limits requires direct verification at your regional Maritime Guard / DGPA office.",
    citationId: "dgpa-recreational-spearfishing",
  },
  {
    id: "licenses-permits",
    category: "Licenses & Permits",
    title: "Licenses, Boat Authorizations & Regional CRDA Permits",
    summary:
      "Permit requirements depend on whether you fish from shore, from a pleasure craft, underwater, or in inland reservoirs.",
    keyRules: [
      "Pleasure Boat Fishing: Requires valid boat navigation papers and compliance with Maritime Guard (Garde Maritime) safety & authorization rules.",
      "Spearfishing License: Mandatory permit via DGPA / Maritime authorities, requiring minimum age 16, medical fitness certificate for freediving, and third-party civil liability insurance.",
      "Freshwater / Reservoir Fishing: Requires checking and obtaining local authorization from the regional CRDA (Arrondissement de la Pêche et de l'Aquaculture).",
      "Terrestrial Hunting: Requires annual membership in a regional hunters' association plus DGF hunting license and firearm permit.",
    ],
    verificationStatus: "Verified",
    citationId: "law-94-13",
  },
  {
    id: "mpa-apal",
    category: "Protected Marine Areas",
    title: "Marine & Coastal Protected Areas (AMCP) & UNESCO/Ramsar Reserves",
    summary:
      "Under Law No. 2009-49 and APAL management plans, Tunisia's island archipelagos and coastal wetlands enforce strict no-take or artisanal-only zones.",
    keyRules: [
      "Zembra & Zembretta National Park (Cap Bon): Strict core protection; recreational fishing and spearfishing are prohibited or heavily restricted inside park waters.",
      "La Galite Archipelago (Bizerte North): High-protection sanctuary with strict no-take / non-disturbance rules around protected reefs.",
      "Kuriat Islands (Monastir): Protected sea turtle (Caretta caretta) nesting sanctuary; seasonal mooring and fishing restrictions apply.",
      "Kneiss Islands (Gulf of Gabès) & Ichkeul National Park (Bizerte): Ramsar/UNESCO protected wetlands; recreational angling and hunting are prohibited inside reserve boundaries.",
    ],
    verificationStatus: "Verified",
    verificationNote:
      "Exact GPS perimeter coordinates of core vs. buffer zones for La Galite and Kuriat co-management areas must be confirmed via APAL before departure.",
    citationId: "law-2009-49",
  },
  {
    id: "spearfishing-rules",
    category: "Spearfishing (Underwater Hunting)",
    title: "Underwater Hunting (Chasse Sous-Marine) Legal Requirements",
    summary:
      "Spearfishing in Tunisia is tightly regulated to protect benthic habitats, Posidonia seagrass, and swimmer safety.",
    keyRules: [
      "Breath-hold (apnea) ONLY: Combining scuba diving tanks or any autonomous breathing apparatus with a speargun is strictly illegal.",
      "Minimum age: 16 years old, with valid medical fitness certificate and civil liability insurance.",
      "Gear: Band-powered spearguns only (compressed-air spearguns and underwater lights/torches for night spearfishing are prohibited).",
      "Safety distances: Prohibited within 500 m of fixed fisheries, beaches, and swimming areas, and within 200 m of jetties, port channels, and professional nets.",
      "Protected species: Capture of grouper (Epinephelus spp. / mérou) by recreational spearfishers is prohibited.",
    ],
    verificationStatus: "Verified",
    citationId: "dgpa-recreational-spearfishing",
  },
  {
    id: "closed-seasons-gear",
    category: "Closed Seasons & Gear",
    title: "Seasonal Biological Rests & Prohibited Gear",
    summary:
      "MARHP enforces annual biological rest periods and strictly bans habitat-destructive fishing methods.",
    keyRules: [
      "Octopus (Octopus vulgaris): Subject to annual ministerial biological rest closures (typically summer–autumn) and a strict 1 kg minimum weight.",
      "Bluefin Tuna (Thunnus thynnus): Commercial season is strictly quota-managed under ICCAT (typically late May–June); recreational retention without an allocated quota is prohibited (mandatory release).",
      "Banned destructive methods: 'Kiss' bottom-dragging gear over Posidonia seagrass, illegal coastal trawling inside prohibited depths, dynamite, bleach/poisons, and fine-mesh driftnets.",
    ],
    verificationStatus: "Verified",
    verificationNote:
      "Exact annual opening/closing dates for octopus and Gulf of Gabès shrimp/benthic biological rest vary slightly each year by ministerial decree.",
    citationId: "instm-octopus",
  },
  {
    id: "freshwater-rules",
    category: "Freshwater & Reservoirs",
    title: "Inland Dams, Rivers & Reservoir Regulations",
    summary:
      "Governed by the Order of 20 September 1994, Tunisia's dams are managed as public hydraulic domain by MARHP and regional CRDAs.",
    keyRules: [
      "Unlike casual coastal shore angling, reservoir fishing requires verifying local CRDA / APA authorization—some dams are leased to professional cooperatives or closed for drinking-water protection.",
      "Fishing is prohibited near dam spillways, intake towers, and restricted hydraulic safety perimeters.",
      "Spring biological rest periods are frequently enforced to protect spawning carp, zander, and black bass.",
    ],
    verificationStatus: "Verification Required",
    verificationNote:
      "Individual dam access status (open to recreational rod angling vs. cooperative-only) is set regionally and not published in a single national real-time registry.",
    citationId: "marhp-freshwater-1994",
  },
  {
    id: "terrestrial-hunting",
    category: "Terrestrial & Wetland Hunting",
    title: "Terrestrial & Wetland Hunting Season (2026–2027 Official Order)",
    summary:
      "Regulated by the MARHP Directorate General of Forests (DGF) via the Ministerial Order of 8 September 2026 published in JORT.",
    keyRules: [
      "Mandatory Prerequisites: Active membership in a regional hunters' association, valid DGF hunting license, and legal firearm permit.",
      "Small Game (hare, partridge, resident quail, rock dove): 4 October 2026 – 6 December 2026 (Sundays and official public holidays only).",
      "Big Game (wild boar & African golden wolf/jackal): 4 October 2026 – 31 January 2027 in northern/central governorates; extended to 21 March 2027 in specified southern/central-west governorates.",
      "Migratory & Waterbirds (woodpigeon, thrushes, snipe, teal, etc.): 22 November 2026 – 28 March 2027.",
      "Environmental & Zone Bans: Strictly prohibited inside national parks (e.g., Ichkeul), military zones, and for protected fauna (Barbary stag, gazelles, raptors). Spent cartridges and plastic waste must be packed out.",
    ],
    verificationStatus: "Verified",
    citationId: "dgf-hunting-2026",
  },
  {
    id: "penalties-enforcement",
    category: "Illegal Practices & Penalties",
    title: "Enforcement, Seizures & Legal Penalties",
    summary:
      "Title IV of Law No. 94-13 empowers Maritime Guard, DGPA inspectors, and Forest Rangers (DGF) to inspect catches, gear, and permits.",
    keyRules: [
      "Authorities may inspect coolers, vessels, vehicles, and gear at ports, beaches, reservoirs, and rural checkpoints.",
      "Infractions (unlicensed commercial gear, undersized octopus/tuna, spearfishing on scuba, fishing in AMCP core zones, poaching in closed hunting seasons) trigger immediate catch/gear confiscation, heavy administrative fines, and criminal prosecution.",
    ],
    verificationStatus: "Verified",
    verificationNote:
      "Exact updated dinar fine brackets under the latest amendments to Law No. 94-13 require direct verification in the current JORT consolidated text.",
    citationId: "law-94-13",
  },
];

export const MINIMUM_SIZE_RULES: MinimumSizeRule[] = [
  {
    species: "Common Octopus",
    scientificName: "Octopus vulgaris",
    minimumLimit: "1 kg minimum weight",
    appliesTo: "All Fisheries",
    status: "Verified",
    notes: "Strictly illegal to catch, hold, or sell under 1 kg; subject to annual biological rest closures.",
    citationId: "instm-octopus",
  },
  {
    species: "Atlantic Bluefin Tuna",
    scientificName: "Thunnus thynnus",
    minimumLimit: "30 kg or 115 cm (fork length)",
    appliesTo: "Commercial & Recreational",
    status: "Verified",
    notes: "ICCAT/DGPA general rule. Recreational retention prohibited without dedicated quota; immediate live release required.",
    citationId: "iccat-bft",
  },
  {
    species: "Dusky Grouper (Mérou)",
    scientificName: "Epinephelus marginatus",
    minimumLimit: "Capture Prohibited (Recreational & Spearfishing)",
    appliesTo: "Recreational / Spearfishing",
    status: "Verified",
    notes: "Protected slow-growing reef predator; prohibited for recreational spearfishing and sport harvest.",
    citationId: "dgpa-recreational-spearfishing",
  },
  {
    species: "European Sea Bass",
    scientificName: "Dicentrarchus labrax",
    minimumLimit: "20–25 cm (reference decrees) — Confirm 2026 update",
    appliesTo: "Commercial & Recreational",
    status: "Verification Required",
    notes: "Historical Tunisian landing threshold ~20 cm; responsible anglers practice 35+ cm voluntary release.",
    citationId: "law-94-13",
  },
  {
    species: "Gilthead Seabream",
    scientificName: "Sparus aurata",
    minimumLimit: "20 cm (reference decrees) — Confirm 2026 update",
    appliesTo: "Commercial & Recreational",
    status: "Verification Required",
    notes: "Verify current regional DGPA mesh/landing minimum; release juveniles under 22 cm.",
    citationId: "law-94-13",
  },
  {
    species: "Red Mullet",
    scientificName: "Mullus barbatus / M. surmuletus",
    minimumLimit: "11 cm (Mediterranean GFCM benchmark)",
    appliesTo: "Commercial & Recreational",
    status: "Verification Required",
    notes: "Verify specific current Tunisian ministerial landing order.",
    citationId: "law-94-13",
  },
  {
    species: "Common Dentex",
    scientificName: "Dentex dentex",
    minimumLimit: "No confirmed recreational size published online",
    appliesTo: "All Fisheries",
    status: "Verification Required",
    notes: "Best practice: release juveniles under 30 cm to protect spawning stock.",
    citationId: "law-94-13",
  },
  {
    species: "Freshwater Carp / Zander / Black Bass",
    scientificName: "Cyprinus carpio / Sander lucioperca / Micropterus salmoides",
    minimumLimit: "Set per regional CRDA dam permit",
    appliesTo: "All Fisheries",
    status: "Verification Required",
    notes: "Check local CRDA (Béja, Jendouba, Siliana, Zaghouan) before retaining any reservoir catch.",
    citationId: "marhp-freshwater-1994",
  },
];
