import type { VerificationStatus } from "./regulations";

export type CalendarTrack =
  | "Sea Angling"
  | "Freshwater Angling"
  | "Spearfishing"
  | "Terrestrial & Wetland Hunting";

export interface MonthlyTrackEntry {
  monthIndex: number; // 0 = Jan .. 11 = Dec
  monthName: string;
  track: CalendarTrack;
  ecologicalSummary: string;
  targetSpecies: string[];
  recommendedConditions: string;
  legalStatus: "Permitted (Verify Local Rules)" | "Restricted / Partial Closure" | "Closed Season" | "Verification Required";
  legalWindowNote: string;
  verificationStatus: VerificationStatus;
  citationTitle: string;
}

export const MONTHS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
] as const;

export const CALENDAR_TRACKS: CalendarTrack[] = [
  "Sea Angling",
  "Freshwater Angling",
  "Spearfishing",
  "Terrestrial & Wetland Hunting",
];

function buildSeaEntry(monthIndex: number): MonthlyTrackEntry {
  const monthName = MONTHS[monthIndex];
  const map: Record<
    number,
    Omit<MonthlyTrackEntry, "monthIndex" | "monthName" | "track">
  > = {
    0: {
      ecologicalSummary: "Prime winter European sea bass and white seabream activity in aerated surf and harbor channels.",
      targetSpecies: ["European Sea Bass", "White Seabream", "Yellowmouth Barracuda"],
      recommendedConditions: "Post-storm receding NW swell, 13–15 °C sea temp, dawn/dusk low light.",
      legalStatus: "Permitted (Verify Local Rules)",
      legalWindowNote: "Recreational rod-and-line fishing open; 5 kg/day bag limit (verify local Maritime Guard notices).",
      verificationStatus: "Verification Required",
      citationTitle: "Law No. 94-13 & MARHP/DGPA Recreational Orders",
    },
    1: {
      ecologicalSummary: "Late-winter sea bass and cuttlefish/squid activity along northern & Sahel rocky coastlines.",
      targetSpecies: ["European Sea Bass", "White Seabream", "Common Octopus"],
      recommendedConditions: "Mild sunny afternoons between winter fronts; moderate onshore surf.",
      legalStatus: "Permitted (Verify Local Rules)",
      legalWindowNote: "Octopus >= 1 kg minimum strictly enforced; check annual biological rest dates.",
      verificationStatus: "Verified",
      citationTitle: "MARHP / INSTM Octopus Rules & Law No. 94-13",
    },
    2: {
      ecologicalSummary: "Spring transition brings gilthead seabream into warming shallow Gulf of Hammamet & Gabès flats.",
      targetSpecies: ["Gilthead Seabream", "Red Mullet", "Saddled Seabream"],
      recommendedConditions: "Warming 15–17 °C water, gentle easterly breezes.",
      legalStatus: "Permitted (Verify Local Rules)",
      legalWindowNote: "Recreational shore & boat angling open outside AMCP reserves.",
      verificationStatus: "Verification Required",
      citationTitle: "Law No. 94-13 & Law No. 2009-49 (APAL)",
    },
    3: {
      ecologicalSummary: "Strong spring seabream and dentex feeding across Cap Bon, Mahdia, and Kerkennah.",
      targetSpecies: ["Gilthead Seabream", "Common Dentex", "Red Mullet"],
      recommendedConditions: "Stable spring pressure, 16–18 °C sea temp, rising tides in Gulf of Gabès.",
      legalStatus: "Permitted (Verify Local Rules)",
      legalWindowNote: "Observe minimum sizes; avoid Kuriat Islands nesting buffer zones.",
      verificationStatus: "Verification Required",
      citationTitle: "Law No. 94-13 & APAL Kuriat Co-Management",
    },
    4: {
      ecologicalSummary: "Pelagic arrival: little tunny and amberjack patrol Cap Bon & Bizerte; bluefin tuna migrate offshore.",
      targetSpecies: ["Little Tunny", "Greater Amberjack", "Common Dentex"],
      recommendedConditions: "Clear mornings, 18–21 °C sea temp, current edges off headlands.",
      legalStatus: "Restricted / Partial Closure",
      legalWindowNote: "Bluefin tuna strictly quota-controlled (ICCAT/DGPA) — NO free recreational retention (immediate live release).",
      verificationStatus: "Verified",
      citationTitle: "ICCAT / DGPA Bluefin Tuna Conservation Rules",
    },
    5: {
      ecologicalSummary: "Early summer nearshore reef and offshore jigging peak before mid-summer heat.",
      targetSpecies: ["Common Dentex", "Greater Amberjack", "Gilthead Seabream"],
      recommendedConditions: "Early morning (05:00–08:30) and night surfcasting to beat midday heat.",
      legalStatus: "Restricted / Partial Closure",
      legalWindowNote: "Bluefin tuna recreational retention prohibited; check annual octopus summer biological rest opening.",
      verificationStatus: "Verified",
      citationTitle: "ICCAT / DGPA & MARHP Octopus Biological Rest",
    },
    6: {
      ecologicalSummary: "Warm water (24–27 °C) pushes larger fish deeper by day; night surfcasting & offshore jigging dominate.",
      targetSpecies: ["Saddled Seabream", "Greater Amberjack", "Gilthead Seabream"],
      recommendedConditions: "Night surfcasting or dawn offshore boat drifts.",
      legalStatus: "Restricted / Partial Closure",
      legalWindowNote: "Summer octopus biological rest typically active; 500 m swimmer-zone buffers enforced.",
      verificationStatus: "Verification Required",
      citationTitle: "MARHP Summer Seasonal Notices & DGPA",
    },
    7: {
      ecologicalSummary: "Late-summer bluefish packs begin hunting mullet along beaches and harbor mouths.",
      targetSpecies: ["Bluefish", "Little Tunny", "Saddled Seabream"],
      recommendedConditions: "Pre-dawn topwater spinning and after-dark surfcasting.",
      legalStatus: "Restricted / Partial Closure",
      legalWindowNote: "Verify annual octopus closure end-date before targeting cephalopods.",
      verificationStatus: "Verification Required",
      citationTitle: "MARHP / INSTM Seasonal Notices",
    },
    8: {
      ecologicalSummary: "Autumn cooling triggers major coastal feeding runs of seabream, bluefish, and dentex.",
      targetSpecies: ["Gilthead Seabream", "Bluefish", "Common Dentex"],
      recommendedConditions: "First autumn rains & swell shifts; 22–25 °C sea temp.",
      legalStatus: "Permitted (Verify Local Rules)",
      legalWindowNote: "Confirm octopus reopening date via MARHP decree; respect 1 kg minimum.",
      verificationStatus: "Verification Required",
      citationTitle: "MARHP / DGPA Autumn Campaign Notices",
    },
    9: {
      ecologicalSummary: "Peak all-round Tunisian sea fishing month: surfcasting, spinning, and offshore jigging excel.",
      targetSpecies: ["Gilthead Seabream", "European Sea Bass", "Bluefish", "Greater Amberjack"],
      recommendedConditions: "Crisp mornings, 20–23 °C sea temp, moderate swells.",
      legalStatus: "Permitted (Verify Local Rules)",
      legalWindowNote: "Recreational 5 kg/day cap; grouper prohibited; no selling catches.",
      verificationStatus: "Verified",
      citationTitle: "Law No. 94-13 & DGPA Recreational Rules",
    },
    10: {
      ecologicalSummary: "Strong late-autumn sea bass, barracuda, and trophy gilthead seabream surfcasting.",
      targetSpecies: ["European Sea Bass", "Gilthead Seabream", "Yellowmouth Barracuda"],
      recommendedConditions: "Onshore swells, overcast skies, dusk/night windows.",
      legalStatus: "Permitted (Verify Local Rules)",
      legalWindowNote: "Standard recreational rules apply; avoid protected AMCP island zones.",
      verificationStatus: "Verified",
      citationTitle: "Law No. 94-13 & Law No. 2009-49",
    },
    11: {
      ecologicalSummary: "Early winter sea bass and white seabream in aerated surf and rocky coves.",
      targetSpecies: ["European Sea Bass", "White Seabream", "Common Octopus"],
      recommendedConditions: "Between winter gales; watch forecast for sudden mistral winds.",
      legalStatus: "Permitted (Verify Local Rules)",
      legalWindowNote: "Octopus >= 1 kg minimum; verify local port & Maritime Guard advisories.",
      verificationStatus: "Verified",
      citationTitle: "Law No. 94-13 & MARHP",
    },
  };
  return { monthIndex, monthName, track: "Sea Angling", ...map[monthIndex] };
}

