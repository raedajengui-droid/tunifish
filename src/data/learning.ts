export type LearningLevel = "Beginner" | "Intermediate" | "Advanced";

export interface LearningArticle {
  slug: string;
  title: string;
  level: LearningLevel;
  readTime: string;
  category: string;
  summary: string;
  diagramType: "knots" | "casting" | "sea-reading" | "catch-release" | "none";
  sections: {
    heading: string;
    body: string;
    bullets?: string[];
  }[];
  keyTakeaway: string;
}

export const LEARNING_ARTICLES: LearningArticle[] = [
  {
    slug: "essential-fishing-knots",
    title: "Essential Fishing Knots for Saltwater & Freshwater",
    level: "Beginner",
    readTime: "7 min read",
    category: "Rigging & Knots",
    summary:
      "Master the four knots that cover 95% of Tunisian angling: Palomar, Improved Clinch, Uni-to-Uni, and the slim FG knot for braid-to-fluorocarbon.",
    diagramType: "knots",
    sections: [
      {
        heading: "Why Knot Strength Matters in Clear Mediterranean Water",
        body: "A poorly tied knot can cut breaking strain by 40% before you ever hook a fish. Lubricating fluorocarbon and monofilament before cinching prevents friction heat that weakens line.",
        bullets: [
          "Palomar Knot: Best all-round knot for hooks, swivels, and clips on braid or mono (~95% strength).",
          "Improved Clinch Knot: Classic quick knot for monofilament/fluorocarbon hooklengths.",
          "FG Knot: Ultra-slim friction knot joining PE braid to fluorocarbon leaders so it glides cleanly through spinning rod guides.",
        ],
      },
      {
        heading: "Step-by-Step Inspection Habit",
        body: "Always pull-test every new knot steadily with gloved hands or pliers, trim tag ends to 2–3 mm, and re-tie immediately after landing a toothy bluefish or scraping coastal limestone.",
      },
    ],
    keyTakeaway: "Wet every knot before tightening, and use an FG or Uni-to-Uni knot for braid-to-fluorocarbon leaders.",
  },
  {
    slug: "surf-and-lure-casting-techniques",
    title: "Casting Techniques: Overhead, Pendulum & Lure Accuracy",
    level: "Beginner",
    readTime: "8 min read",
    category: "Casting",
    summary:
      "Build effortless casting distance and pinpoint lure accuracy without snapping shock leaders or tangling wind knots.",
    diagramType: "casting",
    sections: [
      {
        heading: "Loading the Blank Smoothly",
        body: "Distance comes from progressive rod compression rather than brute arm speed. Start with a smooth backswing, pause briefly to feel the sinker or lure load the tip, then accelerate crisply through a 45° release angle.",
        bullets: [
          "Surfcasting: Leave a 1.2–1.5 m drop from rod tip to sinker; use a protective finger stall with heavy 120+ g leads.",
          "Spinning: Feather the spool rim lightly with your index finger just before the lure touches down to straighten the line and prevent wind knots.",
        ],
      },
      {
        heading: "Safety Check Before Every Cast",
        body: "On public beaches in Hammamet, Sousse, or Djerba, always look 360° behind you for walkers, swimmers, or low overhead cables before loading a surf rod.",
      },
    ],
    keyTakeaway: "Smooth acceleration and a clean 45° release beat raw muscle every time.",
  },
  {
    slug: "bait-preparation-and-presentation",
    title: "Natural Bait Preparation & Elastic Binding",
    level: "Beginner",
    readTime: "6 min read",
    category: "Bait Craft",
    summary:
      "How to thread marine worms, salt sardine fillets, and bind razor clams with bait elastic so they survive 100-meter surf casts.",
    diagramType: "none",
    sections: [
      {
        heading: "Using a Baiting Needle for Worms",
        body: "Hollow brass or stainless baiting needles let you slide fragile bibi and ragworms cleanly up the hook shank and onto the fluorocarbon snood, presenting a straight, natural profile.",
      },
      {
        heading: "Bait Elastic & Light Salting",
        body: "Fresh sardines and clams tear off during long casts unless bound neatly with fine transparent bait elastic. Wrap from top to bottom and back up—no knot required, simply snap the elastic.",
        bullets: [
          "Keep marine worms cool (10–14 °C) in damp newspaper inside an insulated box.",
          "Never leave plastic bait trays or elastic spools on the beach.",
        ],
      },
    ],
    keyTakeaway: "Clean aerodynamic bait presentation casts farther and hooks wary gilthead seabream more reliably.",
  },
  {
    slug: "reading-mediterranean-sea-conditions",
    title: "Reading Sea Conditions, Swell, Wind & Troughs",
    level: "Intermediate",
    readTime: "9 min read",
    category: "Seamanship",
    summary:
      "Learn to spot productive beach troughs, foam lines, windward current edges, and Gulf of Gabès tidal flows before making your first cast.",
    diagramType: "sea-reading",
    sections: [
      {
        heading: "Spotting Beach Sandbars & Feeding Troughs",
        body: "Waves break over shallow sandbars and reform smoothly over deeper troughs. Darker blue-green bands parallel to the beach mark deeper channels where gilthead seabream and sea bass patrol.",
      },
      {
        heading: "Northern Swells vs. Southern Tides",
        body: "Northern Tunisia (Tabarka, Bizerte, Cap Bon) is micro-tidal and wind-driven: a receding NW mistral leaves prime aerated foam along rocky points. In contrast, Sfax, Kerkennah, and Djerba experience 1–2 m Gulf of Gabès tides—always fish moving rising or falling water.",
      },
    ],
    keyTakeaway: "Target transitions: foam edges, sand-to-seagrass borders, and moving tidal channels.",
  },
  {
    slug: "choosing-fishing-rods-and-actions",
    title: "Choosing Fishing Rods: Power, Action & Casting Weight",
    level: "Intermediate",
    readTime: "7 min read",
    category: "Equipment Science",
    summary:
      "Decode rod power ratings, fast vs. parabolic actions, and hybrid vs. tubular tips for Tunisian coastal and reservoir species.",
    diagramType: "none",
    sections: [
      {
        heading: "Action vs. Power Explained",
        body: "Power describes how much weight a rod handles (light, medium, heavy), while Action describes where the blank bends (fast = top third; moderate/parabolic = deep into the butt).",
        bullets: [
          "Fast Action: Crisp lure twitching and instant hooksets for spinning and zander jigging.",
          "Hybrid Surf Tip: Spliced solid tip shows gentle seabream taps without bouncing the lead.",
          "Parabolic Jigging Blank: Absorbs violent headshakes from deep-water dentex and amberjack.",
        ],
      },
    ],
    keyTakeaway: "Match your rod's optimal casting weight range—overloading reduces distance and risks snapping blanks.",
  },
  {
    slug: "safe-fish-handling-and-venomous-species",
    title: "Safe Fish Handling & Identifying Venomous Mediterranean Catch",
    level: "Beginner",
    readTime: "5 min read",
    category: "Safety & Care",
    summary:
      "Essential precautions for handling spiny Mediterranean species like greater weever (vive) and scorpionfish (rascasse), plus toothy predators.",
    diagramType: "none",
    sections: [
      {
        heading: "Watch Out for Venomous Spines",
        body: "Bottom fishing over sand and rock regularly yields greater weever (Trachinus draco) and red/black scorpionfish (Scorpaena spp.). Both carry painful venomous dorsal and gill-cover spines.",
        bullets: [
          "Never grip an unfamiliar bottom fish with bare hands—use rubberized fish grippers and long-nose pliers.",
          "First-aid tip: Immerse a weever/scorpionfish sting in tolerably hot water (40–45 °C) for 30–60 minutes to denature heat-labile venom, and seek medical care.",
        ],
      },
    ],
    keyTakeaway: "Identify every fish before touching it; carry pliers and fish grippers on every trip.",
  },
  {
    slug: "catch-and-release-best-practices",
    title: "Ethical Catch & Release for Marine & Freshwater Species",
    level: "Intermediate",
    readTime: "6 min read",
    category: "Conservation",
    summary:
      "Maximize post-release survival for undersized fish, breeding carp, black bass, and accidentally hooked bluefin tuna or grouper.",
    diagramType: "catch-release",
    sections: [
      {
        heading: "Three Golden Rules of Survival",
        body: "High survival depends on minimizing fight time, avoiding internal injury, and keeping fish out of dry air.",
        bullets: [
          "Use inline circle hooks or barbless single hooks whenever possible.",
          "Wet your hands and unhooking mat before touching fish to protect their antibacterial slime coat.",
          "Support large fish horizontally—never hang heavy carp, bass, or sea bass vertically by the jaw.",
          "Keep air exposure under 15–20 seconds and revive fish gently facing into gentle current.",
        ],
      },
    ],
    keyTakeaway: "Wet hands, barbless/circle hooks, horizontal support, and under 20 seconds of air exposure.",
  },
  {
    slug: "coastal-and-boating-safety-tunisia",
    title: "Coastal Rock, Surf & Small-Boat Safety in Tunisia",
    level: "Intermediate",
    readTime: "7 min read",
    category: "Safety",
    summary:
      "Practical risk management for exposed limestone ledges, night surf sessions, and Mediterranean offshore crossings.",
    diagramType: "none",
    sections: [
      {
        heading: "Shore & Rock Checklist",
        body: "Mediterranean swells can build unexpectedly from distant Mistral winds even under clear Tunisian skies.",
        bullets: [
          "Check Open-Meteo wind gusts and wave height before departing.",
          "Wear studded rock boots on wet coastal algae and an inflatable PFD on deep-water ledges.",
          "Share your exact location and expected return time with family before night sessions.",
        ],
      },
      {
        heading: "Small-Boat Preparedness",
        body: "Carry a charged floating VHF radio (Ch. 16), lifejackets for every person onboard, navigation lights, flares, and sufficient reserve fuel.",
      },
    ],
    keyTakeaway: "No fish is worth a rogue wave—always check wind shifts and wear proper traction and flotation.",
  },
  {
    slug: "sustainable-fishing-and-posidonia-stewardship",
    title: "Sustainable Angling & Protecting Posidonia Seagrass",
    level: "Advanced",
    readTime: "8 min read",
    category: "Sustainability",
    summary:
      "Why Posidonia oceanica meadows are the nursery of Tunisia's coastline, and how recreational anglers and hunters protect biodiversity.",
    diagramType: "none",
    sections: [
      {
        heading: "The Lungs of the Mediterranean",
        body: "Posidonia oceanica is an endemic marine flowering plant (not seaweed) that oxygenates coastal waters, prevents beach erosion, and shelters juvenile seabream, red mullet, and octopus.",
      },
      {
        heading: "Practical Stewardship",
        body: "Anchor boats strictly on bare sand patches rather than tearing Posidonia roots, respect AMCP protected areas (Zembra, Galite, Kuriat, Kneiss, Ichkeul), release juveniles voluntarily, and pack out every meter of discarded nylon or spent hunting shells.",
      },
    ],
    keyTakeaway: "Anchor on sand, respect minimum sizes and closed seasons, and leave zero tackle or shell waste behind.",
  },
];
