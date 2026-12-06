import { pexels } from '@/lib/img';
import { site } from '@/config/site';

/*
 * Site copy and data for Tanya M LLC. Photos are representative stock from
 * Pexels until the owner supplies photos of finished jobs; each gallery item
 * is labelled as such.
 */

/* ── Shared imagery ──────────────────────────────────────────────────────── */
export const photos = {
  hero: { src: pexels(259588), alt: 'Stone-fronted house set back behind a broad, even lawn and a curving driveway' },
  mowerLow: { src: pexels(6728926), alt: 'Low view of a mower crossing sunlit grass, the operator’s legs and boots in frame' },
  prairie: { src: pexels(2042161), alt: 'Sun setting over rolling pasture and a white barn behind a wooden fence' },
  pool: { src: pexels(8143675), alt: 'Manicured lawn with a single young tree beside a swimming pool and brick house' },
  consult: { src: pexels(7728078), alt: 'Two people talking in a back yard, one pointing out a spot across the lawn' },
  fenceTrim: { src: pexels(1453499), alt: 'Man trimming grass along a fence line beside flowering shrubs' },
  drive: { src: pexels(1974596), alt: 'Modern white house with a wide paved driveway framed by young trees and lawn' },
  turf: { src: pexels(5231239), alt: 'Hand holding a small square of fresh turf over a green lawn' },
};

/* ── Gallery ─────────────────────────────────────────────────────────────── */
export const galleryCategories = ['All', 'Mowing', 'Shrubs', 'Beds', 'Cleanups'];

export const gallery = [
  { id: 'stripes', src: pexels(280222), category: 'Mowing', title: 'Two-direction stripe, front lawn', alt: 'Bright, evenly striped front lawn in front of a white house under a blue sky' },
  { id: 'stone', src: pexels(259588), category: 'Mowing', title: 'Wide frontage, curving drive', alt: 'Stone-fronted house set back behind a broad, even lawn and a curving driveway' },
  { id: 'hedge', src: pexels(38936349), category: 'Shrubs', title: 'Hand-finished hedge face', alt: 'Gardener in workwear shaping a dense green hedge with long-handled shears' },
  { id: 'planting', src: pexels(7728082), category: 'Beds', title: 'New bed, planted to plan', alt: 'Gloved hands firming soil around young plants set into a freshly prepared bed' },
  { id: 'leaves', src: pexels(9620215), category: 'Cleanups', title: 'First fall leaf pass', alt: 'Worker in a red jacket using a backpack blower to clear fallen leaves from a yard' },
  { id: 'pool', src: pexels(8143675), category: 'Mowing', title: 'Poolside lawn, specimen tree', alt: 'Manicured lawn with a single young tree beside a swimming pool and brick house' },
  { id: 'shears', src: pexels(38936344), category: 'Shrubs', title: 'Flat-top shear to a line', alt: 'Hands guiding orange-handled hedge shears across a flat-topped hedge' },
  { id: 'dusk', src: pexels(186077), category: 'Beds', title: 'Foundation beds at dusk', alt: 'Two-storey house at dusk with a lawn and planted foundation beds lit by porch lights' },
  { id: 'trim', src: pexels(1453499), category: 'Cleanups', title: 'Fence-line trim', alt: 'Man trimming grass along a fence line beside flowering shrubs' },
  { id: 'mower', src: pexels(4162011), category: 'Mowing', title: 'Sharp blade, clean cut', alt: 'Red walk-behind mower resting on a dense, freshly cut lawn' },
  { id: 'soil', src: pexels(1301856), category: 'Beds', title: 'Amending heavy clay', alt: 'Trowel lifting a scoop of dark, crumbly soil above a planted garden bed' },
  { id: 'blower', src: pexels(20805905), category: 'Cleanups', title: 'Wooded-lot leaf removal', alt: 'Leaves flying from a blower as a worker clears a wooded garden' },
];

/* ── Process ─────────────────────────────────────────────────────────────── */
export const process = [
  { no: '01', title: 'Tell us about the yard', text: 'Call, or send the quote form. Your address, your grass type if you know it, and what is bothering you about the lawn.' },
  { no: '02', title: 'We walk it', text: 'We measure turf and beds, check soil and irrigation coverage, and note anything that needs attention. You don’t need to be home.' },
  { no: '03', title: 'Written quote', text: 'You get a clear, itemized quote within one business day: what is included, how often, and the price per visit or per month.' },
  { no: '04', title: 'Your service day', text: 'You get a regular service day and crew. After every visit we send a short note, with photos when something needs your attention.' },
];