function buildFreshwaterEntry(monthIndex: number): MonthlyTrackEntry {
  const monthName = MONTHS[monthIndex];
  const isSpringSpawn = monthIndex >= 2 && monthIndex <= 4;
  const isSummerHeat = monthIndex >= 6 && monthIndex <= 7;
  return {
    monthIndex,
    monthName,
    track: "Freshwater Angling",
    ecologicalSummary: isSpringSpawn
      ? "Spring warming draws carp, barbel, zander, and black bass into shallow dam margins for feeding and spawning."
      : isSummerHeat
        ? "High summer air temps and low reservoir water levels concentrate fish in deeper, cooler basins."
        : "Cooler reservoir temperatures favor active carp feeding and dawn/dusk zander & black bass hunts.",
    targetSpecies: ["Common Carp", "Zander (Pike-Perch)", "Largemouth Black Bass", "Maghreb Barbel"],
    recommendedConditions: isSummerHeat
      ? "Dawn-only sessions; avoid stressing fish in warm low-oxygen shallows."
      : "Stable mild weather, light wind rippling windward reservoir banks.",
    legalStatus: isSpringSpawn ? "Restricted / Partial Closure" : "Verification Required",
    legalWindowNote: isSpringSpawn
      ? "Spring biological rest / spawning closures frequently apply in northern dams—check regional CRDA (Béja, Jendouba, Zaghouan) before fishing."
      : "Mandatory verification of regional CRDA / APA dam permit before fishing; Ichkeul National Park is strictly prohibited year-round.",
    verificationStatus: "Verification Required",
    citationTitle: "Order of 20 Sept 1994 (Freshwater Dams) & Regional CRDA",
  };
}

