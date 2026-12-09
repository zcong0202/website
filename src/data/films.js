// FIXED URLS: QR codes for https://congzheng.org/media/<slug>/ were generated on 2026-12-10.
// Never rename a slug. /media/<slug>/ must keep working forever.
// Final text comes from the portfolio md (pending). Do not invent captions.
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
