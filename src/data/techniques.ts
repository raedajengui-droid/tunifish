export interface SeaTechnique {
  slug: string;
  name: string;
  subtitle: string;
  difficulty: "Beginner" | "Intermediate" | "Advanced";
  image: string;
  howItWorks: string;
  recommendedEquipment: string;
  rodAndReel: string;
  linesAndHooks: string;
  baitsAndLures: string;
  weatherAndSea: string;
  bestTimes: string;
  beginnerTips: string[];
  proTips: string[];
  safetyPrecautions: string[];
}

export interface FreshwaterDiscipline {
  slug: string;
  name: string;
  subtitle: string;
  difficulty: "Beginner" | "Intermediate" | "Advanced";
  image: string;
  overview: string;
  techniques: string[];
  recommendedEquipment: string;
  baitAndLures: string;
  tunisianLocations: string[];
  bestSeasons: string;
  responsiblePractices: string[];
}

export const SEA_TECHNIQUES: SeaTechnique[] = [
  {
    slug: "shore-fishing",
    name: "Shore Fishing",
    subtitle: "Accessible coastal angling from beaches, jetties, and harbor walls.",
    difficulty: "Beginner",
    image: "/images/hero-mediterranean.jpg",
    howItWorks:
      "Shore fishing covers light-to-medium float, ledger, and paternoster rigs cast from accessible coastlines, stone breakwaters, and sandy coves. It targets resident coastal feeders like seabream, mullet, and saddled seabream without requiring heavy surfcasting gear or boats.",
    recommendedEquipment:
      "Telescopic or 2-piece carbon rod, sand spike or tripod rod rest, compact tackle box, disgorger, headlamp, and breathable landing net.",
    rodAndReel: "3.0–4.0 m light-medium rod (20–60 g casting weight) paired with a 3000–4000 spinning reel.",
    linesAndHooks: "0.25–0.30 mm monofilament mainline, 0.18–0.22 mm fluorocarbon hooklength, size #6 to #10 Aberdeen or chinu hooks.",
    baitsAndLures: "Marine worms (bibi, ragworm), shrimp, bread paste (for mullet), small squid strips, and hermit crab.",
    weatherAndSea: "Calm to light swell (0.2–0.8 m waves) and light onshore breeze (5–15 knots).",
    bestTimes: "First 2 hours after sunrise and the final 2 hours before sunset.",
    beginnerTips: [
      "Use lighter fluorocarbon leaders in Tunisia's crystal-clear daytime water.",
      "Look for transitions where sand meets Posidonia seagrass or submerged rocks.",
    ],
    proTips: [
      "Pre-bait lightly with crushed sardines or bread mash when targeting mullet and bogue.",
      "Switch to sliding running-sinker rigs when fish bite shyly in calm water.",
    ],
    safetyPrecautions: [
      "Never turn your back on breaking harbor swell along wet concrete breakwaters.",
      "Keep clear of active harbor ferry channels and moored commercial vessels.",
    ],
  },
  {
    slug: "rock-fishing",
    name: "Rock Fishing",
    subtitle: "Technical angling from northern limestone ledges and rocky headlands.",
    difficulty: "Intermediate",
    image: "/images/spearfishing-reef.jpg",
    howItWorks:
      "Practiced extensively around Tabarka, Bizerte, and Cap Bon, rock fishing places baits or lures directly into crevices, drop-offs, and whitewater foam lines where dentex, white seabream, and sea bass ambush prey.",
    recommendedEquipment:
      "Non-slip studded wading/rock boots, abrasion-resistant rod bag, long-handled landing net, polarized sunglasses, and compact dry pack.",
    rodAndReel: "2.4–3.0 m fast-action spinning/rock rod (15–50 g) or 4.5 m bolognese float rod with a 4000 sealed reel.",
    linesAndHooks: "PE 1.2–1.5 braid with a long 0.28–0.35 mm fluorocarbon shock leader; strong forged #2 to #6 hooks.",
    baitsAndLures: "Whole small sardine, crab, sea urchin, live shrimp, soft-plastic shads, and surface stickbaits.",
    weatherAndSea: "Moderate swell (0.5–1.2 m) creating aerated whitewater foam without dangerous wave surges.",
    bestTimes: "Dawn, dusk, and overcast mornings with onshore swell.",
    beginnerTips: [
      "Observe wave sets for 10 minutes before stepping onto low wet ledges.",
      "Always keep your drag set firmly enough to stop fish diving into sharp rock caves.",
    ],
    proTips: [
      "Fish unweighted or lightly weighted baits right in the aerated whitewater wash.",
      "Carry spare pre-tied fluorocarbon leaders—abrasion against limestone is constant.",
    ],
    safetyPrecautions: [
      "Mandatory non-slip footwear; wet limestone and algae are treacherous.",
      "Wear an inflatable PFD when fishing exposed deep-water ledges; never fish rogue-swell cliffs alone.",
    ],
  },
  {
    slug: "boat-fishing",
    name: "Boat Fishing",
    subtitle: "Nearshore drifting, anchoring, and coastal trolling from pleasure craft.",
    difficulty: "Intermediate",
    image: "/images/sea-fishing-boat.jpg",
    howItWorks:
      "Fishing from small open hulls or cabin cruisers allows access to submerged reefs, sand-rock edges, and pelagic schools 1–8 nautical miles offshore off Cap Bon, Hammamet, Mahdia, and Djerba.",
    recommendedEquipment:
      "VHF marine radio, GPS/fishfinder sonar, anchor with chain, drift sock (sea anchor), gimbal belt, and insulated cooler.",
    rodAndReel: "2.1–2.4 m boat rod (80–150 g) with a 5000–6000 saltwater spinning or conventional reel.",
    linesAndHooks: "PE 2.0–3.0 braid, 0.35–0.45 mm fluorocarbon leader, size #1 to #3/0 circle or beak hooks.",
    baitsAndLures: "Fresh cuttlefish strips, whole sardines, live mackerel/bogue, diving minnows, and feathers.",
    weatherAndSea: "Calm to moderate seas (wave height under 1.0 m, wind under 15 knots).",
    bestTimes: "Early morning slack-to-moving current and late afternoon.",
    beginnerTips: [
      "Drift across reef edges using a sonar rather than anchoring blindly over flat sand.",
      "Use circle hooks to reduce deep-hooking when releasing undersized fish.",
    ],
    proTips: [
      "Deploy a sea anchor in brisk breezes to keep vertical presentations straight under the boat.",
      "Match lead weight strictly to drift speed—just heavy enough to hold bottom contact.",
    ],
    safetyPrecautions: [
      "Verify Maritime Guard paperwork, lifejackets for every passenger, flares, and forecast before leaving port.",
      "Never anchor inside shipping lanes or protected APAL marine park core zones.",
    ],
  },
  {
    slug: "deep-sea-fishing",
    name: "Deep-Sea Fishing",
    subtitle: "Offshore trolling and deep-drop angling along Tunisia's continental shelf.",
    difficulty: "Advanced",
    image: "/images/sea-fishing-boat.jpg",
    howItWorks:
      "Targets large offshore predators—amberjack, little tunny, swordfish, and catch-and-release bluefin tuna—along deep canyons, seamounts, and current rips off Cap Bon, Bizerte, and Mahdia.",
    recommendedEquipment:
      "Offshore-certified vessel, fighting harness, outriggers, chartplotter, EPIRB/VHF, and de-hooking tools for live release.",
    rodAndReel: "30–50 lb stand-up trolling/jigging rod with heavy-duty lever-drag conventional or 10000+ spinning reel.",
    linesAndHooks: "PE 5.0–8.0 braid, 0.80–1.20 mm fluorocarbon wind-on leader, heavy-gauge 5/0–8/0 inline circle hooks.",
    baitsAndLures: "Skirted trolling lures, deep-diving plugs, rigged garfish/ballyhoo, and heavy 200–350 g metal jigs.",
    weatherAndSea: "Stable high-pressure offshore window (under 1.2 m swell, winds < 15 knots).",
    bestTimes: "May to November; early morning surface feeds and offshore current edges.",
    beginnerTips: [
      "Fish with a licensed local skipper experienced in Strait of Sicily currents.",
      "Keep decks clear of loose tackle before hookups.",
    ],
    proTips: [
      "Watch seabird diving activity and sea-surface temperature breaks on satellite charts.",
      "Use barbless or crushed-barb circle hooks when practicing mandatory bluefin tuna release.",
    ],
    safetyPrecautions: [
      "Bluefin tuna retention without an official ICCAT/DGPA quota is strictly illegal—prepare rapid in-water release.",
      "Monitor sudden Mediterranean mistral wind spikes; always file a float plan.",
    ],
  },
  {
    slug: "surfcasting",
    name: "Surfcasting",
    subtitle: "Long-distance beach casting into breaking troughs and outer sandbars.",
    difficulty: "Beginner",
    image: "/images/coastal-djerba-kerkennah.jpg",
    howItWorks:
      "Anglers cast weighted bottom rigs 80–140 m beyond the surf break to reach feeding troughs where gilthead seabream, sea bass, and sole patrol for dislodged invertebrates.",
    recommendedEquipment:
      "Tall tripod rod stand, finger stall/casting glove, headlamp with red-light mode, bait elastic, and rig wallet.",
    rodAndReel: "4.2–4.5 m 3-piece surfcasting rod (100–250 g) with an 8000–14000 long-cast shallow-spool reel.",
    linesAndHooks: "0.18–0.22 mm mainline + tapered shock leader (0.20–0.57 mm); #2 to #6 long-shank or beak hooks.",
    baitsAndLures: "Bibi worm, American bloodworm, razor clam, peeled shrimp, and whole small crab secured with bait elastic.",
    weatherAndSea: "Moderate onshore surf (0.5–1.3 m waves) that stirs up bottom food without heavy weed.",
    bestTimes: "Dusk through midnight, and the first 2 hours of dawn.",
    beginnerTips: [
      "Read the beach at low light—cast into darker, deeper troughs between breaking sandbars.",
      "Always use a shock leader so heavy 120 g leads don't snap thin mainlines on the cast.",
    ],
    proTips: [
      "Use a 'urfe' or pulley rig with a 1.5 m fluorocarbon snood for wary gilthead seabream.",
      "Bind soft clam baits neatly with fine elastic thread to survive long-distance casts.",
    ],
    safetyPrecautions: [
      "Check behind you before every overhead or pendulum cast on public beaches.",
      "Avoid wading deeply at night in unfamiliar surf rip currents.",
    ],
  },
  {
    slug: "spinning",
    name: "Spinning",
    subtitle: "Active artificial lure fishing for coastal predators.",
    difficulty: "Intermediate",
    image: "/images/hero-mediterranean.jpg",
    howItWorks:
      "Casting and retrieving hard minnows, topwater poppers, walk-the-dog stickbaits, or soft plastics to trigger reaction strikes from sea bass, bluefish, barracuda, and leerfish.",
    recommendedEquipment:
      "Wading jacket, split-ring pliers, compact waist lure box, Boga-style fish grip or rubberized net, polarized glasses.",
    rodAndReel: "2.4–2.9 m medium-fast spinning rod (10–40 g or 15–60 g) with a 3000–4000 high-speed reel.",
    linesAndHooks: "PE 1.0–1.5 8-strand braid with 0.30–0.40 mm fluorocarbon leader; corrosion-resistant treble or single inline hooks.",
    baitsAndLures: "120–175 mm slim jerkbaits, topwater pencils, 10–25 g soft-plastic paddletails, and metal casting jigs.",
    weatherAndSea: "Low-light overcast skies, choppy surface water, and changing light at dawn/dusk.",
    bestTimes: "Pre-dawn to 08:30 and 17:30 into dark.",
    beginnerTips: [
      "Vary retrieval speed with brief pauses—strikes often happen right as the lure stalls.",
      "Rinse lures and reel roller bearing with fresh water immediately after every session.",
    ],
    proTips: [
      "Swap rusty trebles for single inline hooks to reduce weed snags and ease catch-and-release.",
      "Use wire or heavy 0.60 mm fluorocarbon bite tippet when bluefish are active.",
    ],
    safetyPrecautions: [
      "Watch treble hooks carefully when unhooking thrashing bluefish or barracuda—use long-nose pliers.",
      "Wear eye protection during windy dawn casts.",
    ],
  },
  {
    slug: "jigging",
    name: "Jigging (Shore & Vertical)",
    subtitle: "High-energy metallic jig presentations for deep reef and pelagic predators.",
    difficulty: "Advanced",
    image: "/images/sea-fishing-boat.jpg",
    howItWorks:
      "Vertical jigging from boats or shore jigging from deep cliffs (Tabarka, Cap Bon, Mahdia) drops hydrodynamic metal jigs to the seabed and works them upward with rhythmic rod jerks, imitating injured baitfish.",
    recommendedEquipment:
      "Assist hooks, split-ring pliers, fighting pad, Kevlar/leather thumb guard, and sturdy jig roll bag.",
    rodAndReel: "Shore: 2.9–3.0 m (40–100 g) + 5000–6000 reel. Boat slow/speed jigging: 1.8–2.0 m PE 2–4 rod + high-drag reel.",
    linesAndHooks: "PE 1.5–4.0 multi-color metered braid; 0.40–0.70 mm fluorocarbon; twin assist hooks.",
    baitsAndLures: "30–80 g shore casting jigs; 100–250 g vertical speed jigs and slow-pitch flutter jigs.",
    weatherAndSea: "Moderate drift speed (< 1.5 knots) for vertical control; clean water clarity.",
    bestTimes: "Morning current shifts and late afternoon over steep drop-offs.",
    beginnerTips: [
      "Learn the FG knot to connect braid to fluorocarbon smoothly through rod guides.",
      "Keep slack out of the line on the drop—many amberjack and dentex hit while the jig flutters down.",
    ],
    proTips: [
      "Match jig weight to depth (roughly 1.5–2 g per meter of depth in light current).",
      "Switch to slow-pitch flutter jigs over pressured reefs around Cap Bon.",
    ],
    safetyPrecautions: [
      "Heavy jigs snapping off on backcasts are dangerous—inspect leader knots every 20 casts.",
      "Mind sharp assist hooks when landing pelagic fish on a moving boat.",
    ],
  },
  {
    slug: "bottom-fishing",
    name: "Bottom Fishing",
    subtitle: "Classic baited ledgering over reefs, wrecks, and Posidonia edges.",
    difficulty: "Beginner",
    image: "/images/gear-tackle-flatlay.jpg",
    howItWorks:
      "Weighted 2- or 3-hook paternoster rigs present natural baits directly on or just above the seabed, targeting red mullet, pandora, white seabream, and scorpionfish.",
    recommendedEquipment:
      "Sensitive quiver-tip or solid-tip rod, assortment of pear/pyramid sinkers (40–120 g), bait cutting board, towel.",
    rodAndReel: "2.1–2.7 m medium boat or pier rod with a 4000–5000 spinning reel.",
    linesAndHooks: "PE 1.5 braid (for zero-stretch bite detection) with 0.25–0.30 mm fluorocarbon rig; #4 to #8 hooks.",
    baitsAndLures: "Cuttlefish strips, peeled shrimp, marine worms, sardine fillets, and cockles.",
    weatherAndSea: "Calm to light chop (< 0.8 m swell) for clean vertical bite detection.",
    bestTimes: "Mid-morning through afternoon on calm days, or gentle dawn drifts.",
    beginnerTips: [
      "Use braided mainline on boats—it transmits subtle red mullet and pandora taps far better than nylon.",
      "Keep hooks small enough for reef species' mouths.",
    ],
    proTips: [
      "Add small luminous beads above hooks when fishing deeper than 40 meters.",
      "Release juvenile groupers and undersized bream quickly using wet hands.",
    ],
    safetyPrecautions: [
      "Watch out for venomous dorsal spines on scorpionfish (rascasse) and greater weever (vive)—never grab blindly!",
      "Keep a pair of fish-grippers and forceps handy before handling unknown bottom catches.",
    ],
  },
  {
    slug: "night-fishing",
    name: "Night Fishing",
    subtitle: "Stealthy after-dark shore and surf angling for cautious coastal predators.",
    difficulty: "Intermediate",
    image: "/images/hero-mediterranean.jpg",
    howItWorks:
      "After sunset, coastal water cools and boat traffic subsides, bringing large sea bass, gilthead seabream, meagre, and squid within easy casting range of beaches and harbor mouths.",
    recommendedEquipment:
      "Rechargeable headlamp (with red LED mode), glow sticks/chemical tip lights, reflective tape on rod rests, spare batteries.",
    rodAndReel: "3.9–4.5 m surf rod or 2.7 m spinning rod with 4000–10000 reel.",
    linesAndHooks: "0.22–0.30 mm mainline, 0.28–0.35 mm fluorocarbon leader, #1 to #4 strong hooks.",
    baitsAndLures: "Whole sardine, squid strips, live marine worms, pearl-white shallow minnows, and eging squid jigs.",
    weatherAndSea: "Warm calm summer/autumn nights or mild winter evenings around new/full moons.",
    bestTimes: "20:00 to 02:00, especially around rising tidal pushes.",
    beginnerTips: [
      "Arrive 30 minutes before sunset to scout footing, snags, and safe exit routes in daylight.",
      "Use red light mode when rebaiting to avoid spooking shallow sea bass.",
    ],
    proTips: [
      "Target illuminated harbor walls and bridge shadows where baitfish gather.",
      "Pair a static surf rod with an active eging rod for cuttlefish/squid in winter.",
    ],
    safetyPrecautions: [
      "Always fish with a partner at night on rocky coastlines.",
      "Note: Underwater lights/torches for night spearfishing are strictly illegal in Tunisia.",
    ],
  },
];

