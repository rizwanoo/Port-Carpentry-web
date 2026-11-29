export interface AuthenticPhoto {
  id: string;
  src: string;
  alt: string;
  caption: string;
  category: 'framing' | 'decks' | 'cabinetry' | 'tools' | 'owner';
  postContext?: string;
  aspect?: 'tall' | 'wide' | 'square';
}

export interface VerifiedService {
  number: string;
  slug: string;
  title: string;
  subtitle: string;
  description: string;
  details: string[];
  primaryImage: string;
  primaryAlt: string;
  secondaryImage: string;
  secondaryAlt: string;
  isSecondaryIllustrative?: boolean;
  quote?: string;
}

export const BRAND = {
  name: 'Port Carpentry',
  category: 'Carpentry',
  location: 'Longview, Washington, USA',
  postalCode: '98632',
  shortLocation: 'Longview, WA · 98632',
  facebookUrl: 'https://www.facebook.com/profile.php?id=61572531087634',
  facebookCanonicalUrl: 'https://www.facebook.com/people/Port-Carpentry/61572531087634/',
  logoSrc: '/assets/images/port-carpentry/logo/port-carpentry-logo.jpg',
  ownerPortraitSrc: '/assets/images/port-carpentry/owner/owner-portrait.jpg',
  heroTimberSrc: '/assets/images/port-carpentry/hero/hero-pnw-timber.jpg',
  workshopVideoSrc: '/assets/videos/port-carpentry-workshop.mp4',
  bio: 'Just a goofy carpenter trying to make an extra income. Thanks for stopping by, if you could shoot me a follow that would be appreciated. Have a great day!',
  shortBio: 'Just a goofy carpenter trying to make an extra income.',
  followersNote: 'Followed by ~10.9K people on Facebook',
} as const;

export const OWNER_STORY = {
  portraitStory:
    'A homeowner on the jobsite happened to be a professional photographer, pulled me aside, and asked to take my portrait because he said I looked like the unabomber sketch. I figured I might as well put a face to Port Carpentry.',
  authenticQuotes: [
    {
      quote: 'Just a goofy carpenter trying to make an extra income.',
      context: 'Official Port Carpentry bio',
    },
    {
      quote: 'Fawk man 4 of those worm drives is a FLEX!',
      context: 'Jobsite gear & crew humor',
    },
    {
      quote: 'Give me some ibuprofen, and a Redbull. Good as new.',
      context: 'Long days framing decks in the Pacific Northwest',
    },
    {
      quote: 'Been doing this for years, but suddenly it is your first day. Anyone else forget everything when the boss shows up?',
      context: 'From a Port Carpentry Facebook reel',
    },
  ],
} as const;

