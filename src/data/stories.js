// Project story sections, taken word for word from the final portfolio book
// (AUS_Portfolio_Book_v01_2026-12-10, pages A1 4–6, A2 7–9, C1 24–26). Figures are crops of the
// book pages with their labels (script: _notes/scripts/project_story/crop_book_figures.py).
// A1 leaves out three items not yet verified: "older shoreline", 12.4% and ≥ 6 m (W1 log 2026-12-11).
const f = (slug, name, alt) => ({ src: `/projects/${slug}/story/${name}.jpg`, alt });

export const stories = {
  'porous-city': {
    steps: [
      {
        h: 'Permeable deposits',
        lead: ['Porous sand and other permeable deposits lie beneath parts of the city. Two regional maps show where to look.'],
        figs: [f('porous-city', 'geology-maps', 'Geologic substrata map of 1902 and permeable deposits map of 2009 for the Chicago area, with photographs of dune-swale remnants')],
        notes: [
          ['Left map: geology, 1902', 'Deposits mapped at the surface, including sand near Lake Michigan.'],
          ['Right map: permeable deposits, 2009', 'Thick deposits near the surface. Aerial photos show the city above them.'],
          ['What is missing?', 'Both maps are too broad for a single block. Well logs and land-cover data add local detail.'],
        ],
      },
      {
        h: 'From well logs to volume',
        lead: ['On a 30 m grid, we estimate the volume of permeable deposits beneath impervious surfaces.'],
        figs: [
          f('porous-city', 'logs-to-volume', 'Soil records map and five stacked layers from impervious area to covered permeable deposits for one 30 m cell'),
          f('porous-city', 'log-a', 'Log A, ISGS 120313312000, East 74th Street, 1999: sand and gravel fill, porous sand, silty clay'),
        ],
        notes: [
          ['Read', 'Logs show where permeable deposits start and end. The difference is their thickness.'],
          ['Estimate', 'Kriging fills in both depths between wells. Near wells count more; clusters share weight.'],
          ['Calculate', 'Impervious area × thickness = covered volume. Larger circles help choose areas to study.'],
        ],
      },
      {
        h: 'From map to test plot',
        figs: [
          f('porous-city', 'where-to-start', 'Flood-prone ground, covered permeable deposits and sites that could change, combined into a site map from 63rd to 103rd Street'),
          f('porous-city', 'where-next', 'Wider region, design research area and the 25 km² test plot'),
        ],
      },
    ],
    summary: {
      paras: [
        'Porous City reads this buried ground through drill logs, early twentieth-century soil records and public data.',
        'Geology becomes code, code becomes map and section, and the city narrows to a test plot. Between the scientist’s record and the designer’s line, the drawing asks where water might find its way back into the ground.',
      ],
    },
  },

  'rethinking-fortification': {
    steps: [
      {
        h: 'Water through the moat',
        figs: [
          f('rethinking-fortification', 'water-sequence', 'Aerial view of Intramuros with the water path from collect, filter, settle, aerate and slow to irrigation and return to the Pasig River'),
          f('rethinking-fortification', 'treatment-section', 'Looking north: A–E water-treatment sequence, schematic'),
        ],
      },
      {
        h: 'Opening the boundary',
        lead: ['Opening the boundary starts with reading it, not with removing the wall.'],
        figs: [
          f('rethinking-fortification', 'read-boundary', 'Heritage photographs, daily use over 24 hours and the existing section of the edge'),
          f('rethinking-fortification', 'layer-wall', 'Layered wall strategy: existing condition, wall as circulation, inserted program'),
          f('rethinking-fortification', 'one-segment', 'Four steps at one wall segment: start from the wall, interpret its form, add ecology, open access'),
          f('rethinking-fortification', 'band-opened', 'The same band, opened: heritage, water and public life in section'),
        ],
        notes: [
          ['Read', 'The edge is historical, social and physical. Its width, not the wall, keeps the city apart.'],
          ['Layer', 'Keep the wall, walk along it, link it to the city and add uses at key points.'],
          ['Open', 'Each segment follows the same four steps: wall, form, ecology, then access.'],
          ['Result', 'A resilient zone of heritage, water and public life around Intramuros.'],
        ],
        tail: 'New layers and small steps turn the wall from a barrier into shared ground.',
      },
      {
        h: 'Shaping the moat',
        figs: [
          f('rethinking-fortification', 'master-plan', 'Master plan of Intramuros with program and prototype sites C–E'),
          f('rethinking-fortification', 'prototypes', 'Three water-treatment prototypes: sediment pond, terrace wetland, shallow water treatment channel'),
          f('rethinking-fortification', 'moat-section', 'Wall, moat and raised ground with rainy- and dry-season water levels and planting'),
        ],
      },
    ],
    summary: {
      h: 'What else can a boundary hold?',
      paras: ['The project treats the wall and moat of Intramuros as a wide band, not a single line, and reads it as historic, social and physical. Study models and water-treatment prototypes then bring heritage, water and public life into one system. The wall stays; the moat becomes a resilient zone that links the walled city to the city around it. A boundary built for defense becomes a question that design, ecology and heritage answer together.'],
    },
  },

  'breathing-light': {
    steps: [
      {
        h: 'Distance, after Hall',
        figs: [f('breathing-light', 'proxemics', 'Four proxemic distances after Edward T. Hall: intimate, personal, social and public')],
      },
      {
        h: 'How the light decides',
        lead: ['We give each presence a color, and the distance between people a process.'],
        figs: [
          f('breathing-light', 'read-presence', 'Who is at the stop and for how long, 8:20–8:39 am, and the design concept of a pool of light per person'),
          f('breathing-light', 'sense-code-color', 'Arduino code, twelve color-mixing studies and the sensor circuit'),
          f('breathing-light', 'light-responds', 'LED strip states from no one there to overlap, and three night renderings of the bus station'),
          f('breathing-light', 'installation', 'The bus station with details of the roof channel and seat, LED strip, acrylic, sensors and Arduino'),
        ],
        notes: [
          ['Read', 'Staying is a claim to space: who is there, and for how long, sets how much light each person gets.'],
          ['Grow', 'Space starts with you: cover a sensor and your color grows from your end, a light every 2 s.'],
          ['Mix', 'Two spaces meet: twelve studies test how two colors blend into a third.'],
          ['Share', 'Light becomes a new way to communicate, and it keeps growing until the whole strip is lit.'],
        ],
        tail: 'Each color holds the time a person has stayed; where two overlap, a new color marks one space shared by two.',
      },
      {
        h: 'One rule, other furniture',
        figs: [f('breathing-light', 'other-furniture', 'Future development: an outdoor table with four seats and sensors, and a park bench with two sensors and one strip')],
      },
    ],
    summary: {
      h: 'Space that grows with presence',
      quote: ['“It is only the solidity and depth we see in nearby objects that produce in us feelings of sympathy and kinship with things we look at.”', 'Edward T. Hall, ', 'The Hidden Dimension'],
      paras: ['Breathing Light turns a bus station into a micro social space. Strangers waiting there at night rarely speak. The design uses color to define the hidden space between them, then adds a dimension of time: the light counts each stay while it lasts, lets it fade slowly after the person leaves, and passes what remains to whoever arrives next.'],
    },
  },
};
