// Per-site settings. Everything client-specific that isn't page copy lives here.
// Agents: edit values freely, but never rename keys (see AGENTS.md).

export const site = {
  name: 'Aspen Reiki',
  url: 'https://www.aspenreiki.co.uk',
  tagline: 'Holistic Therapies',
  owner: 'Kay Spears',
  description: 'Reiki, crystal therapy, chakra balancing and Emotional Freedom Technique (tapping) with Kay Spears in Wimborne, Dorset.',
  locale: 'en-GB',

  /** Which look to use: 'aspen' (original site) | 'woodland' | 'quiet-light' | 'golden-hour' (src/theme/presets) */
  theme: 'aspen',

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
    hero: { file: 'forest-path.webp', alt: 'Pathway through a forest of tall trees with vibrant yellow autumn leaves, creating a tunnel effect' },
    logo: { file: 'aspen-tree.webp', alt: 'Aspen Reiki' },
    lights: { file: 'string-lights.webp', alt: 'Hands holding string lights against a blue sky background' },
    crystals: { file: 'crystal-towers.webp', alt: 'Various polished crystal towers in different colours and sizes arranged on a surface' },
    letItGo: { file: 'let-it-go.webp', alt: "Scrabble tiles spelling 'LET IT GO'" },
    bowl: { file: 'crystal-bowl.webp', alt: 'Wooden bowl with clear crystals surrounded by green leaves' },
    // portrait: { file: 'kay.webp', alt: 'Kay, founder of Aspen Reiki' },  // still needed
  },
} as const;

export type ImageName = keyof typeof site.images;
export const imageNames = Object.keys(site.images) as [ImageName, ...ImageName[]];