export const VERIFIED_SERVICES: VerifiedService[] = [
  {
    number: '01',
    slug: 'framing-timber',
    title: 'Structural Framing & Timber Work',
    subtitle: 'Walls, roof trusses, glulam beams & covered timber spans',
    description:
      'From stick-built wall framing and OSB sheathing in the Pacific Northwest woods to hoisting full timber-framed roof structures and curved beams into place, this is hands-on structural carpentry built straight and solid.',
    details: [
      'Exterior and interior stud wall framing & OSB sheathing',
      'Roof truss work and heavy timber / glulam beam placement',
      'Covered outdoor carport & patio roof framing',
    ],
    primaryImage: '/assets/images/port-carpentry/actual-projects/pnw-framing-site.jpg',
    primaryAlt: 'Port Carpentry wall framing and tool trailer on a wooded Pacific Northwest jobsite',
    secondaryImage: '/assets/images/port-carpentry/actual-projects/timber-roof-lift.jpg',
    secondaryAlt: 'Timber-framed covered roof structure being lifted into place on residential property',
    quote: 'Whatever it is that you want to do but can’t wrap your head around doing. I promise, it’s worth it.',
  },
  {
    number: '02',
    slug: 'decks-exterior',
    title: 'Decks & Exterior Woodwork',
    subtitle: 'Deck rebuilds, joist framing & pressure-treated outdoor builds',
    description:
      'Wet Pacific Northwest weather is hard on outdoor lumber. Whether tearing out weathered decking down to the joists, framing fresh deck footprints, or cutting heavy pressure-treated boards cleanly on site, the outdoor work gets done right.',
    details: [
      'Deck board tear-out and structural joist framing',
      'Pressure-treated exterior lumber layout and cutting',
      'Porch framing and covered exterior wood detailing',
    ],
    primaryImage: '/assets/images/port-carpentry/actual-projects/deck-joists.jpg',
    primaryAlt: 'Deck board tear-out showing underlying treated joists on an exterior carpentry project',
    secondaryImage: '/assets/images/port-carpentry/tools/makita-pt-cut.jpg',
    secondaryAlt: 'Makita circular saw cutting pressure-treated lumber outdoors',
    quote: 'Give me some ibuprofen, and a Redbull. Good as new.',
  },
  {
    number: '03',
    slug: 'cabinetry-finishing',
    title: 'Interior Cabinetry & Shop Finishing',
    subtitle: 'Cabinet box installation & sprayed shaker door finishing',
    description:
      'Clean interior work matters just as much as rough framing. From hanging and leveling upper and base kitchen cabinet boxes on site to rigging up a clean shop spray booth to finish shaker cabinet doors evenly.',
    details: [
      'Upper and base kitchen cabinet box installation',
      'Shop-sprayed shaker cabinet door finishing',
      'Careful alignment, plumb check, and clean jobsite prep',
    ],
    primaryImage: '/assets/images/port-carpentry/actual-projects/cabinet-install.jpg',
    primaryAlt: 'Upper and base wood kitchen cabinets installed on site by Port Carpentry',
    secondaryImage: '/assets/images/port-carpentry/supporting-visuals/joinery-detail.jpg',
    secondaryAlt: 'Illustrative close-up of natural oak and Douglas fir cabinet joinery with copper hardware',
    isSecondaryIllustrative: true,
  },
  {
    number: '04',
    slug: 'millwork-tools',
    title: 'Precision Breakdown, Routing & Site Prep',
    subtitle: 'On-site sheet goods, Bosch router profiling & mobile trailer setup',
    description:
      'A good day as the cut guy means clean layout lines, sharp blades, and a dialed-in tool trailer. From breaking down full plywood sheets with a FlexVolt circular saw to routing clean edges with a Bosch plunge router.',
    details: [
      'Precision plywood and sheet-good breakdown on portable sawhorses',
      'Bosch router edge shaping and custom cutout work',
      'Self-contained enclosed jobsite trailer with saws, compressors, and ladders',
    ],
    primaryImage: '/assets/images/port-carpentry/tools/dewalt-saw-cut.jpg',
    primaryAlt: 'DeWalt circular saw cutting along a clean layout line on plywood sheet goods',
    secondaryImage: '/assets/images/port-carpentry/tools/bosch-router-action.jpg',
    secondaryAlt: 'Hands guiding a Bosch router across fresh plywood on the jobsite',
    quote: 'Taking my time because these cuts need to be perfecto.',
  },
];

