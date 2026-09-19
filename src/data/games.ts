import type { Game } from "@/components/GameCard";
import forzaHorizon5 from "@/assets/forza-horizon-5.png";
import baseball from "@/assets/baseball.webp";
import euroTruck from "@/assets/euro-truck.jpg";
import gtaV from "@/assets/gta-v.png";
import puzzle from "@/assets/puzzle.png";
import assettoCorsa from "@/assets/assetto-corsa.jpeg";
import streetRacing from "@/assets/carx-street.jpeg";
import runningGame from "@/assets/running-game.png";
import rematch from "@/assets/rematch.jpeg";
import watchDogs2 from "@/assets/watch-dogs-2.jpeg";
import needForSpeed from "@/assets/need-for-speed.jpg";
import fortnite from "@/assets/fortnite.jpg";
import gta4 from "@/assets/gta-4.jpg";
import frLegends from "@/assets/fr-legends.jpeg";
import brutalDoom from "@/assets/brutal-doom.jpg";
import hollowKnight from "@/assets/hollow-knight.jpg";
import brawlhalla from "@/assets/brawlhalla.jpg";
import geometryDash from "@/assets/geometry-dash.webp";
import spintires from "@/assets/spintires.jpg";

export const games: Game[] = [
  {
    id: "1",
    title: "Forza Horizon 5",
    image: forzaHorizon5,
    badge: "Mobile",
    rating: 4.9,
    downloads: "73k",
    description:
      "◆ Open World Mexico: Explore vibrant landscapes and dynamic weather<br />◆ 500+ Vehicles: From classic cars to modern supercars<br />◆ 4K Graphics: Stunning visuals optimized for mobile devices<br />◆ Multiplayer: Race with friends in online multiplayer mode",
    platforms: ["Xbox", "PC"],
  },
  {
    id: "2",
    title: "Baseball9",
    image: baseball,
    badge: "MOD",
    rating: 4.8,
    downloads: "42k",
    description:
      "◆ Unlimited Diamonds<br />◆ Unlimited Money<br />◆ Unlimited Energy",
    platforms: ["Android", "iOS"],
  },
  {
    id: "3",
    title: "Euro Truck Simulator 2",
    image: euroTruck,
    badge: "PRO",
    rating: 4.7,
    downloads: "68k",
    description:
      "◆ Realistic Truck Physics: Authentic truck handling and driving experience<br />◆ European Map: Explore detailed cities and highways across Europe<br />◆ Truck Customization: Upgrade and personalize your truck.",
    platforms: ["PC"],
  },
  {
    id: "4",
    title: "GTA V",
    image: gtaV,
    badge: "Mobile",
    rating: 4.9,
    downloads: "81k",
    description:
      "Experience Los Santos on the go!<br />◆ Full open-world gameplay<br />◆ HD graphics & touch controls<br />◆ MOD: Unlimited cash & weapons",
    platforms: ["PC", "Console"],
  },
  {
    id: "5",
    title: "BeamNG.drive",
    image: puzzle,
    badge: "Mobile",
    rating: 4.5,
    downloads: "29k",
    description:
      "◆ Advanced Physics: Realistic soft-body physics engine for authentic crashes<br />◆ Vehicle Variety: 20+ detailed vehicles with realistic handling<br />◆ Damage System: Real-time deformation and part damage<br />◆ Custom Scenarios: Create and share your own driving challenge",
    platforms: ["Android", "iOS"],
  },
  {
    id: "6",
    title: "Assetto Corsa",
    image: assettoCorsa,
    badge: "Mobile",
    rating: 4.8,
    downloads: "54k",
    description:
      "◆ Advanced Physics: Realistic physics engine for authentic driving experience<br />◆ Dynamic Weather: Real-time weather conditions that affect driving<br />◆ Multiplayer Mode: Race against players worldwide in real-time<br />◆ Customization: Tune your vehicles for optimal performance",
    platforms: ["PC"],
  },
  {
    id: "7",
    title: "CarX Street",
    image: streetRacing,
    badge: "Mobile",
    rating: 4.6,
    downloads: "76k",
    description:
      "◆ Open World: Explore a massive city with different districts<br />◆ Advanced Physics: Realistic physics engine for authentic driving experience<br />◆ Car Customization: Extensive tuning and visual customization options<br />◆ Multiplayer Mode: Race against players worldwide in real-time",
    platforms: ["Android", "iOS"],
  },
  {
    id: "8",
    title: "Speed Stars",
    image: runningGame,
    badge: "MOD",
    rating: 4.7,
    downloads: "38k",
    description:
      "◆ Enjoy unlimited builds<br />◆ Top Speed<br />◆ and premium features unlocked",
    platforms: ["Android", "iOS"],
  },
  {
    id: "9",
    title: "Rematch",
    image: rematch,
    badge: "Mobile",
    rating: 4.8,
    downloads: "62k",
    description:
      "◆ Latest version for Android to experience wild 5v5 action. Jump into a rule-free football game and score big in 2025!",
    platforms: ["Android", "iOS"],
  },
  {
    id: "10",
    title: "Watch Dogs 2",
    image: watchDogs2,
    badge: "Mobile",
    rating: 4.7,
    downloads: "47k",
    description:
      "◆ Open World: Explore a massive recreation of San Francisco<br />◆ Hacking Gameplay: Control the city's infrastructure with your smartphone<br />◆ Character Customization: Personalize your hacker with unique outfits<br />◆ Multiplayer Mode: Team up with friends for co-op missions",
    platforms: ["Android", "iOS"],
  },
  {
    id: "11",
    title: "Need For Speed",
    image: needForSpeed,
    badge: "Mobile",
    rating: 4.8,
    downloads: "85k",
    description:
      "◆ Fairhaven City serves as the ultimate playground for racers, filled with shortcuts, ramps, and hidden Jack Spots",
    platforms: ["Android", "iOS"],
  },
  {
    id: "12",
    title: "Fortnite",
    image: fortnite,
    badge: "Mobile",
    rating: 4.7,
    downloads: "19k",
    description:
      "◆ Fortnite mobile requirements include a 64-bit ARM64 processor and Android 10 or higher operating system with at least 4GB of RAM.",
    platforms: ["Android", "iOS"],
  },
  {
    id: "13",
    title: "GTA 4",
    image: gta4,
    badge: "Mobile",
    rating: 4.6,
    downloads: "56k",
    description:
      "◆ Engaging storyline and immersive characters<br />◆ Impressively sized open-world exploration<br />◆ Intuitive control adaptation for mobile<br />◆ Rich multiplayer functionality enhances replayability",
    platforms: ["Android", "iOS"],
  },
  {
    id: "14",
    title: "FR LEGENDS",
    image: frLegends,
    badge: "MOD",
    rating: 4.9,
    downloads: "92k",
    description:
      "◆ Unlimited money and resources<br />◆ All cars unlocked<br />◆ Ad-free gameplay<br />◆ Customization freedom<br />◆ Offline Mode<br />◆ Enhanced graphics",
    platforms: ["Android", "iOS"],
  },
  {
    id: "15",
    title: "Project Brutality",
    image: brutalDoom,
    badge: "Mobile",
    rating: 4.9,
    downloads: "78k",
    description:
      "◆ The definitive gameplay enhancement mod for android and iOS<br />◆ Adds realistic gore, dismemberments, headshots.<br />◆ makes enemies smarter and harder. ◆ makes gun louder and beefier<br />and adds epic new boss battles.",
    platforms: ["Android", "iOS"],
  },
  {
    id: "16",
    title: "Hollow Knight",
    image: hollowKnight,
    badge: "Mobile",
    rating: 4.9,
    downloads: "88k",
    description:
      "◆ Easy to install and access on Android and iOS devices.<br />◆High-quality graphics with detailed animations.<br />◆ Intuitive controls for a smooth gaming experience.<br />◆ Varied levels challenge players of all skill levels, from beginners to experts.",
    platforms: ["Android", "iOS"],
  },
  {
    id: "17",
    title: "Brawlhalla Mobile",
    image: brawlhalla,
    badge: "MOD",
    rating: 4.8,
    downloads: "71k",
    description:
      "◆ All Legends unlocked : Choose from a growing roster of unique warriors, each with different weapons and abilities.<br />◆ Unlimited money and coins.<br />◆ Ranked 1v1s for the grinders, 2v2 for duo dynasties, free-for-alls for chaotic fun",
    platforms: ["Android", "iOS"],
  },
  {
    id: "18",
    title: "Geometry Dash",
    image: geometryDash,
    badge: "MOD",
    rating: 4.8,
    downloads: "64k",
    description:
      "◆ Fast Rhythm Action<br />◆ Challenging Levels<br />◆ Smooth Gameplay<br />◆ All Resources Unlocked<br />◆ All Icons & Levels Unlocked",
    platforms: ["Android", "iOS"],
  },
  {
    id: "19",
    title: "Spintires Mobile",
    image: spintires,
    badge: "Mobile",
    rating: 4.7,
    downloads: "58k",
    description:
      "◆ Realistic Off-Road Simulation<br />◆ Ultra-Realistic Mud & Terrain Physics<br />◆ Challenging Cargo Delivery<br />◆ Vehicle & Community Mods<br />◆ Solo & 4-Player Co-op",
    platforms: ["Android", "iOS"],
  },
];
