export const PORTFOLIO_META = Object.freeze({
  title: 'Playable Ads Portfolio',
  heading: 'Playable Ads Portfolio',
  description: 'HTML5 interactive creatives built with PixiJS, Three.js and Unity. MRAID builds listed.',
  contacts: [
    { label: 'Email', href: 'mailto:v4lkyrur@gmail.com', external: false },
    { label: 'Telegram', href: 'https://t.me/V_lkyrur', external: true },
    { label: 'LinkedIn', href: 'https://linkedin.com/in/v4lkyrur', external: true }
  ]
});

export const TAGS = Object.freeze({
  PIXI: 'PixiJS',
  THREE: 'Three.js',
  UNITY: 'Unity',
  SPINE: 'Spine',
  MATTER: 'Matter.js',
  GLSL: 'GLSL',
  APPLOVIN: 'AppLovin',
  META: 'Meta',
  GOOGLE: 'Google Ads',
  NO_AI: 'NO AI'
});

export const ASPECT_PRESETS = Object.freeze([
  { id: 'mobile-9-16', label: 'Mobile 9:16', statusLabel: '9:16 Standard', width: 360, height: 640 },
  { id: 'mobile-16-8', label: 'Mobile 16:8', statusLabel: '16:8 Tall', width: 340, height: 680 },
  { id: 'tablet-3-4', label: 'iPad / Tablet 3:4', statusLabel: '3:4 Tablet', width: 450, height: 600 }
]);

export const BUILDS = [
  {
    id: '11446',
    title: 'HS11446 — Playable Demo',
    size: '4.6 MB',
    description: 'Responsive layout and optimized assets.',
    tags: [TAGS.PIXI, TAGS.SPINE, TAGS.MATTER, TAGS.GLSL, TAGS.NO_AI]
  },
  {
    id: '11912',
    title: 'HS11912 — Playable Demo',
    size: '4.8 MB',
    description: 'Responsive layout and optimized assets.',
    tags: [TAGS.PIXI, TAGS.SPINE, TAGS.MATTER, TAGS.GLSL, TAGS.NO_AI]
  },
  {
    id: '10319',
    title: 'HS10319 — Playable Demo',
    size: '1.3 MB',
    description: 'Responsive layout and optimized assets.',
    tags: [TAGS.PIXI, TAGS.NO_AI]
  },
  {
    id: '10328',
    title: 'HS10328 — Playable Demo',
    size: '4.9 MB',
    description: 'Kitchen scene with Pull the Pin puzzles.',
    tags: [TAGS.PIXI, TAGS.SPINE]
  },
  {
    id: '10680',
    title: 'AM10680 — Playable Demo',
    size: '2.3 MB',
    description: 'Sand puzzle built around a fish character.',
    tags: [TAGS.PIXI, TAGS.SPINE]
  },
  {
    id: '11287',
    title: 'HS11287 — Playable Demo',
    size: '5.0 MB',
    description: 'Home rescue playable with fire and ice hazards.',
    tags: [TAGS.PIXI, TAGS.SPINE]
  },
  {
    id: '11485',
    title: 'HS11485 — Playable Demo',
    size: '1.3 MB',
    description: 'Tasty Travels gameplay adapted for Homescapes.',
    tags: [TAGS.PIXI]
  },
  {
    id: '11596',
    title: 'HS11596 — Playable Demo',
    size: '4.9 MB',
    description: 'Gossip Harbor adaptation set in a dark location.',
    tags: [TAGS.PIXI, TAGS.SPINE]
  },
  {
    id: '11732',
    title: 'HS11732 — Playable Demo',
    size: '5.0 MB',
    description: 'A pool scene built around an existing puzzle layout.',
    tags: [TAGS.PIXI, TAGS.SPINE]
  },
  {
    id: '12154',
    title: 'GS12154 — Playable Demo',
    size: '4.8 MB',
    description: 'Move through the house and clear snow.',
    tags: [TAGS.PIXI, TAGS.SPINE]
  },
  {
    id: '12196',
    title: 'GS12196 — Playable Demo',
    size: '4.1 MB',
    description: 'Expedition gameplay inspired by Royal Kingdom.',
    tags: [TAGS.PIXI, TAGS.SPINE]
  },
  {
    id: '12204',
    title: 'GS12204 — Playable Demo',
    size: '4.6 MB',
    description: 'A playable that opens with a bottle puzzle.',
    tags: [TAGS.PIXI, TAGS.SPINE]
  },
  {
    id: '12212',
    title: 'GS12212 — Playable Demo',
    size: '2.9 MB',
    description: 'Royal Kingdom-inspired match-3 gameplay.',
    tags: [TAGS.PIXI, TAGS.SPINE]
  },
  {
    id: '12366',
    title: 'HS12366 — Playable Demo',
    size: '3.6 MB',
    description: 'A playable set in a moving motorhome.',
    tags: []
  },
  {
    id: '12422',
    title: 'HS12422 — Playable Demo',
    size: '3.7 MB',
    description: 'A garden scene centered on overgrown grass.',
    tags: []
  },
  {
    id: '12534',
    title: 'HS12534 — Playable Demo',
    size: '5.0 MB',
    description: 'JavaScript port of a Unity playable.',
    tags: [TAGS.PIXI, TAGS.SPINE]
  },
  {
    id: '12632',
    title: 'HS12632 — Playable Demo',
    size: '4.0 MB',
    description: 'JavaScript port of the overgrown garden playable.',
    tags: [TAGS.PIXI, TAGS.SPINE]
  },
  {
    id: '12666',
    title: 'HS12666 — Playable Demo',
    size: '3.8 MB',
    description: 'Manage a cafe in this interactive adaptation.',
    tags: [TAGS.THREE, TAGS.SPINE]
  },
  {
    id: '12736',
    title: 'HS12736 — Playable Demo',
    size: '4.3 MB',
    description: 'Tasty Travels gameplay in a sushi bar setting.',
    tags: [TAGS.PIXI, TAGS.SPINE]
  },
  {
    id: '12852',
    title: 'TS12852 — Playable Demo',
    size: '3.6 MB',
    description: 'Bridge puzzle with a low arch that limits the stack.',
    tags: [TAGS.THREE, TAGS.SPINE]
  }
];