/* ── Testimonials ────────────────────────────────────────────────────────── */
/**
 * PLACEHOLDERS. No reviews have been supplied yet, and the site must not show
 * invented ones. Replace each `quote`, `name` and `area` with a verified
 * client review (with permission) and set `placeholder: false`.
 */
export const testimonials = [
  { id: 't1', placeholder: true, service: 'Mowing & edging', area: 'Eagle Mountain', name: '[Client first name, last initial]', quote: '[Verified client review goes here. Ask a weekly-mowing client what changed after the first month: the edges, the consistency, the communication.]' },
  { id: 't2', placeholder: true, service: 'Fertilization programs', area: 'Saginaw', name: '[Client first name, last initial]', quote: '[Verified client review goes here. A before-and-after story from a fertilization client works well: thin patches, yellowing, and how the lawn looked a season later.]' },
  { id: 't3', placeholder: true, service: 'Seasonal cleanups', area: 'Lake Worth', name: '[Client first name, last initial]', quote: '[Verified client review goes here. Storm or leaf cleanups make good stories: how quickly the crew came out and what the yard looked like afterwards.]' },
  { id: 't4', placeholder: true, service: 'Shrub & hedge trimming', area: 'Haslet', name: '[Client first name, last initial]', quote: '[Verified client review goes here. Ideally about shrubs pulled back off the house, or crape myrtles shaped rather than topped.]' },
  { id: 't5', placeholder: true, service: 'Flower beds & mulch', area: 'Northwest Fort Worth', name: '[Client first name, last initial]', quote: '[Verified client review goes here. Mention bed edges, mulch, or seasonal color that made it through August.]' },
  { id: 't6', placeholder: true, service: 'Aeration & top-dressing', area: 'Azle', name: '[Client first name, last initial]', quote: '[Verified client review goes here. Water soaking in instead of running off, and turf that thickened in.]' },
];

/* ── FAQ (grouped) ───────────────────────────────────────────────────────── */
export const faqGroups = [
  {
    id: 'getting-started',
    title: 'Getting started',
    items: [
      { q: 'How do I get a quote?', a: `Use the quote form or call ${site.phoneDisplay}. For weekly mowing we can often price from your address and a few answers. For fertilization programs, aeration and bigger cleanups, we walk the property first. Quotes are free and come back in writing within one business day.` },
      { q: 'Do I need to be home for the walk-through?', a: 'No. Leave side gates unlocked and let us know about pets, locked gates or anything we should avoid. If you’d like to walk it with us, we’re happy to set a time.' },
      { q: 'Which areas do you cover?', a: 'Northwest Fort Worth, Eagle Mountain, Saginaw and Lake Worth are on weekly routes every weekday. Blue Mound, Haslet, Azle and Watauga are covered on set route days. Keller and the Alliance area are by arrangement. The service areas page has the full list.' },
      { q: 'Is there a contract?', a: 'Weekly service runs on a simple season agreement you can cancel with written notice. One-off jobs such as cleanups and aeration are quoted and billed per job.' },
    ],
  },
  {
    id: 'lawn-care',
    title: 'Lawn care in North Texas',
    items: [
      { q: 'How short do you cut my grass?', a: 'It depends on the grass. Bermuda is kept around 1 to 2 inches, St. Augustine around 3 to 4 inches, and Zoysia in between. We raise the deck a notch in the worst of the summer heat to help the lawn hold moisture.' },
      { q: 'Should I scalp my lawn in spring?', a: 'Bermuda, yes. Once the risk of a hard freeze has passed, usually in March, scalping clears the dormant thatch so the lawn greens up faster. St. Augustine should never be scalped. Our field note on scalping covers it step by step.' },
      { q: 'Why is my lawn yellow even though it gets fertilized?', a: 'Many northwest Fort Worth lawns sit on alkaline clay over limestone. At that pH, iron becomes hard for grass to take up, so lawns yellow even when nitrogen is fine. A soil test confirms it, and the fix is usually iron and soil care rather than more fertilizer.' },
      { q: 'Do you apply weed control?', a: 'Weed control is part of our fertilization programs. In Texas, applying herbicides for hire requires Texas Department of Agriculture licensing, and that work is done under the applicable license. [Owner to confirm license details.]' },
      { q: 'How often should I water?', a: 'Deeply and infrequently: about an inch a week in summer, in one or two waterings on your assigned days, early in the morning. Fort Worth limits outdoor watering days and bans daytime watering in the warm months, so check the city’s current schedule.' },
    ],
  },
  {
    id: 'visits',
    title: 'Visits & weather',
    items: [
      { q: 'What happens if it rains on my service day?', a: 'We mow as soon as the ground is firm enough not to rut, usually the next day. If rain shifts your visit, we let you know by text or email.' },
      { q: 'Do you service in winter?', a: 'Yes. Dormant lawns slow down, so weekly service moves to every other week from roughly December to February. Those visits cover leaves, beds and trimming, and any freeze cleanup is added as needed.' },
      { q: 'Will the same crew come each time?', a: 'Wherever possible, yes. Your property has a regular service day and a regular crew, so they learn the gates, pets and sprinkler heads.' },
    ],
  },
  {
    id: 'billing',
    title: 'Billing & guarantee',
    items: [
      { q: 'How am I billed?', a: 'Weekly service is billed monthly for the visits completed. One-off jobs are billed when complete. Accepted payment methods are listed on your invoice.' },
      { q: 'What if I’m not happy with a visit?', a: 'Tell us within 48 hours and we’ll come back and fix it, at no charge. The guarantee terms are written into your service agreement. [Owner to confirm guarantee terms.]' },
      { q: 'Do you charge for quotes?', a: 'No. Quotes and walk-throughs are free, and there is no obligation to book.' },
    ],
  },
];