export const FRESHWATER_DISCIPLINES: FreshwaterDiscipline[] = [
  {
    slug: "freshwater-fishing",
    name: "Freshwater Fishing Overview",
    subtitle: "Inland angling fundamentals across Tunisia's northern & central basins.",
    difficulty: "Beginner",
    image: "/images/freshwater-reservoir.jpg",
    overview:
      "Tunisia's freshwater fisheries center on northern rivers (Oued Medjerda) and state-managed reservoirs stocked with carp, zander, black bass, and native Maghreb barbel. Under the Order of 20 September 1994, anglers must always verify local CRDA authorization.",
    techniques: ["Float fishing", "Ledgering / feeder fishing", "Light lure casting"],
    recommendedEquipment: "3.0–3.9 m medium float or feeder rod, 3000–4000 reel, unhooking mat, barbless hooks.",
    baitAndLures: "Sweetcorn, bread paste, earthworms, boilies, and small soft plastics.",
    tunisianLocations: ["Sidi Salem Reservoir", "Bir M'cherga Reservoir", "Oued Medjerda"],
    bestSeasons: "Spring (March–June) and Autumn (September–November).",
    responsiblePractices: [
      "Verify regional CRDA (APA) permit requirements before casting in any reservoir.",
      "Never introduce non-native baitfish or aquatic plants between water bodies.",
    ],
  },
  {
    slug: "river-fishing",
    name: "River Fishing",
    subtitle: "Reading currents, pools, and undercut banks along Oued Medjerda.",
    difficulty: "Intermediate",
    image: "/images/freshwater-reservoir.jpg",
    overview:
      "River angling in Tunisia focuses on deeper bends, weir tailwaters, and shaded bank eddies along the Medjerda and its tributaries, where native Maghreb barbel and carp shelter from mid-day sun.",
    techniques: ["Trotting stick floats", "Light running-ledgering", "Stalking surface baits"],
    recommendedEquipment: "3.6–3.9 m match/float rod, polarized sunglasses, compact bank stick, wading boots.",
    baitAndLures: "Cheese paste, sweetcorn, natural worms, small 5–7 cm crankbaits.",
    tunisianLocations: ["Oued Medjerda (Jendouba & Béja)"],
    bestSeasons: "April – June (post-rain clarity) and September – October.",
    responsiblePractices: [
      "Handle native Maghreb barbel gently with wet hands and release promptly.",
      "Avoid trampling fragile riverbank vegetation.",
    ],
  },
  {
    slug: "lake-fishing",
    name: "Lake Fishing",
    subtitle: "Stillwater float, feeder, and shoreline lure tactics.",
    difficulty: "Beginner",
    image: "/images/freshwater-reservoir.jpg",
    overview:
      "Stillwater fishing in Tunisia's natural and hill lakes requires subtle bait presentation, wind-drift awareness, and quiet bank craft—while strictly avoiding protected Ramsar lakes like Ichkeul.",
    techniques: ["Waggler float fishing", "Method feeder", "Shoreline spinning"],
    recommendedEquipment: "3.6 m waggler or feeder rod, 3000 reel, 0.18–0.22 mm monofilament, landing net.",
    baitAndLures: "Groundbait, sweetcorn, maggots/worms, small spinnerbaits.",
    tunisianLocations: ["Sidi El Barrak", "Bir M'cherga"],
    bestSeasons: "March – May and September – November.",
    responsiblePractices: [
      "Strictly obey no-fishing laws at Ichkeul National Park and Ramsar bird sanctuaries.",
      "Pack out all monofilament line and packaging.",
    ],
  },
  {
    slug: "reservoir-fishing",
    name: "Reservoir Fishing",
    subtitle: "Targeting deep dam basins, submerged structures, and seasonal thermoclines.",
    difficulty: "Intermediate",
    image: "/images/freshwater-reservoir.jpg",
    overview:
      "Tunisia's major dams (barrages) feature steep gravel banks, submerged old roadbeds, and fluctuating water levels. Locating windward shores and submerged points is key to consistent bites.",
    techniques: ["Long-range feeder", "Static carp ledgering", "Deep jigging for zander"],
    recommendedEquipment: "3.6 m carp/feeder rods, rod pod, bank alarms, 4000–6000 baitrunner reels.",
    baitAndLures: "Particle mixes, boilies, corn, 8–12 cm soft-plastic shads on 10–18 g jigheads.",
    tunisianLocations: ["Sidi Salem", "Sidi El Barrak", "Nebhana", "Bir M'cherga"],
    bestSeasons: "Spring and Autumn (avoid extreme mid-summer low-oxygen periods).",
    responsiblePractices: [
      "Maintain mandatory distance from dam spillways and hydraulic intake towers.",
      "Check CRDA dam status—some reservoirs are restricted to licensed cooperatives.",
    ],
  },
  {
    slug: "carp-fishing",
    name: "Carp Fishing",
    subtitle: "Modern specimen carp tactics adapted to Tunisian dams.",
    difficulty: "Intermediate",
    image: "/images/freshwater-reservoir.jpg",
    overview:
      "Common and mirror carp thrive in Tunisian reservoirs. Modern hair-rig presentations with corn, chickpeas, or boilies allow selective targeting of larger specimens while minimizing deep-hooking.",
    techniques: ["Hair-rig bolt rigs", "Method feeder", "Pre-baited margin spots"],
    recommendedEquipment: "3.6 m 2.75–3.0 lb carp rods, free-spool reels, padded unhooking mat, wide-gape barbless hooks (#4–#8).",
    baitAndLures: "Maize/sweetcorn, chickpeas, tiger nuts, fishmeal or fruity boilies.",
    tunisianLocations: ["Sidi Salem", "Bir M'cherga", "Nebhana"],
    bestSeasons: "March – June and September – November.",
    responsiblePractices: [
      "Always use a padded, wet unhooking mat for specimen carp.",
      "Practice catch-and-release for large breeding females.",
    ],
  },
  {
    slug: "predator-fishing",
    name: "Predator Fishing (Zander & Black Bass)",
    subtitle: "Artificial lure tactics for freshwater ambush predators.",
    difficulty: "Advanced",
    image: "/images/freshwater-reservoir.jpg",
    overview:
      "Zander (pike-perch) and largemouth black bass patrol rocky points, flooded brush, and deep drop-offs in northern Tunisian dams. Dawn and dusk low-light windows produce peak aggression.",
    techniques: ["Vertical/shore jigging for zander", "Texas-rigged soft plastics", "Topwater frogs & poppers for bass"],
    recommendedEquipment: "2.1–2.4 m fast-action spinning rod (7–28 g), 2500–3000 reel, PE 0.8–1.2 braid, 0.25–0.32 mm fluorocarbon.",
    baitAndLures: "8–12 cm paddle-tail shads, finesse worms, suspending jerkbaits, spinnerbaits.",
    tunisianLocations: ["Sidi El Barrak", "Sidi Salem", "Bir M'cherga"],
    bestSeasons: "Post-spawn Spring (May–June) and Autumn (September–November).",
    responsiblePractices: [
      "Respect spring spawning seasons when zander and bass guard nests.",
      "Release black bass using proper jaw-support (never hold large bass horizontally by the jaw alone).",
    ],
  },
];
