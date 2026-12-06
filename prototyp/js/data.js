/* Inhalte der Website. Entspricht später den CMS-Feldern in Framer. */

window.SITE = {
  name: 'Paul Tischer',
  brand: 'Aesthetischer',
  mail: 'tischerpaul11@gmail.com',
  phone: '+49 172 1483366',
  instagram: 'https://www.instagram.com/aesthe.tischer',
  handle: '@aesthe.tischer',
  city: 'Regensburg, DE',
  coords: '49.0134° N  12.1016° E'
};

window.PROJECTS = [
  {
    slug: 'tisch3',
    no: '01',
    title: 'Tisch³',
    type: 'Modular table',
    year: '2025',
    material: 'Plywood',
    theme: 'light',
    hero: { src: '../bilder/tisch3/tisch3-01-esstisch.jpg', fit: 'cover', pos: '50% 60%' },
    lead: 'The same components, combined for different uses.',
    text: [
      'Tisch³ is a modular system. A clear construction and a sturdy screw system allow it to be assembled, rearranged and taken apart quickly — made for flexible living situations.',
      'Three configurations from one set of parts: dining table, bench and coffee table.'
    ],
    specs: [
      ['Configurations', 'Dining table, bench, coffee table'],
      ['Material', 'Plywood'],
      ['Joinery', 'Screw system'],
      ['Design', 'With Constantin Eich'],
      ['Year', '2025']
    ],
    gallery: [
      { src: '../bilder/tisch3/tisch3-01-esstisch.jpg', caption: 'Dining table', fit: 'cover', span: 'full' },
      { src: '../bilder/tisch3/tisch3-02-bank.png', caption: 'Bench', fit: 'cover', span: 'half' },
      { src: '../bilder/tisch3/tisch3-03-couchtisch.png', caption: 'Coffee table', fit: 'cover', span: 'half' }
    ]
  },
  {
    slug: 'pressed-ember',
    no: '02',
    title: 'Pressed Ember',
    type: 'Table lamp',
    year: '2026',
    material: 'Aluminium 0.8 mm',
    theme: 'dark',
    hero: { src: '../bilder/pressed-ember/pressed-ember-01-foto.png', fit: 'cover', pos: '60% 42%' },
    lead: 'A lamp from a single 0.8 mm aluminium sheet.',
    text: [
      'The sheet is waterjet cut, pressed, brushed and bent. Its form comes from precise bends at defined points; the body is assembled with screws.',
      'The louvres are pressed in with a custom 3D-printed PLA tool on a hydraulic press. The fine openings direct the light outwards and create a calm, even atmosphere. Inside, a 3D-printed housing holds an LED tube.'
    ],
    specs: [
      ['Material', 'Aluminium sheet 0.8 mm'],
      ['Process', 'Waterjet cut, pressed, brushed, bent'],
      ['Tooling', 'Custom PLA press tool'],
      ['Light', 'LED tube'],
      ['Dimensions', '335 × 69.8 × 100 mm'],
      ['Year', '2026']
    ],
    gallery: [
      { src: '../bilder/pressed-ember/pressed-ember-01-foto.png', caption: 'Switched on', fit: 'cover', span: 'half', tall: true },
      { src: '../bilder/pressed-ember/pressed-ember-02-abwicklung.png', caption: 'Press brake file — flat pattern', fit: 'contain', span: 'half', tall: true, paper: true }
    ]
  },
  {
    slug: 'one-sheet',
    no: '03',
    title: 'One Sheet',
    type: 'Step ladder',
    year: '2026',
    material: 'Aluminium',
    theme: 'light',
    hero: { src: '../bilder/one-sheet/one-sheet-01-abwicklung.png', fit: 'contain', pos: '50% 50%' },
    lead: 'One sheet. No added parts, no hidden mechanism.',
    text: [
      'Two side panels define the structure and the origin of the construction. The steps are cut directly from the side panels and the back — the cut-outs are bent and become the steps.',
      'All parts connect through form-fitting tab-and-slot joints, without any additional fasteners.'
    ],
    specs: [
      ['Material', 'Aluminium'],
      ['Prototype', 'PLA'],
      ['Process', 'Cut, bent'],
      ['Joinery', 'Tab and slot'],
      ['Parts', '1 sheet'],
      ['Year', '2026']
    ],
    legend: [
      ['line', 'Lines are cut'],
      ['circle', 'Circles are cut'],
      ['dash', 'Dashed lines indicate bends'],
      ['dcircle', 'Dashed circles indicate dimples']
    ],
    gallery: [
      { src: '../bilder/one-sheet/one-sheet-01-abwicklung.png', caption: 'Flat pattern', fit: 'contain', span: 'full', paper: true }
    ]
  },
  {
    slug: 'g-schwingt',
    no: '04',
    title: 'G-Schwingt',
    type: 'Ceramic vessel',
    year: '2025',
    material: 'Ceramic',
    theme: 'light',
    hero: { src: '../bilder/g-schwingt/g-schwingt-01-foto.jpg', fit: 'cover', pos: '50% 55%' },
    lead: 'Swing it twice.',
    text: [
      'A ceramic vessel whose form recalls the letter G. It is held in the hand and activated by swinging it twice.',
      'Only through this gesture does it fulfil its function: water emerges from inside.'
    ],
    specs: [
      ['Material', 'Ceramic'],
      ['Use', 'Swing twice'],
      ['Year', '2025']
    ],
    gallery: [
      { src: '../bilder/g-schwingt/g-schwingt-01-foto.jpg', caption: 'In the hand', fit: 'cover', span: 'full' }
    ]
  },
  {
    slug: 'da-hocka',
    no: '05',
    title: 'Da Hocka',
    type: 'Bar stool',
    year: '2026',
    material: 'Moulded plywood',
    theme: 'light',
    hero: { src: '../bilder/da-hocka/da-hocka-01-zeichnung.gif', fit: 'contain', pos: '50% 50%' },
    lead: 'From cutout to function.',
    text: [
      'The bar stool shows that everything can come from one single piece of moulded plywood: seat, base and even the footrest.',
      'The cut-outs are not discarded. They are reused and joined with dowels.'
    ],
    specs: [
      ['Material', 'Moulded plywood'],
      ['Joinery', 'Dowels'],
      ['Dimensions', '750 mm × 26 mm'],
      ['Year', '2026']
    ],
    gallery: [
      { src: '../bilder/da-hocka/da-hocka-01-zeichnung.gif', caption: 'Drawing', fit: 'contain', span: 'full', paper: true }
    ]
  }
];