/* ── About ───────────────────────────────────────────────────────────────── */
export const values = [
  { title: 'Right for the grass you have', text: 'Bermuda, St. Augustine and Zoysia each need something different. Mowing heights, feeding and timing are set for your lawn, not one setting for every yard.' },
  { title: 'Finished by hand', text: 'Edges cut, walks blown clean, gates closed. These small finishing steps are what make a lawn look looked after, and we never skip them to fit in another stop.' },
  { title: 'Careful with water', text: 'North Texas summers are long and water is limited. We advise on watering schedules, mulch to the right depth, and plant for the heat.' },
  { title: 'Put in writing', text: 'Quotes, schedules and guarantees are written down before any work starts. We tell you what we noticed, even when it is not something we sell.' },
];

/* ── Pricing ─────────────────────────────────────────────────────────────── */
export const pricingFactors = [
  { title: 'Turf area', text: 'Measured square footage of mowable lawn, front and back. Bigger lawns cost more per visit, but less per square foot.' },
  { title: 'Obstacles & terrain', text: 'Slopes, drainage swales, playsets, tree rings and long fence lines all add trimming time.' },
  { title: 'Grass & condition', text: 'Overgrown or long-neglected lawns need a catch-up cut first. After that, weekly service stays steady.' },
  { title: 'Visit frequency', text: 'Weekly visits cost less each than every other week, because the grass never gets ahead of the mower.' },
  { title: 'Beds & shrubs', text: 'Linear feet of bed edge, number of shrubs, and how much hand-weeding the beds need.' },
  { title: 'Haul-away', text: 'Leaf volume, storm debris and clippings that need to leave the property.' },
];

/**
 * Plan comparison. Prices are not published: every property is quoted after a
 * walk-through. [Owner may add "from" prices here.]
 */
export const plans = [
  { id: 'cut', name: 'The Cut', blurb: 'Weekly mowing, done properly.', best: 'Small lots, townhomes, rentals' },
  { id: 'yard', name: 'The Yard', blurb: 'Lawn, feeding and beds on one plan.', best: 'Most Fort Worth homes', featured: true },
  { id: 'grounds', name: 'The Grounds', blurb: 'Every part of the property, all year.', best: 'Acre lots, lake homes, HOAs' },
];

export const planRows = [
  { group: 'Lawn', label: 'Weekly mowing, edging, trimming & blow-off', values: [true, true, true] },
  { group: 'Lawn', label: 'Visit notes with photos', values: [true, true, true] },
  { group: 'Lawn', label: 'Fertilization program', values: ['Add-on', '5 rounds', '6 rounds'] },
  { group: 'Lawn', label: 'Spring scalp (Bermuda)', values: ['Add-on', true, true] },
  { group: 'Lawn', label: 'Core aeration', values: ['Add-on', 'Add-on', 'Yearly'] },
  { group: 'Beds & shrubs', label: 'Monthly bed weeding', values: [false, true, true] },
  { group: 'Beds & shrubs', label: 'Mulch refresh', values: [false, '1× a year', '2× a year'] },
  { group: 'Beds & shrubs', label: 'Shrub & hedge trimming', values: ['Add-on', '2 visits', '4 visits'] },
  { group: 'Seasonal', label: 'Fall leaf removal', values: ['Add-on', '1 pass', 'As needed'] },
  { group: 'Seasonal', label: 'Post-storm debris pickup', values: [false, 'Add-on', 'Included'] },
  { group: 'Seasonal', label: 'Priority scheduling', values: [false, false, true] },
];

