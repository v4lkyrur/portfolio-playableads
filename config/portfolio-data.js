export const PORTFOLIO_META = Object.freeze({
  title: 'Playable Ads Portfolio',
  heading: 'Playable Ads Portfolio',
  description: 'HTML5 interactive creatives built with PixiJS, Three.js and Unity. MRAID builds listed. This is just a tiny slice of the hundreds of projects I worked on during my 5 years at Playrix. :)',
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
  NO_AI: 'NO AI',
  AI: 'AI',
  YEAR_2023: '2023',
  YEAR_2024: '2024',
  YEAR_2025: '2025',
  YEAR_2026: '2026'
});

export const ASPECT_PRESETS = Object.freeze([
  { id: 'mobile-9-16', label: '9:16', statusLabel: '9:16 Standard', width: 360, height: 640 },
  { id: 'mobile-16-8', label: '8:16', statusLabel: '16:8 Tall', width: 340, height: 680 },
  { id: 'tablet-3-4', label: '3:4', statusLabel: '3:4 Tablet', width: 450, height: 600 }
]);

export const BUILDS = [
  {
    id: '12196',
    title: '❖ GS12196',
    size: '4.1 MB',
    description: 'An experience that feels and plays exactly like 3D, but made fully in 2D! Steer the ship using a joystick, then play Match3, collect resources and build the turrets to defeat your enemies. Beware the mines on your way forward!',
    tags: [TAGS.PIXI, TAGS.SPINE, TAGS.MATTER, TAGS.GLSL, TAGS.NO_AI, TAGS.YEAR_2026]
  },
  {
    id: '11287',
    title: '❖ HS11287',
    size: '5.0 MB',
    description: 'A version of GS/HS top spending playable with addition of fire and ice hazards. Followed by classic pin puzzles and room upgrades.',
    tags: [TAGS.PIXI, TAGS.SPINE, TAGS.MATTER, TAGS.GLSL, TAGS.NO_AI, TAGS.YEAR_2025]
  },
  {
    id: '11596',
    title: '❖ HS11596',
    size: '4.9 MB',
    description: 'Pin puzzle room upgrade set in a dark location. The lighting is dynamic, fill the room with light and warmth.',
    tags: [TAGS.PIXI, TAGS.SPINE, TAGS.MATTER, TAGS.GLSL, TAGS.NO_AI, TAGS.YEAR_2025]
  },
  {
    id: '11912',
    title: '❖ HS11912',
    size: '4.8 MB',
    description: 'Progress through an isometric hub location and complete a series of pin puzzles to decorate a room and unlock the next area.',
    tags: [TAGS.PIXI, TAGS.SPINE, TAGS.MATTER, TAGS.GLSL, TAGS.NO_AI, TAGS.YEAR_2026]
  },
  {
    id: '12736',
    title: '❖ HS12736',
    size: '4.3 MB',
    description: 'Sushi bar gameplay with a limited conveyor belt capacity.',
    tags: [TAGS.PIXI, TAGS.SPINE, TAGS.AI, TAGS.YEAR_2026]
  },
  {
    id: '12666',
    title: '❖ HS12666',
    size: '3.8 MB',
    description: 'An adaptaion of a classic Township orders meta. Manage a restaurant, bakery and bar all at the same time.',
    tags: [TAGS.THREE, TAGS.AI, TAGS.YEAR_2026]
  },
  {
    id: '12154',
    title: '❖ GS12154',
    size: '4.8 MB',
    description: 'A pseudo-3D experience built fully in 2D. Move through the house and clear snow, then upgrade and decorate parts of the room. Don\'t fall into the giant hole!',
    tags: [TAGS.PIXI, TAGS.SPINE, TAGS.MATTER, TAGS.GLSL, TAGS.NO_AI, TAGS.YEAR_2026]
  },
  {
    id: '10328',
    title: '❖ HS10328',
    size: '4.9 MB',
    description: 'Pin puzzles with addition of explosive mechanics. Can you fix all the broken furniture or will your coins be blown up and sent flying all over the place?',
    tags: [TAGS.PIXI, TAGS.SPINE, TAGS.MATTER, TAGS.GLSL, TAGS.NO_AI, TAGS.YEAR_2023]
  },
  {
    id: '11485',
    title: '❖ HS11485',
    size: '1.3 MB',
    description: 'Suika game in a setting of cocktail bar. Complete orders and earn coins.',
    tags: [TAGS.PIXI, TAGS.MATTER, TAGS.NO_AI, TAGS.YEAR_2025]
  },
  {
    id: '12204',
    title: '❖ GS12204',
    size: '4.6 MB',
    description: 'A simple water sorting puzzle followed by classic pin puzzles and room upgrades.',
    tags: [TAGS.PIXI, TAGS.SPINE, TAGS.MATTER, TAGS.GLSL, TAGS.NO_AI, TAGS.YEAR_2026]
  },
  {
    id: '10680',
    title: '❖ AM10680',
    size: '2.3 MB',
    description: 'Match3 puzzles with a twist! Use the match3 mechanics to clear the path and save the fish.',
    tags: [TAGS.PIXI, TAGS.SPINE, TAGS.MATTER, TAGS.GLSL, TAGS.NO_AI, TAGS.YEAR_2024]
  },
  {
    id: '12366',
    title: '❖ HS12366',
    size: '3.6 MB',
    description: 'A classic pin puzzle and room upgrade set in a constantly moving RV. My first experience with Unity assisted by AI.',
    tags: [TAGS.UNITY, TAGS.SPINE, TAGS.AI, TAGS.YEAR_2026]
  },

  {
    id: '11446',
    title: '❖ HS11446',
    size: '4.6 MB',
    description: 'A version of GS/HS top spending playable with addition of house selection intro scene. Followed by classic pin puzzles and room upgrades.',
    tags: [TAGS.PIXI, TAGS.SPINE, TAGS.MATTER, TAGS.GLSL, TAGS.NO_AI, TAGS.YEAR_2025]
  },
  {
    id: '10319',
    title: '❖ HS10319', 
    size: '1.3 MB',
    description: 'A simple screw puzzle.',
    tags: [TAGS.PIXI, TAGS.MATTER, TAGS.NO_AI, TAGS.YEAR_2023]
  },
  {
    id: '11732',
    title: '❖ HS11732',
    size: '5.0 MB',
    description: 'Pin puzzle in a pool scene featuring dynamic weather, wind, fire and water effects.',
    tags: [TAGS.PIXI, TAGS.SPINE, TAGS.MATTER, TAGS.GLSL, TAGS.NO_AI, TAGS.YEAR_2026]
  },
  {
    id: '12212',
    title: '❖ GS12212',
    size: '2.9 MB',
    description: 'Match-3 gameplay with addition of time pressing and rock pile mechanics.',
    tags: [TAGS.PIXI, TAGS.SPINE, TAGS.MATTER, TAGS.GLSL, TAGS.NO_AI, TAGS.YEAR_2026]
  },
  {
    id: '12534',
    title: '❖ HS12534',
    size: '5.0 MB',
    description: 'JavaScript recreation of an originally Unity playable. An Evony-style expedition with addition of action choices.',
    tags: [TAGS.PIXI, TAGS.SPINE, TAGS.GLSL, TAGS.NO_AI, TAGS.YEAR_2026]
  },
  {
    id: '12422',
    title: '❖ HS12422',
    size: '3.7 MB',
    description: 'An Evony-style expedition centered on overgrown grass.',
    tags: [TAGS.UNITY, TAGS.SPINE, TAGS.AI, TAGS.YEAR_2026]
  },
  {
    id: '12632',
    title: '❖ HS12632',
    size: '4.0 MB',
    description: 'JavaScript recreation of HS12422 originally built with Unity.',
    tags: [TAGS.PIXI, TAGS.SPINE, TAGS.GLSL, TAGS.NO_AI, TAGS.YEAR_2026]
  },
  {
    id: '12852',
    title: '❖ TS12852',
    size: '3.6 MB',
    description: 'A classic Township orders meta with addition of a low arch that limits the stack.',
    tags: [TAGS.THREE, TAGS.AI, TAGS.YEAR_2026]
  }
];
