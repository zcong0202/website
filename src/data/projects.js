// Portfolio projects, in book order.
// ALL TEXT IS COPIED FROM THE BOOK, never written here. Source:
//   E:\AUS_Transdisciplinary_Design_Portfolio\95_Layout\book\05_Review\BK1_项目首页信息汇总_v01_2026-12-09.md
//   (read-only extract of AUS_Portfolio_Book_v01.indd opener pages).
// User 2026-12-11: credits follow the book's final wording ("署名全部按照作品集最终定的来").
// If the book text changes, update this file to match.
// film: slug of the /media/<slug>/ page when the project has a film.
export const sections = {
  A: 'Landscape & Urban Planning',
  B: 'Geometry & Structure',
  C: 'Interaction & Installation',
};

export const projects = [
  {
    slug: 'porous-city', code: 'A1', title: 'Porous City',
    subtitle: ['Where could Chicago return stormwater to the ground?', 'Permeable deposits, impervious surfaces and terrain are mapped to screen sites.'],
    info: { Year: '2016', Role: 'Research assistant, data collection to analysis', Type: 'Research project (Depave Chicago)', Place: 'Chicago, IL, USA', Affiliation: 'University of Illinois Urbana-Champaign', Faculty: 'Mary Pat McGuire', Collaboration: 'David Zhang, ISGS' },
    theme: { bg: '#efe9df', bg2: '#d9cdb9', text: '#2a2118', muted: '#6e5f4c', accent: '#2f6a86' },
  },
  {
    slug: 'rethinking-fortification', code: 'A2', title: 'Rethinking Fortification',
    subtitle: ['Can a historic boundary become a resilient zone?', 'Bringing water back to the moat links ecology, heritage and public life.'],
    info: { Year: '2018', Role: 'Co-designer, concept to schematic design', Type: 'Studio design proposal', Place: 'Intramuros, Manila, Philippines', Affiliation: 'Harvard GSD', Faculty: 'Špela Videčnik, David Rubin, Rok Oman', Collaboration: 'Peilin Li, Bailun Zhang, Paris Nelson; AECOM' },
    theme: { bg: '#e8eef0', bg2: '#c9dbe0', text: '#15282e', muted: '#4f666d', accent: '#1f6f7f' },
  },
  {
    slug: 'panda-window', code: 'A3', title: 'Panda Window',
    subtitle: ['Could one species shape a whole park?', 'Its habitat needs decide where people build, where forest returns and where visitors walk.'],
    info: { Year: '2020', Role: 'Co-designer, concept to schematic design', Type: 'Design proposal', Place: 'Longquan Mountain, Chengdu, China', Affiliation: 'THLA (Tianhua Landscape)', Client: 'Longquan Mountain Urban Forest Park Co.', Collaboration: 'Jie Xu, Jieping Wang' },
    theme: { bg: '#eef1e7', bg2: '#d8e0cb', text: '#18231a', muted: '#566550', accent: '#4c7a2b' }, /* whole page light in the project's own hue, one background (user 2026-12-14 "整页该浅色吧") */
  },
  {
    slug: 'dragon-scales', code: 'B1', title: 'Dragon Scales',
    subtitle: ['Can one parametric cell give a temple’s dragon a body?', 'Across from Longhua Temple, a field of stone scales slowly breaks the water.'], // user 2026-12-14 chose option B ("Dragon scale b")
    info: { Year: '2020', Role: 'Lead designer, concept to schematic design', Type: 'Water feature, full-size mock-up', Place: 'Longhua, Xuhui, Shanghai, China (1,000 sq m)', Affiliation: 'THLA (Tianhua Landscape)', Client: 'Shanghai Vanke', Collaboration: 'Jie Xu, Liangliang Guo' },
    theme: { bg: '#eceeee', bg2: '#cfd5d6', text: '#1b2224', muted: '#5b6769', accent: '#3b6f78' },
  },
  {
    slug: 'galaxy-gate', code: 'B2', title: 'Galaxy Gate',
    subtitle: ['A galaxy’s swirl, slowed into a gate.', 'One 7 m ring, turned in 15° steps, becomes fifteen ring beams and a perforated skin.'],
    info: { Year: '2021', Role: 'Co-designer, concept to schematic design', Type: 'Pedestrian bridge landing, design proposal', Place: 'Zhuguang Financial City, Guangzhou, China', Affiliation: 'THLA (Tianhua Landscape)', Client: 'Zhuguang Group', Collaboration: 'Ramboll Studio Dreiseitl' },
    theme: { bg: '#f5eee8', bg2: '#e5d5c8', text: '#2a1a14', muted: '#715b4d', accent: '#b25a26' }, /* whole page light in the project's own hue, one background (user 2026-12-14 "整页该浅色吧") */
  },
  {
    slug: 'cloud-nest', code: 'B3', title: 'Cloud Nest', film: 'cloud-nest',
    subtitle: ['What if the city’s scaffolding went into the hills?', 'Leased scaffolding and green safety mesh became a festival pavilion, then went back into circulation.'], // user 2026-12-14 chose option A ("其他按照你推荐的")
    info: { Year: '2023', Role: 'Co-designer, concept to construction', Type: 'Temporary public installation', Place: 'Taoyuan Village, Tianfu, Chengdu, China', Affiliation: 'THLA (Tianhua Landscape)', Client: 'Tianfu New Area Administrative Committee', Collaboration: 'Zhiqiang Zeng' },
  },
  {
    slug: 'breathing-light', code: 'C1', title: 'Breathing Light', film: 'breathing-light', theme: { bg: '#eaeef7', bg2: '#dfe4ef', text: '#0b1322', muted: '#56627c', accent: '#9a7410' } /* whole page in the light book colour (user 2026-12-14 "都用下面的浅色的") */,
    subtitle: ['What if interpersonal distance could be seen?', 'Proxemics, drawn in light that grows around each person who waits for the bus.'],
    info: { Year: '2018', Role: 'Lead designer, concept to fabrication', Type: 'Interactive light installation, prototype', Place: 'Cambridge, MA, USA', Affiliation: 'Harvard GSD', Faculty: 'Allen Sayegh', Collaboration: 'Mia Ming Guo, Jingmei Hu, Peilin Li, Yinan Liu' },
  },
  {
    slug: 'katsura', code: 'C2', title: 'Katsura Mystery', film: 'katsura',
    theme: { bg: '#f3efe7', bg2: '#e2d9c9', text: '#231d15', muted: '#6b604f', accent: '#5f8a3a' }, /* whole page light in the project's own hue, one background (user 2026-12-14 "整页该浅色吧") */  // the film page keeps its dark theme (films.js)
    subtitle: ['Can a photograph published in 1960 be walked into again?', 'The villa is captured in 3D, read against Ishimoto’s frames and put back on the page with augmented reality.'],
    info: { Year: '2019', Role: 'Research assistant, data collection to analysis', Type: 'Research project (Digital Heritage)', Place: 'Katsura Imperial Villa, Kyoto, Japan', Affiliation: 'MIT Computation Design Lab', Faculty: 'Takehiko Nagakura', Collaboration: 'Mingya Hsu' },
    // 'Rebuilding the villa' section from portfolio C2 p2 (user 2026-12-11); the Koshoin point cloud was dropped.
    rebuild: true,
  },
  {
    slug: 'green-dream', code: 'C3', title: 'Green Dream', film: 'green-dream',
    subtitle: ['A longed-for dream in a busy city.', 'Xuhui District, shrunk to a miniature wild field with a bed, floating stones and a ladder to the sky.'], // user 2026-12-14 "green dream一起改"
    info: { Year: '2021', Role: 'Co-designer, concept to construction', Type: 'Temporary public installation', Place: 'Qinzhou Road, Xuhui, Shanghai, China', Affiliation: 'THLA (Tianhua Landscape)', Client: 'Hongkong Land', Collaboration: 'Jieping Wang, Zhiqiang Zeng' },
  },
];
