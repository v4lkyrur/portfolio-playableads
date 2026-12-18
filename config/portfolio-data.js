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
  }
];
