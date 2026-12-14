// Project story sections, taken word for word from the final portfolio book
// (AUS_Portfolio_Book_v01_2026-12-10: A1 4–6, A2 7–9, A3 10–12, B1 14–16, B2 17–19, B3 20–22, C1 24–26, C2 29, C3 30–32). Figures are crops of the
// book pages with their labels (scripts: _notes/scripts/project_story/crop_book_figures.py and crop_book_figures_b2.py).
// A1 leaves out three items not yet verified: "older shoreline", 12.4% and ≥ 6 m (W1 log 2026-12-11).
const f = (slug, name, alt) => ({ src: `/projects/${slug}/story/${name}.jpg`, alt });

export const stories = {
  'porous-city': {
    steps: [
      {
        h: 'Permeable deposits',
        // book notes merged: the two map notes became the caption, the open question closes the lead (user 2026-12-14 rollout of the A2 structure)
        lead: ['Porous sand and other permeable deposits lie beneath parts of the city. Two regional maps show where to look, but both are too broad for a single block. Well logs and land-cover data add local detail.'],
        figs: [{ ...f('porous-city', 'geology-maps', 'Geologic substrata map of 1902 and permeable deposits map of 2009 for the Chicago area, with photographs of dune-swale remnants'), cap: 'Left: geology, 1902, deposits mapped at the surface, including sand near Lake Michigan. Right: permeable deposits, 2009, thick deposits near the surface, with aerial photos of the city above them. 61%: average imperviousness within the city boundary, NLCD 2011.' }],
      },
      {
        h: 'From well logs to volume',
        lead: ['On a 30 m grid, we estimate the volume of permeable deposits beneath impervious surfaces.'],
        figs: [
          { h3: 'Read', p: 'Logs show where permeable deposits start and end. The difference is their thickness.' },
          f('porous-city', 'log-a', 'Log A, ISGS 120313312000, East 74th Street, 1999: sand and gravel fill, porous sand, silty clay'),
          { h3: 'Estimate and calculate', p: 'Kriging fills in both depths between wells. Near wells count more; clusters share weight. Impervious area × thickness = covered volume; larger circles help choose areas to study.' },
          { ...f('porous-city', 'logs-to-volume', 'Soil records map and five stacked layers from impervious area to covered permeable deposits for one 30 m cell'), cap: 'Soil records, then from well logs to volume for one 30 m cell. Soil map and logs: USDA, ISGS; imperviousness: NLCD 2011; well table 2016. Heights exaggerated, gaps schematic.' },
        ],
      },
    ],
    summary: {
      // heading and first sentence as in the book (user 2026-12-14 "主标题和内容要跟作品集一模一样"; supersedes the 12-11 omission of "older shoreline")
      h: 'Under the streets, an older shoreline',
      paras: [
        'In parts of South Chicago, the sand of that shoreline still lies beneath the pavement, out of reach of much of the rain. Porous City reads this buried ground through well logs, early twentieth-century soil records and public data.',
        'Geology becomes code, code becomes map and section, and the city narrows to a test plot. Between the scientist’s record and the designer’s line, the drawing asks where water might find its way back into the ground.',
      ],
    },
  },

  'rethinking-fortification': {
    // headings carry the design idea and process; drawing types became captions, notes merged into sub-steps
    // (user 2026-12-14 "有些标题是要合并的 有些标题应该变成图注 … section标题和子标题是让人理解设计概念和流程的"; A2 first: "可以，先改A2看看")
    steps: [
      {
        h: 'Water through the moat',
        figs: [
          { ...f('rethinking-fortification', 'water-sequence', 'Aerial view of Intramuros with the water path from collect, filter, settle, aerate and slow to irrigation and return to the Pasig River'), cap: 'Aerial view: the water path from collect to return, A–H.' },
          { ...f('rethinking-fortification', 'treatment-section', 'Looking north: A–E water-treatment sequence, schematic'), cap: 'Looking north: A–E water-treatment sequence, schematic.' },
        ],
      },
      {
        h: 'Opening the boundary',
        lead: ['Opening the boundary starts with reading it, not with removing the wall. New layers and small steps turn the wall from a barrier into shared ground.'],   // tail merged into the lead (user 2026-12-14 "这种单独的主体文字如果可以结合进标题或者图注就不要单独丢在这里了")
        figs: [
          { h3: 'Read the boundary', p: 'The edge is historical, social and physical. Its width, not the wall, keeps the city apart.' },
          { ...f('rethinking-fortification', 'read-boundary', 'Heritage photographs and daily use over 24 hours'), cap: 'Churches by the wall and the edge today; who uses the edge, hour by hour.' },
          { h3: 'Layer the wall', p: 'Keep the wall, walk along it, link it to the city and add uses at key points.' },
          { embed: true },
          { h3: 'Open one segment at a time', p: 'Each segment follows the same four steps: wall, form, ecology, then access.' },
          { ...f('rethinking-fortification', 'one-segment', 'Four steps at one wall segment: start from the wall, interpret its form, add ecology, open access'), seq: [0.24, 0.491, 0.742], cap: 'Four steps at one wall segment.' },
        ],
      },
      {
        h: 'Shaping the moat',
        figs: [
          { embed: 2, cap: 'Master plan with prototype sites C–E; study models (left) and prototype axonometrics (right).' },
          { ...f('rethinking-fortification', 'moat-section', 'Wall, moat and raised ground with rainy- and dry-season water levels and planting'), cap: 'Section: wall, moat and raised ground, with rainy- and dry-season water levels and planting.' },
        ],
      },
    ],
    summary: {
      h: 'What else can a boundary hold?',
      paras: ['The project treats the wall and moat of Intramuros as a wide band, not a single line, and reads it as historic, social and physical. Study models and water-treatment prototypes then bring heritage, water and public life into one system. The wall stays; the moat becomes a resilient zone that links the walled city to the city around it. A boundary built for defense becomes a question that design, ecology and heritage answer together.'],
    },
  },

  'panda-window': {
    steps: [
      {
        h: 'Four layers, one view',
        figs: [
          // one layer's labels at a time on the aerial; the layer plans below pick a layer (A3Layers; user 2026-12-14)
          { embed: true, cap: 'Aerial view, one layer at a time: water, planting, panda gardens and landscape features. Letters A–J tie the four layer plans to the view.' },
        ],
      },
      {
        h: 'Letting habitat lead',
        lead: ['Starting from what a panda needs rather than a program, the plan lets suitability decide where to build and restored forest links the rest.'],
        figs: [
          // sub-step titles: the book's panel titles and note keys; drawing titles became captions
          { h3: 'What a panda needs', p: 'Habitat factors set the brief; protecting the panda protects the wider forest.' },
          // needs and umbrella side by side at equal height (user 2026-12-14 "这俩可以被合并成一个横图缩小并列")
          { cols: '1.466fr 1.123fr', row: [
            { ...f('panda-window', 'panda-needs', 'Panda needs set the site’s ecological bands, from core habitat to parkland'), cap: 'Panda needs set the site’s ecological bands, from core habitat to parkland.' },
            { ...f('panda-window', 'umbrella', 'A 4 km² panda umbrella covers forest succession from weeds to hardwood; facility groups sit 100 m apart'), cap: 'Panda as an umbrella species: a 4 km² umbrella covers forest succession from weeds to hardwood; facility groups sit 100 m apart.' },
          ] },
          { h3: 'Overlay and place', p: 'Habitat maps show where animals can live; land maps keep building on former homesteads. Panda houses sit where both maps agree, linked by one main park road.' },
          // the maps stack up one by one, then the two results merge into the framework (A3Overlay; user 2026-12-14)
          { embed: 2, cap: 'Habitat maps and building-land maps overlay to define the park layout.' },
          { h3: 'Restore', p: 'Two restoration zones bring back canopy in 15–30 years instead of 50–150.' },
          // each section steps through year 0, 5 and 15 in one place (A3Restore; user 2026-12-14)
          { embed: 3, cap: 'Sections at year 0, 5 and 15; forest hubs and a stream corridor seed two restoration zones.' },
        ],
      },
      {
        h: 'One valley, pandas and people',
        figs: [
          { ...f('panda-window', 'panda-gardens', 'Four panda gardens: wetland, forest, bamboo and valley, each with a different relation to water'), cap: 'Panda gardens: wetland, forest, bamboo and valley, each with a different relation to water.' },
          { ...f('panda-window', 'water-system', 'Water system: store, purify, delay and infiltrate'), cap: 'Water system: store, purify, delay and infiltrate.' },
          { ...f('panda-window', 'master-plan', 'Panda Forest Park master plan with its program'), cap: 'Master plan of Panda Forest Park with its program.' },
          { ...f('panda-window', 'valley-section', 'Panda houses, visitor places and restored forest along one stream valley; section from valley to entrance'), cap: 'Section from valley to entrance: panda houses, visitor places and restored forest along one stream valley.' },
        ],
      },
    ],
    summary: {
      h: 'Planning from the animal outward',
      paras: ['Panda Window starts with an animal rather than a program. Read as maps, a panda’s needs for cool air, canopy, humidity and gentle slopes set the limits for everyone else: buildings stay on land that villagers had already cleared, and the slopes around them grow back into forest. The plan was never built, but it asks a question that reaches beyond pandas: what does a valley look like when another species holds the brief?'],
    },
  },

  'dragon-scales': {
    steps: [
      {
        h: 'One cell, one dragon’s back',
        lead: ['Longhua Temple, Shanghai’s oldest, takes its name from Maitreya’s dragon-flower tree; across the street, the water feature gives that dragon a body. The scales are governed by one parametric cell, so a single rule shapes the field, the water and the carved parts.'],
        // the four book notes became sub-steps, each over the figure it explains
        figs: [
          { h3: 'Temple and market', p: 'A temple of seventeen centuries faces a new commercial block; the corner was designed to hold both, the sacred and the everyday.' },
          { ...f('dragon-scales', 'street-site', 'Street and site: the water feature across the street from the temple'), cap: 'Street and site: the water feature across the street from the temple.' },
          { h3: 'From name to form', p: 'Four surfaces were tested on one white model: bands, terraces, cones and scales; only the scales let the dragon in the temple’s name surface on the street.' },
          { ...f('dragon-scales', 'surface-study', 'Site plan and four surface options tested: stepped bands, planted terraces, round scales, faceted cones'), cap: 'Site plan and four surface options tested: stepped bands, planted terraces, round scales, faceted cones.' },
          { h3: 'One cell, 201 scales', p: 'A warped cell is arrayed along the curved pool and graded up the wall to 2.4 m; all 201 scales come from one rule.' },
          { ...f('dragon-scales', 'one-cell', 'Nine-cell patch, every scale in plan; wall colored by height: one cell, 201 scales, the wall climbs 2.4 m'), cap: 'Nine-cell patch with every scale in plan; wall colored by height.' },
          { h3: 'From model to stone', p: 'A particle flow simulation tested water over the cells before detailing; the cell edges became the joints of the carved stone panels.' },
          { ...f('dragon-scales', 'structure-water', 'Exploded shells, water system and cell module; levels in m'), cap: 'Exploded shells, water system and cell module; levels in m.' },
        ],
      },
      {
        h: 'From model to carved stone',
        lead: ['Two ways to carry the carved scales, both on steel keels over concrete piers.'],   // book text that sat under the removed panel title
        figs: [
          // metal and stone shells side by side (user 2026-12-11 "并排")
          { row: [
            f('dragon-scales', 'support-a', 'A, metal shell: 5 mm aged, scratched stainless steel on 80 × 80 mm steel tubes'),
            f('dragon-scales', 'support-b', 'B, stone shell: 50 mm carved stone on a steel frame; joints follow the scale pattern'),
          ] },
          { ...f('dragon-scales', 'stones', 'Four black stones and one steel compared under outdoor light'), cap: 'Four black stones and one steel compared under outdoor light.' },
          // 3D shells with the materials above to try on (user 2026-12-11: moved under the samples, "给几种材质 点一下")
        ],
      },
    ],
    summary: {
      h: 'Concept to geometry, then construction',
      paras: ['Parametric design can make almost any form, but a complex form is not yet a design: it needs roots in its place and a way to be built. Dragon Scales is a small test of both. Across from Longhua Temple, it gives the temple’s dragon a body in water. One warped cell sets every scale; flow simulation, stone and steel samples and a full-size carved mock-up tested whether it could be built. A small corner, taken from culture to concept and from technique to the made piece.'],
    },
  },

  'galaxy-gate': {
    // the form-study animation the book's four frames come from (merge.mp4; user 2026-12-11), right under the summary
    // with no heading or sentence (user 2026-12-14 "文字不要了动画移动到project summary下面")
    top: { video: '/projects/galaxy-gate/video/form-study.mp4', poster: '/projects/galaxy-gate/video/form-study.jpg', alt: 'Form-study animation: one ring, rotated copies, axis tilted, ring knot' },
    steps: [
      {
        h: 'From ring rule to steel and skin',
        lead: ['At the park end of a footbridge on the Guangzhou waterfront, the gate takes its form from a galaxy’s turning swirl. One ring geometry sets the form, the steel frame and the panel module together. A stainless-steel concept became a copper-toned ring system; a copper tone was chosen over anodized aluminum.'],
        figs: [
          f('galaxy-gate', 'ring-rule', 'Ring rule: one ring, inclined and turned in 15° steps around the landing'),
          { h3: 'Structure', p: 'Fifteen ring beams, 200 × 300 mm, run into the ground; the rings were cut into steel segments that could be built.' },
          f('galaxy-gate', 'steel-skin-top', 'Steel and skin: ring beams, brackets, skin panels'),
          { h3: 'Skin and span', p: '500 × 1500 mm panels, 50% open, sit on brackets with 5 mm joints; one pier in the median leaves 5.25 m clear for the steel box deck.' },
          // the design development model as its animation: copper rings rise, the camera turns inside (1920 1080 240f.mp4; user 2026-12-11)
          // video and skin build-up side by side, as on the book page (user 2026-12-11 "不要分两排")
          { cols: '2.06fr 1fr', row: [
            { video: '/projects/galaxy-gate/video/ring-build.mp4', poster: '/projects/galaxy-gate/video/ring-build.jpg', alt: 'Design development model: the copper ring beams rise into the bridge, then the camera turns inside', cap: 'Design development model · Ring beams clad panel by panel' },
            f('galaxy-gate', 'skin-buildup', 'Skin build-up: 500 × 1500 mm panel, brackets, ring beam'),
          ] },
          f('galaxy-gate', 'plan-span', 'Site plan over Linjiang Avenue and deck section'),
        ],
      },
      {
        h: 'From the plaza to the river',
        figs: [
          f('galaxy-gate', 'bridge-city', 'Landing on the waterfront: the rings open toward the river promenade'),
          f('galaxy-gate', 'at-the-gate', 'Up the stair, through the rings; fountains at the foot of the gate at night'),
          // one full-width render: click a material to switch, drag the divider to compare (user 2026-12-11)
          { embed: true },
        ],
      },
    ],
    summary: {
      h: 'A small gate, decided at the joint',
      paras: ['Galaxy Gate is a small structure, and at this scale the idea is tested up close: every ring, brace and panel is seen from the stair. A swirl means little until it can stand as steel and be made as a skin. Structure and material were worked out with the engineers, and their effects, the tone of the metal and the light through the skin, became part of the design, not a finish added after it. Material and detail, not the curve alone, decide what the gate becomes.'],
    },
  },

  'cloud-nest': {
    steps: [
      {
        h: 'Concept and structure',
        lead: ['Leasing standard scaffolding let construction be fast, cheap and low-carbon. Stepped and partly cantilevered, the frame made room enough for the festival’s events. The green safety mesh that wraps China’s building sites here wrapped the scaffold itself, cut into pixelated bands, so the wrapping became the work, familiar and strange at once. After the festival the tubes went back to market, into the next building site, and the shore was reset.'],
        figs: [
          // the sketch animation that opens the Cloud Nest film, in place of the three stills (user 2026-12-11)
          { video: '/projects/cloud-nest/video/sketch.mp4', poster: '/projects/cloud-nest/video/sketch.jpg', alt: 'Life-cycle sketch animation: build, stand, return', cap: '1 Build · 2 Stand · 3 Return' },
          { ...f('cloud-nest', 'scaffold-nest', 'Scaffold and mesh in the city, and the same kit in the countryside, on site'), cap: 'Scaffold and mesh in the city, and the same kit in the countryside, on site.' },
          { ...f('cloud-nest', 'city-country', 'City into country, country into city: leased, built, returned, October 18 to November 19'), cap: 'City into country, country into city: leased, built, returned, October 18 to November 19.' },
          // the build sequence as one animation: drawing and fixed-camera site photo step by step (user 2026-12-11)
          { embed: 2 },
          // rotatable 3D model that pulls apart level by level, in place of the book's layers figure (user 2026-12-11)
          { embed: true },
          f('cloud-nest', 'numbers', '1.5 days to raise the frame; 153 m² of green safety mesh; 22.4k RMB for the whole pavilion'),
        ],
      },
      {
        h: 'Artistic and public',
        figs: [
          { ...f('cloud-nest', 'rendering', 'Design rendering: the nest on the lakeshore'), cap: 'Design rendering: the nest on the lakeshore.' },
          { ...f('cloud-nest', 'site-signs', 'Three standard site signs and two made for the nest'), cap: 'Three standard site signs and two made for the nest.' },
        ],
        // close-in to far-off photos as a flip-through gallery, in place of the book's 2 x 4 grid (user 2026-12-11)
        gallery: [
          { src: '/projects/cloud-nest/gallery/looking-up.jpg', alt: 'Looking up: Tubes, couplers and mesh against the sky', t: 'Looking up', d: 'Tubes, couplers and mesh against the sky' },
          { src: '/projects/cloud-nest/gallery/familiar-strange.jpg', alt: 'Familiar, made strange: Safety mesh among the wildflowers', t: 'Familiar, made strange', d: 'Safety mesh among the wildflowers' },
          { src: '/projects/cloud-nest/gallery/real-builders.jpg', alt: 'Real builders: The crew hanging the mesh', t: 'Real builders', d: 'The crew hanging the mesh' },
          { src: '/projects/cloud-nest/gallery/signs-in-use.jpg', alt: 'Signs in use: A visitor in a helmet, under the helmet sign', t: 'Signs in use', d: 'A visitor in a helmet, under the helmet sign' },
          { src: '/projects/cloud-nest/gallery/from-the-air.jpg', alt: 'From the air: On the point, anglers along the shore', t: 'From the air', d: 'On the point, anglers along the shore' },
          { src: '/projects/cloud-nest/gallery/from-above.jpg', alt: 'From above: The plan as built', t: 'From above', d: 'The plan as built' },
          { src: '/projects/cloud-nest/gallery/after-dark.jpg', alt: 'After dark: The frame lit violet', t: 'After dark', d: 'The frame lit violet' },
          { src: '/projects/cloud-nest/gallery/site-light.jpg', alt: 'Site light: A torch standing in for a site floodlight', t: 'Site light', d: 'A torch standing in for a site floodlight' },
        ],
      },
    ],
    summary: {
      h: 'Designed to be given back',
      paras: ['Cloud Nest sends “the city” the other way: scaffolding, long the edge of every growing Chinese city, went into the hills, briefly and lightly, then returned to circulation. Assembling and vanishing, it showed that an ordinary memory is as precious as a great spectacle. Structure is function and skin is content: Cloud Nest was left raw, its builders and building process in view, so that it keeps its “raw power” and brings art back to the public.'],
    },
  },

  'katsura': {
    start: 2,   // section 1 is the KatsuraRebuild component above the story (user 2026-12-14)
    steps: [
      {
        h: 'A second reading',
        figs: [
          { ...f('katsura', 'four-readings', 'Four readings of one villa, 1953 to 2019'), cap: 'Four readings of one villa, 1953 to 2019.' },
          f('katsura', 'narrate', 'The Mystery behind Katsura: the printed book open at the site plan, each numbered stop opens a plate'),
          f('katsura', 're-enter', 'Re-enter: scan the drawing, the Old Shoin rises on the page, a pinch zooms inside'),
        ],
      },
    ],
    summary: {
      h: 'Reading a photograph, walking into a book',
      paras: ['Yasuhiro Ishimoto’s photographs, published in 1960, presented Katsura, a seventeenth-century villa, as modern line and plane. Katsura Mystery reads the villa a second time with the tools of 2019, and asks what a heritage site gains when its best-known images are taken back into space. Technique and narrative lead each other. His frames chose where to scan; the scans returned depth to his flat views; the book retells the visit as a walk, and its pages open the 3D models in augmented reality. The photograph stays, now as a way in.'],
    },
  },

  'green-dream': {
    steps: [
      {
        h: 'Xuhui as a wild field',
        lead: ['The green forest base abstracts the map of Xuhui, Shanghai, with a quiet bed set on the coordinates of the Tianlin exhibition area; overhead, floating stones and a ladder ascend toward the sky—where dreams are born.'],
        figs: [
          f('green-dream', 'concept-sketches', 'Concept sketches: nature, surreal art, city'),
          // the terrain animation the book names, in place of the outline sketch that repeats the concept sketch above (user 2026-12-11 "重复了")
          { video: '/projects/green-dream/video/terrain.mp4', poster: '/projects/green-dream/video/terrain.jpg', alt: 'Terrain animation: the outline of Xuhui District becomes a moss island; the view drops to the bed at its center', cap: 'First nature: Xuhui, shrunk into moss · The district map’s outline becomes the island’s edge; moss builds meadow and forest; a bed marks this venue' },
          f('green-dream', 'second-nature', 'Second nature: the empty hall before, and a section with suspended stones, vine ladder and mirror ring'),
          // the plan with visitors walking, pausing at the moss and sitting on the cloud seats (user 2026-12-11 "能不能做出动态的")
          f('green-dream', 'numbers', '328 m² by the service desk; 10 days from an empty hall to a finished installation; 60k RMB'),
        ],
      },
      {
        h: 'Into the dream',
        // the line-art poster, full width; click to zoom into the drawing (user 2026-12-11: use the poster material)
        figs: [{ src: '/projects/green-dream/poster/linework.jpg', alt: 'Line-art poster: a girl on a bed among sheep looks up a vine ladder to a cloud ring opening on the moon and planets; stones float over the moss field' }],
        // flip-through large photos (user 2026-12-11); the suspended-stones photo is cut above the seated visitors.
        gallery: [
          { src: '/projects/green-dream/gallery/first-nature.jpg', alt: 'A bed among sheep and wooden houses on the moss island', t: 'First nature', d: 'A bed among sheep and wooden houses' },
          { src: '/projects/green-dream/gallery/garden-stones.jpg', alt: 'Rock and moss at model scale', t: 'Garden stones', d: 'Rock and moss at model scale' },
          { src: '/projects/green-dream/gallery/suspended-stones.jpg', alt: 'Moss-covered stones hanging under the mirror ring', t: 'Suspended stones', d: 'They seem to escape gravity' },
          { src: '/projects/green-dream/gallery/second-nature.jpg', alt: 'The mirror ring and vine ladder overhead', t: 'Second nature', d: 'Surreal art overhead' },
          // people in the dream, book p32 bottom row (user 2026-12-11 "小孩那四张图加进去也")
          { src: '/projects/green-dream/gallery/looking-in.jpg', alt: 'Two girls lean over the steel rim of the moss island', t: 'Looking in', d: 'Children lean over the steel rim' },
          { src: '/projects/green-dream/gallery/sitting-lying.jpg', alt: 'Two visitors on cloud seats, one sitting, one lying down', t: 'Sitting and lying', d: 'The two visitors from above, now at eye level' },
          { src: '/projects/green-dream/gallery/a-nap.jpg', alt: 'A boy asleep on a white cloud seat beside the moss', t: 'A nap', d: 'A child asleep on a cloud seat' },
          { src: '/projects/green-dream/gallery/forest-edge.jpg', alt: 'A visitor in a wheelchair stops at the edge of the planting', t: 'At the forest edge', d: 'A visitor in a wheelchair stops' },
        ],
      },
    ],
    summary: {
      h: 'Where the city lies down to dream',
      paras: ['With the fantasy of returning to the wild, Green Dream rendered Xuhui District as a miniature wild field and recombined everyday things into a surreal scene. For one season, the entrance hall held a dream anyone could lie down in. Busy people paused to look down at the field, look up into the mirror and whisper to the cosmos; some took a nap. Children turned the cloud seats into slides, seesaws and jumping platforms, finding more uses than the design foresaw. The wild is the city’s dream.'],
    },
  },

  'breathing-light': {
    steps: [
      {
        h: 'Distance, after Hall',
        figs: [{ ...f('breathing-light', 'proxemics', 'Four proxemic distances after Edward T. Hall: intimate, personal, social and public'), cap: 'Four proxemic distances, after Edward T. Hall.' }],
      },
      {
        h: 'How the light decides',
        // notes became sub-steps over their figures; the closing line joined the lead
        lead: ['We give each presence a color, and the distance between people a process. Each color holds the time a person has stayed; where two overlap, a new color marks one space shared by two.'],
        figs: [
          { h3: 'Read', p: 'Staying is a claim to space: who is there, and for how long, sets how much light each person gets.' },
          { ...f('breathing-light', 'read-presence', 'Who is at the stop and for how long, 8:20–8:39 am, and the design concept of a pool of light per person'), cap: 'Who is at the stop and for how long, 8:20–8:39 am.' },
          { h3: 'Grow and mix', p: 'Space starts with you: cover a sensor and your color grows from your end, a light every 2 s. Two spaces meet: twelve studies test how two colors blend into a third.' },
          { ...f('breathing-light', 'sense-code-color', 'Arduino code, twelve color-mixing studies and the sensor circuit'), cap: 'Arduino code, twelve color-mixing studies and the sensor circuit: overlapping lights make a new color.' },
          { h3: 'Share', p: 'Light becomes a new way to communicate, and it keeps growing until the whole strip is lit.' },
          { ...f('breathing-light', 'light-responds', 'LED strip states from no one there to overlap, and three night renderings of the bus station'), cap: 'LED strip states from no one there to overlap, and three night renderings of the bus station.' },
          { ...f('breathing-light', 'installation', 'The bus station with details of the roof channel and seat, LED strip, acrylic, sensors and Arduino'), cap: 'The bus station, with details A (roof channel) and B (seat).' },
        ],
      },
      {
        h: 'One rule, other furniture',
        figs: [{ ...f('breathing-light', 'other-furniture', 'Future development: an outdoor table with four seats and sensors, and a park bench with two sensors and one strip'), cap: 'Future development: the same rule on other street furniture.' }],
      },
    ],
    summary: {
      h: 'Space that grows with presence',
      quote: ['“It is only the solidity and depth we see in nearby objects that produce in us feelings of sympathy and kinship with things we look at.”', 'Edward T. Hall, ', 'The Hidden Dimension'],
      paras: ['Breathing Light turns a bus station into a micro social space. Strangers waiting there at night rarely speak. The design uses color to define the hidden space between them, then adds a dimension of time: the light counts each stay while it lasts, lets it fade slowly after the person leaves, and passes what remains to whoever arrives next, leaving each person free to decide whether to interact.'],
    },
  },
};
