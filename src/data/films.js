// FIXED URLS: QR codes for https://congzheng.org/media/<slug>/ were generated on 2026-12-10.
// Never rename a slug. /media/<slug>/ must keep working forever.
// Final text comes from the portfolio md (pending). Do not invent captions.
// Each film page has its own theme colours, picked from its poster frame (2026-12-11).
// bg -> bg2 is a vertical gradient; accent is used for links.
export const themes = {
  'cloud-nest':      { bg: '#eef6f1', bg2: '#cfe7dc', text: '#14302a', muted: '#4b6a60', accent: '#1d7458' }, // mint glass on white sky
  'breathing-light': { bg: '#0b1322', bg2: '#1b2744', text: '#eaeef7', muted: '#a1abc2', accent: '#ffd45a' }, // night bus stop, warm floor light
  'katsura':         { bg: '#17130f', bg2: '#2b231a', text: '#f0e7da', muted: '#b5a892', accent: '#a5cc72' }, // dark room, skin tones, AR tree
  'green-dream':     { bg: '#eef3e2', bg2: '#d3e6dd', text: '#1c2b1a', muted: '#55664f', accent: '#2c6b66' }, // grass slope, teal skyline
  'adia-flow':       { bg: '#0e0a20', bg2: '#1e1744', text: '#e9e6f6', muted: '#a8a3ca', accent: '#f2a64b' }, // violet point cloud, amber field
};

export const films = [
  { slug: 'cloud-nest', title: 'Cloud Nest', year: '2023', video: '/media/cloud-nest/cloud-nest.mp4', poster: '/media/cloud-nest/poster.jpg', text: '' },
  { slug: 'breathing-light', title: 'Breathing Light', year: '2018', video: '/media/breathing-light/breathing-light.mp4', poster: '/media/breathing-light/poster.jpg', text: '' },
  { slug: 'katsura', title: 'Katsura Mystery', year: '2019', video: '/media/katsura/katsura.mp4', poster: '/media/katsura/poster.jpg', text: '' },
  { slug: 'green-dream', title: 'Green Dream', year: '2021', video: '/media/green-dream/green-dream.mp4', poster: '/media/green-dream/poster.jpg', text: '' },
  // Text confirmed by the user via the hub, 2026-12-10.
  {
    slug: 'adia-flow',
    title: 'Adia Flow',
    year: '2026',
    meta: 'MIT Senseable City Lab, Dubai · 2026 · ongoing',
    video: '/media/adia-flow/adia-flow.mp4',
    poster: '/media/adia-flow/poster.jpg',
    // Short version, same as the portfolio book (user: "用短版", 2026-12-10).
    text: 'Adiabatic air expansion for outdoor cooling in hot cities. A ToF sensor–triggered compressed-air prototype, tested for cooling at the outlet. Project lead; PI: Prof. Carlo Ratti. Shown at Open Lab 2026, Emirates Towers, Dubai, November 19, 2026.',
  },
];