function buildSpearfishingEntry(monthIndex: number): MonthlyTrackEntry {
  const monthName = MONTHS[monthIndex];
  const isWarm = monthIndex >= 4 && monthIndex <= 9;
  return {
    monthIndex,
    monthName,
    track: "Spearfishing",
    ecologicalSummary: isWarm
      ? "Clear visibility (10–20 m) off Tabarka, Cap Bon, and Mahdia; thermocline stabilizes pelagic & reef fish."
      : "Cooler water (13–17 °C) requires 5–7 mm wetsuits; sea bass and white seabream patrol shallow whitewater.",
    targetSpecies: ["White Seabream", "European Sea Bass", "Common Dentex", "Saddled Seabream"],
    recommendedConditions: "Calm to light swell, high underwater visibility, mandatory surface marker buoy.",
    legalStatus: "Permitted (Verify Local Rules)",
    legalWindowNote:
      "Freedive (apnea) ONLY—scuba tanks strictly illegal. Min age 16 + medical cert + insurance + DGPA permit. Grouper (mérou) harvest PROHIBITED. Stay 500 m from beaches & 200 m from ports/nets.",
    verificationStatus: "Verified",
    citationTitle: "MARHP / DGPA Spearfishing & Law No. 94-13",
  };
}

function buildHuntingEntry(monthIndex: number): MonthlyTrackEntry {
  const monthName = MONTHS[monthIndex];
  // Based on Ministerial Order of 8 September 2026 (2026-2027 Season)
  // Small game: Oct 4 – Dec 6, 2026 (Sundays & holidays)
  // Big game (boar/jackal): Oct 4, 2026 – Jan 31, 2027 (North/Center) or Mar 21, 2027 (South)
  // Migratory waterbirds: Nov 22, 2026 – Mar 28, 2027
  let legalStatus: MonthlyTrackEntry["legalStatus"] = "Closed Season";
  let legalWindowNote = "Closed general hunting season under DGF annual calendar (verify any special pest/boar notices).";
  let targetSpecies = ["Protected Wildlife — Observation Only"];
  let ecologicalSummary = "Spring/summer breeding and nesting period across Tunisian forests and wetlands.";

  if (monthIndex === 9) {
    // Oct
    legalStatus = "Permitted (Verify Local Rules)";
    legalWindowNote =
      "2026–2027 Season Open (Order of 8 Sept 2026): Small game opens Oct 4 (Sundays & holidays only); Big game (wild boar/jackal) opens Oct 4. DGF permit + regional association membership required.";
    targetSpecies = ["Wild Boar", "Golden Jackal", "Hare & Partridge (Sundays/Holidays)"];
    ecologicalSummary = "Autumn opening across northern cork-oak hills and central scrublands.";
  } else if (monthIndex === 10) {
    // Nov
    legalStatus = "Permitted (Verify Local Rules)";
    legalWindowNote =
      "Small game (Sundays/holidays), Big game open, and Migratory/Waterbird hunting opens Nov 22, 2026. Strictly prohibited inside Ichkeul & National Parks.";
    targetSpecies = ["Wild Boar", "Hare & Partridge", "Migratory Birds (from Nov 22)"];
    ecologicalSummary = "Migratory waterbirds arrive across northern valleys; pack out all spent shells.";
  } else if (monthIndex === 11) {
    // Dec
    legalStatus = "Permitted (Verify Local Rules)";
    legalWindowNote =
      "Small game closes Dec 6, 2026. Big game (boar/jackal) & Migratory/Waterbird season remain open under DGF quotas.";
    targetSpecies = ["Wild Boar", "Woodpigeon & Thrushes", "Snipe & Waterfowl (Outside Protected Reserves)"];
    ecologicalSummary = "Mid-winter migratory bird peak; strict ban inside Ramsar/UNESCO reserves like Ichkeul.";
  } else if (monthIndex === 0) {
    // Jan
    legalStatus = "Permitted (Verify Local Rules)";
    legalWindowNote =
      "Big game closes Jan 31 in North/Center (extended to Mar 21 in South/Center-West). Migratory/Waterbirds open until Mar 28.";
    targetSpecies = ["Wild Boar", "Migratory Waterbirds (Outside Reserves)"];
    ecologicalSummary = "Cool winter foraging across hills and agricultural margins.";
  } else if (monthIndex === 1 || monthIndex === 2) {
    // Feb - Mar
    legalStatus = "Restricted / Partial Closure";
    legalWindowNote =
      "Small game closed. Big game open only in specified South/Center-West governorates until Mar 21; Migratory birds open until Mar 28, 2027.";
    targetSpecies = ["Migratory Birds (until Mar 28)", "Southern Wild Boar (until Mar 21)"];
    ecologicalSummary = "Late-winter migration; DGF may order early drought/ecological closures.";
  } else if (monthIndex === 8) {
    // Sept
    legalStatus = "Restricted / Partial Closure";
    legalWindowNote =
      "Annual DGF hunting decree typically published in late August / early September; tourtledove/ganga late-summer windows vary by annual decree.";
    targetSpecies = ["Pre-Season Permit Renewal & Scouting"];
    ecologicalSummary = "Renew regional hunters' association membership and verify new JORT ministerial order.";
  }

  return {
    monthIndex,
    monthName,
    track: "Terrestrial & Wetland Hunting",
    ecologicalSummary,
    targetSpecies,
    recommendedConditions: "Strict firearm safety, blaze-orange visibility, zero shell littering.",
    legalStatus,
    legalWindowNote,
    verificationStatus: "Verified",
    citationTitle: "MARHP / DGF Ministerial Order of 8 Sept 2026 (2026–2027 Season)",
  };
}

export const CALENDAR_ENTRIES: MonthlyTrackEntry[] = Array.from({ length: 12 }, (_, m) => [
  buildSeaEntry(m),
  buildFreshwaterEntry(m),
  buildSpearfishingEntry(m),
  buildHuntingEntry(m),
]).flat();