export const AUTHENTIC_GALLERY: AuthenticPhoto[] = [
  {
    id: 'pnw-framing',
    src: '/assets/images/port-carpentry/actual-projects/pnw-framing-site.jpg',
    alt: 'Framed timber walls alongside Port Carpentry enclosed trailer surrounded by Pacific Northwest fir trees',
    caption: 'Framed walls & the open trailer under Pacific Northwest evergreens.',
    category: 'framing',
    aspect: 'tall',
  },
  {
    id: 'glulam-beams',
    src: '/assets/images/port-carpentry/actual-projects/glulam-beams.jpg',
    alt: 'Heavy curved glulam timber beams being fitted over steel and framed wall structure',
    caption: 'Setting heavy curved timber beams high off the scaffolding.',
    category: 'framing',
    aspect: 'wide',
  },
  {
    id: 'cabinet-install',
    src: '/assets/images/port-carpentry/actual-projects/cabinet-install.jpg',
    alt: 'Kitchen cabinet boxes hung and aligned in residential interior',
    caption: 'Kitchen cabinet installation — uppers hung, bases staged and leveled.',
    category: 'cabinetry',
    aspect: 'tall',
  },
  {
    id: 'bosch-router',
    src: '/assets/images/port-carpentry/tools/bosch-router-action.jpg',
    alt: 'Two hands guiding a Bosch wood router over plywood',
    caption: 'Bosch router work on plywood sheets — slow and steady.',
    category: 'tools',
    aspect: 'square',
  },
  {
    id: 'timber-roof-lift',
    src: '/assets/images/port-carpentry/actual-projects/timber-roof-lift.jpg',
    alt: 'Crane lifting a full framed timber carport roof structure with diagonal bracing',
    caption: 'Rigged up and lifting a framed timber roof span into place.',
    category: 'framing',
    aspect: 'tall',
  },
  {
    id: 'wall-raise',
    src: '/assets/images/port-carpentry/actual-projects/wall-raise.jpg',
    alt: 'Framed wall with window headers and OSB sheathing raised against tall fir trees',
    caption: 'Fresh stud walls and window headers standing tall in the evergreens.',
    category: 'framing',
    aspect: 'tall',
  },
  {
    id: 'dewalt-cut',
    src: '/assets/images/port-carpentry/tools/dewalt-saw-cut.jpg',
    alt: 'DeWalt circular saw ripping straight across plywood sheet with sawdust flying',
    caption: 'Life as the cut guy — sawdust flying on a straight rip.',
    category: 'tools',
    aspect: 'square',
  },
  {
    id: 'cabinet-spray',
    src: '/assets/images/port-carpentry/finished-carpentry/cabinet-spray-doors.jpg',
    alt: 'Shaker cabinet doors suspended from ceiling rafters inside plastic spray booth',
    caption: 'Shaker cabinet doors hung from the rafters for clean spray finishing.',
    category: 'cabinetry',
    aspect: 'tall',
  },
  {
    id: 'deck-joists',
    src: '/assets/images/port-carpentry/actual-projects/deck-joists.jpg',
    alt: 'Old deck planks pried back revealing framing joists beneath',
    caption: 'Pulling weathered deck boards down to inspect and rebuild the framing.',
    category: 'decks',
    aspect: 'square',
  },
  {
    id: 'makita-pt',
    src: '/assets/images/port-carpentry/tools/makita-pt-cut.jpg',
    alt: 'Makita saw cutting through pressure-treated deck framing lumber',
    caption: 'Cutting pressure-treated stock with the Makita on an outdoor build.',
    category: 'decks',
    aspect: 'square',
  },
  {
    id: 'tool-trailer',
    src: '/assets/images/port-carpentry/workshop/tool-trailer.jpg',
    alt: 'Inside the lit Port Carpentry enclosed tool trailer showing DeWalt compressor, workbench, and ladders',
    caption: 'Inside the mobile shop trailer at the end of a shift.',
    category: 'tools',
    aspect: 'tall',
  },
  {
    id: 'wall-osb',
    src: '/assets/images/port-carpentry/actual-projects/wall-framing-osb.jpg',
    alt: 'Top-down view of framed stud walls, OSB sheathing, and orange ladder on jobsite',
    caption: 'High-plate perspective over freshly framed stud walls and sheathing.',
    category: 'framing',
    aspect: 'tall',
  },
  {
    id: 'owner-trusses',
    src: '/assets/images/port-carpentry/owner/owner-trusses.jpg',
    alt: 'Carpenter standing steady on roof trusses with hammer holstered and timber trees in the distance',
    caption: 'Walking the trusses in sneakers with a framing hammer at the hip.',
    category: 'owner',
    aspect: 'tall',
  },
  {
    id: 'deck-top',
    src: '/assets/images/port-carpentry/actual-projects/deck-framing-top.jpg',
    alt: 'Overhead view of framed deck rim joists and composite/wood deck surface',
    caption: 'Looking down over clean deck framing and finished boards.',
    category: 'decks',
    aspect: 'tall',
  },
  {
    id: 'trailer-miter',
    src: '/assets/images/port-carpentry/workshop/trailer-miter-saw.jpg',
    alt: 'Open trailer wall rack with Makita saws and miter saw stored under workbench',
    caption: 'Saws racked, miter saw stowed, cords coiled.',
    category: 'tools',
    aspect: 'tall',
  },
  {
    id: 'porch-lumber',
    src: '/assets/images/port-carpentry/actual-projects/porch-lumber.jpg',
    alt: 'Covered exterior porch structure with stacked timber boards ready for installation',
    caption: 'Stacked framing lumber tucked neatly under the covered porch.',
    category: 'decks',
    aspect: 'square',
  },
];

export const SUPPORTING_VISUALS = {
  heroTimber: {
    src: '/assets/images/port-carpentry/hero/hero-pnw-timber.jpg',
    alt: 'Pacific Northwest Douglas fir timber frame interior overlooking tall evergreen forest',
    note: 'Illustrative Pacific Northwest timber backdrop',
  },
  workshopBench: {
    src: '/assets/images/port-carpentry/supporting-visuals/workshop-bench.jpg',
    alt: 'Woodworking bench with Douglas fir and walnut shavings, framing square, and block plane',
    note: 'Illustrative woodworking bench detail',
  },
  joineryDetail: {
    src: '/assets/images/port-carpentry/supporting-visuals/joinery-detail.jpg',
    alt: 'Mitered Douglas fir trim and oak cabinet door with hammered copper handle',
    note: 'Illustrative joinery detail',
  },
  longviewRegion: {
    src: '/assets/images/port-carpentry/supporting-visuals/longview-pnw.jpg',
    alt: 'Morning mist rising over the Columbia River valley and evergreen timber hills near Longview, Washington',
    note: 'City-level location reference: Longview, Washington · Columbia River Valley',
  },
} as const;
