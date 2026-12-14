// Projects shown on the website only (not in the portfolio book, so not in projects.js).
// Each has its own static page under src/pages/projects/.
// User 2026-12-10: "直接把ABCD取消了 … 在landscape and urban planning上面加 GeoAI & Spatial Analysis把利雅得这个放进去".
// Riyadh text approved by the user 2026-12-10.
import { projects, sections } from './projects.js';

export const webSections = { G: 'GeoAI & Spatial Analysis' };

export const webProjects = [
  {
    slug: 'riyadh-flood', section: 'G', title: 'Riyadh Flood Susceptibility',
    subtitle: ['Where is the ground most prone to flooding, and why?'],
    info: { Year: '2025' },
  },
];

// Groups in display order: website-only groups first, then the book's groups.
// `letter` is for the website only (user 2026-12-10: "只在网站上标 其他地方不要"): GeoAI = A; the website order below sets the rest.
// The book codes in projects.js (A1, B2 ...) do not change.
// Website order (user 2026-12-14 "顺序都改一下 Interaction变成B geometry变成C landscape urban planning变成D"):
// GeoAI = A, Interaction = B, Geometry = C, Landscape = D. The book's own order and codes stay as they are.
const SITE_ORDER = ['G', 'C', 'B', 'A'];
export const projectGroups = SITE_ORDER.map((key) => [key, { ...webSections, ...sections }[key]]).map(([key, name]) => ({
  key, name,
  items: [...projects.filter((p) => p.code.startsWith(key)), ...webProjects.filter((p) => p.section === key)],
})).filter((g) => g.items.length).map((g, i) => ({ ...g, letter: String.fromCharCode(65 + i) }));

// Website letter for a project (book code or website-only section key).
export const siteLetter = (key) => projectGroups.find((g) => g.key === key)?.letter ?? '';
