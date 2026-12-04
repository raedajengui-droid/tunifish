export interface MoonPhaseInfo {
  ageDays: number;
  illumination: number;
  phaseName:
    | "New Moon"
    | "Waxing Crescent"
    | "First Quarter"
    | "Waxing Gibbous"
    | "Full Moon"
    | "Waning Gibbous"
    | "Last Quarter"
    | "Waning Crescent";
  fishingNote: string;
}

const SYNODIC_MONTH = 29.53058867;
// Reference New Moon: 2000-01-06 18:14:00 UTC
const REFERENCE_NEW_MOON_MS = Date.UTC(2000, 0, 6, 18, 14, 0);

export function getMoonPhase(date: Date = new Date()): MoonPhaseInfo {
  const diffDays = (date.getTime() - REFERENCE_NEW_MOON_MS) / 86_400_000;
  const ageDays = ((diffDays % SYNODIC_MONTH) + SYNODIC_MONTH) % SYNODIC_MONTH;
  const phaseRatio = ageDays / SYNODIC_MONTH;
  const illumination = Math.round(((1 - Math.cos(2 * Math.PI * phaseRatio)) / 2) * 100);

  let phaseName: MoonPhaseInfo["phaseName"] = "New Moon";
  let fishingNote = "Dark nights; strong spring tidal pull around new moon.";

  if (ageDays < 1.84566) {
    phaseName = "New Moon";
    fishingNote = "Stronger Mediterranean micro-tidal currents; prime night bass & squid contrast.";
  } else if (ageDays < 5.53699) {
    phaseName = "Waxing Crescent";
    fishingNote = "Increasing evening twilight feeding along shallow sandbars and rocky points.";
  } else if (ageDays < 9.22831) {
    phaseName = "First Quarter";
    fishingNote = "Moderate neap currents; steady daytime bottom and coastal reef activity.";
  } else if (ageDays < 12.91963) {
    phaseName = "Waxing Gibbous";
    fishingNote = "Building nocturnal brightness; active dusk predator patrols near headlands.";
  } else if (ageDays < 16.61096) {
    phaseName = "Full Moon";
    fishingNote = "Peak nocturnal illumination and spring currents; strong offshore & night surf windows.";
  } else if (ageDays < 20.30228) {
    phaseName = "Waning Gibbous";
    fishingNote = "Dawn feeding often peaks as bright moonlight fades into early morning.";
  } else if (ageDays < 23.99361) {
    phaseName = "Last Quarter";
    fishingNote = "Calmer neap drift; favorable for deep-drop bottom fishing and light-tackle spinning.";
  } else if (ageDays < 27.68493) {
    phaseName = "Waning Crescent";
    fishingNote = "Darkening nights; strong early-morning coastal bite before sunrise.";
  }

  return {
    ageDays: Number(ageDays.toFixed(1)),
    illumination,
    phaseName,
    fishingNote,
  };
}
