// Presentations and events (user 2026-12-11). Facts are copied from the official programme pages,
// checked 2026-12-11. images: [{ src, alt, credit }] -- the user will supply photos; put them in public/talks/.
export const talks = [
  {
    // Date and venue from the user's screenshot of the Open Lab page (2026-12-11); the site itself failed TLS here,
    // so nothing else was read from it. Project: Adia Flow (wall label in the user's photo, 2026-11-19).
    date: '2026-11-19',
    kind: 'Project showcase',
    title: 'Adia Flow',
    event: 'MIT Senseable City Lab Open Lab 2026',
    place: 'Emirates Towers, Dubai, UAE',
    session: '',
    url: 'https://senseable.mit.edu/open-lab-2026/',
    linkLabel: 'Open Lab ↗',
    id: 'scl-open-lab-2026',
    paper: { label: 'Adia Flow (media)', href: '/media/adia-flow/' },
    // Photo from the user (2026-12-11); click opens the Open Lab page.
    images: [{ src: '/talks/scl-open-lab-2026.jpg', alt: 'Adia Flow on display at Open Lab 2026, Emirates Towers, Dubai', credit: '', href: 'https://senseable.mit.edu/open-lab-2026/' }],
  },
  {
    date: '2025-11-26',
    kind: 'Conference presentation',
    title: 'Flood Susceptibility Mapping Using Machine Learning: Spatial Risk Assessment and Implications for the Green Riyadh Project',
    event: 'SBE25 Trondheim: Cities and Climate Change',
    place: 'NTNU, Trondheim, Norway',
    session: 'Session 4C, Urban infrastructure and mobility',
    url: 'https://www.ntnu.edu/sbe25-trondheim/programme-wednesday',
    id: 'sbe25',
    exp: { id: 'kaust-urban-lab', label: 'KAUST Urban Lab' }, // link to the Experience entry (user 2026-12-11)
    paper: { label: 'Conference paper (IOP EES 1615)', href: 'https://doi.org/10.1088/1755-1315/1615/1/012066' },
    // Photo from the user (2026-12-11). The slide footer reads 'Nov 25 2025'; the user chose to keep the programme date, Nov 26 (2026-12-11).
    images: [{ src: '/talks/sbe25-trondheim-2025.jpg', alt: 'Cong Zheng presenting green infrastructure solutions at SBE25 Trondheim', credit: '' }],
  },
  {
    date: '2025-11-13',
    kind: 'Workshop talk',
    title: 'Flood Susceptibility Mapping under Arid Urban Context',
    event: 'Urban Climate Workshop, KAUST Research Workshop',
    place: 'KAUST, Thuwal, Saudi Arabia',
    session: '',
    url: 'https://urbanlab.kaust.edu.sa/urbanclimate25/speakers/cz',
    id: 'kaust-urban-climate',
    exp: { id: 'kaust-urban-lab', label: 'KAUST Urban Lab' }, // link to the Experience entry (user 2026-12-11)
    // Photo from the user (2026-12-11).
    images: [{ src: '/talks/kaust-urban-climate-2025.jpg', alt: 'Cong Zheng presenting a cross-watershed assessment for Riyadh at the KAUST Urban Climate Workshop', credit: '' }],
  },
  {
    // Facts from the SPA news report (read 2026-12-11), which does not name individual mentors;
    // the user holds photos of the mentoring role (CV: Mentor, Urban Transformation Track).
    date: '2025-02-13',
    kind: 'Mentoring',
    title: 'Mentor, Urban Transformation Track, Designathon 2025',
    event: 'Designathon 2025, Architecture and Design Commission',
    place: 'Misk City, Riyadh, Saudi Arabia',
    // Mentoring line copied from the final CV (Zheng_Cong_CV_AUS_FINAL_2026-11-30.docx), 2026-12-11.
    session: 'February 13–15, 2025 · Guinness World Record for the largest design hackathon · Mentored 3-day hackathon teams (585 of 2,200+ applicants, 23 countries); co-mentored a top-10 team',
    url: 'https://spa.gov.sa/en/N2264224',
    linkLabel: 'SPA news ↗',
    id: 'designathon-2025',
    // Photo from the user (2026-12-11): the Urban Transformation Track mentor slide, names on screen.
    images: [{ src: '/talks/designathon-2025.jpg', alt: 'Urban Transformation Track mentors on the stage screen at Designathon 2025, Riyadh', credit: '' }],
  },
];