export const oneOffPricing = [
  { title: 'Seasonal cleanups', text: 'Priced per job after a look at the property, or from photos for straightforward work.' },
  { title: 'Aeration & top-dressing', text: 'Priced by turf area, with top-dressing and leveling quoted as options.' },
  { title: 'Bed refresh & mulch', text: 'Priced by bed area and mulch volume, with plants quoted by size and count.' },
  { title: 'First cut on overgrown lawns', text: 'A one-time catch-up price before weekly service starts.' },
];

/* ── Field notes (blog) ──────────────────────────────────────────────────── */
export const posts = [
  {
    slug: 'scalping-bermuda-north-texas',
    title: 'Scalping Bermuda in North Texas: when, how low, and what comes next',
    dek: 'A spring scalp is the fastest way to a green Bermuda lawn. Do it at the wrong time and a late freeze can set it back. Here is how to get the timing right in Fort Worth.',
    date: '2026-02-16',
    read: '6 min read',
    tag: 'Spring',
    image: pexels(4162011),
    alt: 'Red walk-behind mower resting on a dense, freshly cut lawn',
    body: [
      { t: 'p', text: 'Every spring, Bermuda lawns across Fort Worth come out of winter straw-colored and matted. Underneath that brown layer, the grass is waiting for warm soil and sunlight. Scalping means mowing the dormant lawn much lower than usual and bagging the debris. It removes that brown blanket so the sun warms the soil sooner, and the lawn greens up evenly and early.' },
      { t: 'h2', text: 'Which lawns to scalp' },
      { t: 'ul', items: ['Bermuda: yes. It spreads by runners above and below ground and recovers quickly.', 'Zoysia: a lighter version. Drop the height a notch or two and bag the clippings, but do not go to the dirt.', 'St. Augustine: never. Its runners sit on the surface, and scalping removes the parts it needs to recover.', 'Buffalograss and native mixes: generally no. Mow at a normal height and leave them be.'] },
      { t: 'h2', text: 'Timing: after the last hard freeze' },
      { t: 'p', text: 'In the Fort Worth area, the average last freeze falls in mid to late March, but late cold snaps happen. Scalp too early and you strip off the insulation just as a freeze arrives. Waiting until the lawn shows its first green at the base is a reliable signal: the grass is ready to grow, and the worst of the cold is usually past.' },
      { t: 'blockquote', text: 'The calendar is a guide. The lawn tells you when it’s ready: look for the first green shoots at the base.' },
      { t: 'h2', text: 'How low to go' },
      { t: 'table', head: ['Grass', 'Scalp height', 'Normal summer height'], rows: [['Common or hybrid Bermuda', 'About ½ to 1 inch', '1 to 2 inches'], ['Zoysia', 'Drop one notch from normal', '1 to 2½ inches'], ['St. Augustine', 'Do not scalp', '3 to 4 inches']] },
      { t: 'p', text: 'Lower the deck in steps over two passes rather than all at once, and bag everything. Leaving the debris on the lawn defeats the purpose. Expect a lot of it: a typical front yard can fill several bags.' },
      { t: 'h2', text: 'What to do right after' },
      { t: 'ol', items: ['Leave the fertilizer for now. Feed once the lawn is at least half green, usually mid to late April. Early nitrogen mostly feeds the weeds.', 'Check your pre-emergent timing. If spring pre-emergent hasn’t gone down yet, it should go down around now, before soil temperatures reach the mid-50s for long.', 'Water only if the spring has been very dry. Dormant Bermuda needs little water.', 'Raise the mower back to its normal height as the lawn fills in, then mow weekly so you never cut more than a third of the blade.'] },
      { t: 'h2', text: 'Common mistakes we see' },
      { t: 'ul', items: ['Scalping St. Augustine because the neighbor’s Bermuda was scalped.', 'Scalping in February during a warm spell, then losing ground to an early-March freeze.', 'Skipping the bag, which leaves a layer of debris that blocks the sun.', 'Fertilizing the same weekend as the scalp.'] },
      { t: 'p', text: 'If your Bermuda lawn stays patchy into May after a good scalp, the cause is usually underneath: compacted clay, shade from trees that have grown in, or uneven irrigation coverage. Aeration and a sprinkler-coverage check are the next things to look at.' },
    ],
  },
  {
    slug: 'watering-lawns-fort-worth-summer',
    title: 'Watering a Fort Worth lawn through summer without wasting a drop',
    dek: 'Deep, early and infrequent. Here is how much water a North Texas lawn needs, how to check your sprinklers, and how to work within the city’s watering rules.',
    date: '2026-06-08',
    read: '7 min read',
    tag: 'Summer',
    image: pexels(8143675),
    alt: 'Manicured lawn with a single young tree beside a swimming pool and brick house',
    body: [
      { t: 'p', text: 'July and August decide which lawns survive in North Texas. Heat above 100°F, wind and clay soil that cracks when it dries all pull water out fast. The lawns that stay green are not always the ones that get the most water. They are the ones watered deeply, at the right time, with sprinklers that put the water where it is needed.' },
      { t: 'h2', text: 'How much: about an inch a week' },
      { t: 'p', text: 'Most established warm-season lawns do well on about one inch of water a week in peak summer, rain included. Apply it in one or two deep waterings rather than a little every day. Deep watering trains roots to grow down where the soil stays cooler. Frequent shallow watering keeps them near the surface, where they bake.' },
      { t: 'h2', text: 'The tuna-can test' },
      { t: 'p', text: 'Most people have no idea how much water their system puts down. Put a few empty shallow cans, such as tuna cans or rain gauges, around each zone. Run the zone for 15 minutes and measure the depth in each can.' },
      { t: 'ul', items: ['Multiply that depth to work out how long each zone needs to deliver half an inch, or a full inch.', 'If one can has twice as much as another, coverage is uneven. Look for a clogged nozzle, a tilted head or a head blocked by grass or shrubs.', 'Spray heads and rotor heads put down water at very different rates, so time each zone separately.'] },
      { t: 'h2', text: 'Clay soil: cycle and soak' },
      { t: 'p', text: 'Heavy clay takes water in slowly. If you run a zone for 30 minutes straight, much of it runs down the gutter. Split the run time into two or three short cycles about an hour apart. Each cycle soaks in before the next starts. Most controllers have a cycle-and-soak setting.' },
      { t: 'blockquote', text: 'If water is running down your driveway, you are not watering the lawn. You are watering the street.' },
      { t: 'h2', text: 'When: early morning' },
      { t: 'p', text: 'Water between about 4 and 8 a.m. Less is lost to evaporation and wind, and the grass dries off during the day, which limits fungal disease. Evening watering leaves turf wet overnight, which helps brown patch and other diseases take hold in St. Augustine.' },
      { t: 'h2', text: 'Working within Fort Worth’s rules' },
      { t: 'p', text: 'The City of Fort Worth limits automatic sprinkler watering to assigned days each week and prohibits watering during the hottest part of the day in the warm months. Day assignments and drought stages change, so check the city’s current schedule rather than relying on last year’s. Hand-watering, drip and soaker hoses usually have more flexible rules.' },
      { t: 'h2', text: 'Signs your lawn needs water' },
      { t: 'table', head: ['What you see', 'What it means'], rows: [['Footprints that stay pressed in', 'Grass blades have lost turgor: water on the next allowed day'], ['Blue-gray tint, curled or folded blades', 'Early drought stress'], ['Straw-colored patches in the same spots each year', 'Usually a coverage gap or compacted soil, not too little water overall']] },
      { t: 'h2', text: 'Let it rest if you need to' },
      { t: 'p', text: 'Bermuda can go dormant in a severe drought and recover when rain returns. Giving it about half an inch every two to three weeks keeps the crowns alive without trying to keep it green. St. Augustine is less forgiving, so prioritize water there if you have both.' },
      { t: 'p', text: 'Raising the mowing height, keeping mower blades sharp and keeping a two-to-three-inch layer of mulch in beds all reduce how much water the yard needs. They are small changes, but they help most in August.' },
    ],
  },
];

export const postBySlug = (slug) => posts.find((p) => p.slug === slug);

/* ── The North Texas lawn year (home + services pages) ───────────────────── */
export const lawnYear = [
  { months: 'Jan – Feb', season: 'Dormant', work: ['Leaf and bed tidy-ups', 'Shrub and crape myrtle shaping', 'Spring pre-emergent, late February'] },
  { months: 'Mar', season: 'Wake-up', work: ['Scalp Bermuda after the last hard freeze', 'Spring cleanup', 'Weekly mowing resumes'] },
  { months: 'Apr – May', season: 'Green-up', work: ['First feeding once the lawn is half green', 'Mulch refresh and spring color', 'Aeration window opens'] },
  { months: 'Jun – Aug', season: 'Heat', work: ['Mower raised a notch', 'Lighter summer feeding', 'Sprinkler coverage checks'] },
  { months: 'Sep – Oct', season: 'Recovery', work: ['Fall pre-emergent', 'Fall feeding', 'Fall color in beds'] },
  { months: 'Nov – Dec', season: 'Wind-down', work: ['Leaf removal passes', 'Every-other-week service', 'Freeze prep for beds'] },
];
