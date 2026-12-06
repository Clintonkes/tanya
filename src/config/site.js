/**
 * Tanya M LLC: single source of truth.
 * Business details, brand colours, fonts, navigation and form settings all
 * live here. tailwind.config.js and vite.config.js import this file as well,
 * so a change here flows through the whole site (plus sitemap and JSON-LD) on
 * the next build. Keep this file free of imports: Node loads it at build time.
 */

export const site = {
  name: 'Tanya M LLC',
  shortName: 'Tanya M',
  legalName: 'Tanya M LLC',
  industry: 'Lawn care',
  tagline: 'North Texas lawns, kept with intent',
  promise: 'Lawn care for Fort Worth homes, planned around heat, clay and the way your yard is actually used.',
  description:
    'Tanya M LLC is a lawn care company in northwest Fort Worth, Texas: weekly mowing and edging, fertilization programs, aeration, shrub and hedge trimming, flower bed and mulch care, and seasonal cleanups for homes around Eagle Mountain, Saginaw, Lake Worth and Haslet.',

  phone: '+1 (682) 202-3577',
  phoneDisplay: '(682) 202-3577',
  phoneHref: 'tel:+16822023577',

  email: 'tanyamllc@proton.me',
  get emailHref() {
    return `mailto:${this.email}`;
  },

  address: {
    street: '6521 Sierra Madre Dr',
    city: 'Fort Worth',
    region: 'TX',
    postal: '76179',
    country: 'US',
    county: 'Tarrant County',
  },
  // Approximate centre of ZIP 76179. Used for JSON-LD geo only.
  geo: { lat: 32.8746, lng: -97.4189 },
  timeZone: 'America/Chicago',

  /**
   * Opening hours. PLACEHOLDER: the brief left hours blank, so these are a
   * sensible default for a Texas lawn crew (early starts to beat the heat).
   * The owner should confirm them.
   */
  hours: [
    { label: 'Monday – Friday', short: 'Mon–Fri', days: ['Mo', 'Tu', 'We', 'Th', 'Fr'], open: '07:00', close: '18:00', value: '7:00 am – 6:00 pm' },
    { label: 'Saturday', short: 'Sat', days: ['Sa'], open: '08:00', close: '13:00', value: '8:00 am – 1:00 pm' },
    { label: 'Sunday', short: 'Sun', days: ['Su'], open: null, close: null, value: 'Closed' },
  ],

  /**
   * Service area. PLACEHOLDER: the brief left this blank, so it is drawn
   * around the shop on Sierra Madre Dr. Distances are approximate road miles.
   * zone 1 = weekly routes, zone 2 = weekly routes on set days, zone 3 = by arrangement.
   */
  serviceArea: [
    { name: 'Northwest Fort Worth', slug: 'northwest-fort-worth', miles: 0, zone: 1, zip: '76179', note: 'Home base. Crews are on Marine Creek, Boat Club and Bowman Roberts streets every weekday.' },
    { name: 'Eagle Mountain', slug: 'eagle-mountain', miles: 4, zone: 1, zip: '76179', note: 'Lake-area lots, sloped yards and larger frontages off Boat Club Rd.' },
    { name: 'Saginaw', slug: 'saginaw', miles: 5, zone: 1, zip: '76131', note: 'Weekly mowing and edging, shrub trimming and bed refreshes.' },
    { name: 'Lake Worth', slug: 'lake-worth', miles: 6, zone: 1, zip: '76135', note: 'Weekly routes plus spring and fall cleanups near the lake.' },
    { name: 'Blue Mound', slug: 'blue-mound', miles: 8, zone: 2, zip: '76131', note: 'Scheduled route days for mowing and seasonal service.' },
    { name: 'Haslet', slug: 'haslet', miles: 10, zone: 2, zip: '76052', note: 'Acre-plus lots, fence-line trimming and fertilization programs.' },
    { name: 'Azle', slug: 'azle', miles: 11, zone: 2, zip: '76020', note: 'Larger properties, hedges and leaf removal on set days.' },
    { name: 'Watauga', slug: 'watauga', miles: 12, zone: 2, zip: '76148', note: 'Weekly maintenance and aeration on route days.' },
    { name: 'Keller', slug: 'keller', miles: 15, zone: 3, zip: '76248', note: 'Fertilization programs, aeration and cleanups by arrangement.' },
    { name: 'Alliance / Far North Fort Worth', slug: 'alliance', miles: 14, zone: 3, zip: '76177', note: 'Newer neighborhoods: first-season lawn programs and bed installs.' },
  ],

  announcement: {
    text: 'Spring scalping, pre-season aeration and first fertilizer rounds are being scheduled for northwest Fort Worth.',
    linkLabel: 'Hold a spot',
    href: '/quote',
  },

  /** Brand palette. Tailwind utilities use these names (bg-ink, text-ember…). */
  colors: {
    ink: '#13201A', // mesquite ink: text and dark panels
    bone: '#F4EFE6', // limestone: the canvas
    caliche: '#E3D6BD', // caliche sand: secondary surface
    sage: '#56635A', // muted text (AA on bone and paper)
    ember: '#F26A2E', // the bold accent (use ink text on it)
  },

  fonts: {
    display: 'Bricolage Grotesque',
    body: 'Instrument Sans',
    googleHref:
      'https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,400;12..96,500;12..96,600;12..96,700;12..96,800&family=Instrument+Sans:ital,wght@0,400;0,500;0,600;0,700;1,400&display=swap',
  },

  /** Primary navigation (floating bar on desktop, drawer on smaller screens). */
  nav: [
    { label: 'Services', href: '/services', note: 'Six ways we look after a lawn' },
    { label: 'Pricing', href: '/pricing', note: 'How a quote is built' },
    { label: 'Our work', href: '/gallery', note: 'Lawns, beds and cleanups' },
    { label: 'Reviews', href: '/testimonials', note: 'What clients tell us' },
    { label: 'Areas', href: '/service-areas', note: 'Northwest Fort Worth and nearby' },
    { label: 'About', href: '/about', note: 'Who looks after your yard' },
    { label: 'Field notes', href: '/blog', note: 'Lawn advice for North Texas' },
  ],

  footerNav: [
    {
      heading: 'Lawn care',
      links: [
        { label: 'All services', href: '/services' },
        { label: 'Pricing', href: '/pricing' },
        { label: 'Service areas', href: '/service-areas' },
        { label: 'Our work', href: '/gallery' },
      ],
    },
    {
      heading: 'Company',
      links: [
        { label: 'About Tanya M', href: '/about' },
        { label: 'Client reviews', href: '/testimonials' },
        { label: 'Field notes', href: '/blog' },
        { label: 'FAQ', href: '/faq' },
      ],
    },
    {
      heading: 'Get in touch',
      links: [
        { label: 'Get a quote', href: '/quote' },
        { label: 'Contact', href: '/contact' },
        { label: 'Privacy policy', href: '/privacy' },
        { label: 'Terms of service', href: '/terms' },
      ],
    },
  ],

  /** Social profiles. PLACEHOLDER: replace href values once accounts exist. */
  socials: [
    { label: 'Facebook', href: 'https://www.facebook.com/', placeholder: true },
    { label: 'Instagram', href: 'https://www.instagram.com/', placeholder: true },
    { label: 'Nextdoor', href: 'https://nextdoor.com/', placeholder: true },
  ],

  formSettings: {
    /**
     * Base URL of the FastAPI backend in backend/. Leave empty here and set
     * VITE_API_URL at build time; that value takes precedence. When neither
     * is set, submitForm() runs as a placeholder and resolves successfully.
     */
    apiUrl: '',
    endpoints: { quote: '/api/bookings', contact: '/api/contacts' },
    timeoutMs: 75000,
    // Render's free tier can take a while to wake; tell the visitor after this long.
    slowNoticeMs: 6000,
    minMessageLength: 15,
    referencePrefix: 'TM',
    replyPromise: 'A real person at Tanya M reads every message and replies within one business day.',
  },

  /** Trust signals. Everything marked placeholder must be confirmed by the owner. */
  trust: [
    { key: 'insured', label: 'Licensed & insured', detail: 'Certificate of insurance on request', placeholder: true },
    { key: 'guarantee', label: 'Re-cut guarantee', detail: 'Owner to confirm terms', placeholder: true },
    { key: 'years', label: '[X] years in Fort Worth', detail: 'Owner to confirm', placeholder: true },
    { key: 'stars', label: '[X.X] ★ client rating', detail: 'Link verified reviews', placeholder: true },
  ],

  deploy: {
    // GitHub Pages project path. The router and public/404.html use this so
    // one build works on https://clintonkes.github.io/tanya/ and at the root
    // of the custom domain.
    repoBase: 'tanya',
    githubUrl: 'https://clintonkes.github.io/tanya',
    // Custom domain. Canonical URLs, Open Graph, sitemap and CNAME use it;
    // the CUSTOM_DOMAIN repo variable overrides it at build.
    domain: 'https://tanyallc.org',
  },
};

/** Every public route, used by the sitemap generator in vite.config.js. */
export const routes = [
  '/',
  '/about',
  '/services',
  '/services/mowing-edging',
  '/services/fertilization-programs',
  '/services/aeration-topdressing',
  '/services/shrub-hedge-trimming',
  '/services/flower-beds-mulch',
  '/services/seasonal-cleanups',
  '/pricing',
  '/gallery',
  '/service-areas',
  '/testimonials',
  '/faq',
  '/blog',
  '/blog/scalping-bermuda-north-texas',
  '/blog/watering-lawns-fort-worth-summer',
  '/quote',
  '/contact',
  '/privacy',
  '/terms',
];
