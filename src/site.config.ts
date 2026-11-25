// Per-site settings. Everything client-specific that isn't page copy lives here.
// Agents: edit values freely, but never rename keys (see AGENTS.md).

export const site = {
  name: 'Aspen Reiki',
  url: 'https://www.aspenreiki.co.uk',
  tagline: 'Reiki and crystal therapy in Wimborne, Dorset',
  description: 'Reiki, crystal therapy, chakra balancing and EFT in Wimborne, Dorset.',
  locale: 'en-GB',

  /** Which look to use: 'woodland' | 'quiet-light' | 'golden-hour' (src/theme/presets) */
  theme: 'woodland',

  contact: {
    email: 'mail@aspenreiki.co.uk',
    phone: '07790 245873',
    location: 'Wimborne, Dorset',
  },

  /** Order here is the order in the header. `page` matches a file in src/content/pages. */
  nav: [
    { label: 'Home', page: 'index' },
    { label: 'About', page: 'about' },
    { label: 'Therapies', page: 'therapies' },
    { label: 'Packages', page: 'packages' },
    { label: 'Contact', page: 'contact' },
  ],

  /** Optional contact form (Formspree / Web3Forms). Leave endpoint empty to hide the form. */
  form: { endpoint: '' },

  /**
   * Image map: name -> file in src/assets/images. Content refers to images by name,
   * never by path. Alt text lives here so every image has one.
   */
  images: {
    hero: { file: 'forest-path.jpg', alt: 'A forest path covered in yellow autumn leaves' },
    lights: { file: 'string-lights.jpg', alt: 'Hands holding string lights' },
    crystals: { file: 'crystal-towers.jpg', alt: 'Towers of crystals' },
    letItGo: { file: 'let-it-go.jpg', alt: 'Scrabble tiles spelling LET IT GO' },
    bowl: { file: 'crystal-bowl.jpg', alt: 'A wooden bowl of crystals' },
    // portrait: { file: 'kay.jpg', alt: 'Kay, founder of Aspen Reiki' },  // still needed
  },
} as const;

export type ImageName = keyof typeof site.images;
export const imageNames = Object.keys(site.images) as [ImageName, ...ImageName[]];
