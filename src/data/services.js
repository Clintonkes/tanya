import { pexels } from '@/lib/img';

/**
 * Services offered by Tanya M LLC. Each one renders a card on /services and a
 * full page at /services/:slug. `icon` is a lucide-react icon name resolved in
 * src/components/icons.js.
 */
export const services = [
  {
    slug: 'mowing-edging',
    no: '01',
    name: 'Mowing & edging',
    short: 'Mowing',
    icon: 'Scissors',
    lede: 'A weekly cut at the right height for your grass, with every edge, walk and bed line finished by hand.',
    summary:
      'Bermuda, St. Augustine and Zoysia each want a different height. We set the deck for the grass you have, change direction every visit, and finish edges, string-trimming and blow-off before the truck leaves.',
    image: { src: pexels(280222), alt: 'Freshly mown front lawn with crisp, even stripes in front of a white house' },
    detailImage: { src: pexels(4162011), alt: 'Red walk-behind mower resting on a dense, freshly cut lawn' },
    cadence: 'Weekly in growing season (roughly March to November), every other week through winter dormancy',
    includes: [
      'Mowing at the correct height for your turf type, never removing more than a third of the blade',
      'Alternating mow pattern so the turf stands up and ruts never form',
      'Hard edging along drives, walks and curbs; soft edging along beds',
      'String-trimming around fences, trees, AC pads and utility boxes',
      'Blowing clippings off every hard surface, porch and patio',
      'Notes left after the visit if we spot disease, grubs, dry spots or a broken head',
    ],
    details: [
      {
        title: 'Heights that fit North Texas turf',
        body: 'Bermuda is cut low and often, around 1 to 2 inches, so it spreads thick. St. Augustine stays tall, about 3 to 4 inches, to shade its own roots and crowd out weeds. Zoysia sits in between. During July and August heat we raise the deck so the lawn holds moisture.',
      },
      {
        title: 'Sharp blades, every week',
        body: 'Dull blades tear grass and leave brown, frayed tips that invite disease. Blades are sharpened on a set schedule so every cut is clean.',
      },
      {
        title: 'Same crew, same day',
        body: 'You get a regular service day and, wherever possible, the same crew. They learn where the dog stays, which gate sticks and where the sprinkler heads are.',
      },
    ],
    goodFor: ['Busy households who want the yard handled, start to finish', 'HOA communities with appearance standards', 'Rental and listing properties that need to show well'],
  },
  {
    slug: 'fertilization-programs',
    no: '02',
    name: 'Fertilization programs',
    short: 'Fertilization',
    icon: 'Sprout',
    lede: 'A season-long feeding plan timed to North Texas green-up, summer heat and fall recovery.',
    summary:
      'Warm-season grass feeds best once it has fully greened up, not on the first warm weekend in March. We build a round-by-round plan for your lawn, keep the timing tight and adjust it when the weather does something unusual.',
    image: { src: pexels(5231239), alt: 'Hand holding a small square of fresh turf over a green lawn' },
    detailImage: { src: pexels(6728926), alt: 'Low view of a mower crossing sunlit grass, the operator’s legs and boots in frame' },
    cadence: 'Five to six scheduled rounds a year, each confirmed with you before we arrive',
    includes: [
      'A walk-through to identify grass type, soil, shade and problem areas',
      'Slow-release fertilizer rounds timed to soil temperature and growth',
      'Pre-emergent timing in late winter and early fall to get ahead of seasonal weeds*',
      'Spot treatment of broadleaf weeds as they appear*',
      'Optional soil test with a written summary of what your soil needs',
      'A short note after every round: what went down, and what to water',
    ],
    details: [
      {
        title: 'Timed to your grass, not the calendar',
        body: 'Feeding Bermuda or St. Augustine before it fully greens up mostly feeds the weeds. Our first nitrogen round waits for active growth, usually mid-spring, and summer rounds are lighter so heat-stressed turf is not pushed too hard.',
      },
      {
        title: 'Built around Fort Worth soil',
        body: 'Much of northwest Fort Worth sits on alkaline clay over limestone. That changes how nutrients like iron behave, which is why many lawns here yellow even when they are fed. A soil test shows what is actually missing.',
      },
      {
        title: 'Licensed where it matters',
        body: '*In Texas, applying weed-control products for hire requires Texas Department of Agriculture licensing. Herbicide and pre-emergent work is carried out under the applicable license, and we can show it to you on request. [Owner to confirm license details.]',
      },
    ],
    goodFor: ['Thin or patchy lawns that need rebuilding', 'Homeowners tired of guessing what to put down and when', 'New-build lawns on poor fill soil'],
  },
  {
    slug: 'aeration-topdressing',
    no: '03',
    name: 'Aeration & top-dressing',
    short: 'Aeration',
    icon: 'CircleDot',
    lede: 'Core aeration that opens up compacted clay so water and roots can get down where they need to be.',
    summary:
      'Clay soils pack hard under foot traffic, mowers and summer drought. Pulling cores relieves that compaction. A thin layer of screened compost afterwards feeds soil life and evens out low spots.',
    image: { src: pexels(1301856), alt: 'Trowel lifting a scoop of dark, crumbly soil above a planted garden bed' },
    detailImage: { src: pexels(8143675), alt: 'Manicured lawn with a single young tree beside a swimming pool and brick house' },
    cadence: 'Once a year for most lawns, in late spring or early summer while warm-season grass is actively growing',
    includes: [
      'Sprinkler heads, cable lines and invisible-fence wires flagged before we start',
      'Core aeration with a double pass on heavy-traffic and compacted areas',
      'Cores left to break down and return to the surface',
      'Optional top-dressing with screened compost, raked into the holes',
      'Optional leveling of low spots and settled trenches',
      'Watering guidance for the two weeks after',
    ],
    details: [
      {
        title: 'Why timing matters here',
        body: 'Warm-season grasses recover fastest when they are growing hard. Aerating Bermuda or St. Augustine in late spring lets it fill the holes within weeks. Aerating dormant grass in winter mostly helps weeds.',
      },
      {
        title: 'Cores, not spikes',
        body: 'Spike aerators push soil sideways and can make compaction worse. A core aerator pulls out plugs of soil so the ground can breathe.',
      },
      {
        title: 'Top-dressing done lightly',
        body: 'A quarter inch or less of compost is enough. Heavier layers smother the grass. Done once a year, it slowly improves heavy clay without disturbing the lawn.',
      },
    ],
    goodFor: ['Lawns where water runs off instead of soaking in', 'Yards with kids, dogs or heavy foot traffic', 'Thin turf that will not thicken no matter how it is fed'],
  },
  {
    slug: 'shrub-hedge-trimming',
    no: '04',
    name: 'Shrub & hedge trimming',
    short: 'Shrubs',
    icon: 'TreeDeciduous',
    lede: 'Hand-finished shaping for hedges, foundation shrubs and small ornamental trees, pruned in the right season.',
    summary:
      'Indian hawthorn, boxwood, dwarf yaupon, Texas sage and crape myrtles all want different treatment. We shape for health first, keep shrubs off the siding and windows, and haul every clipping away.',
    image: { src: pexels(38936349), alt: 'Gardener in workwear shaping a dense green hedge with long-handled shears' },
    detailImage: { src: pexels(38936344), alt: 'Hands guiding orange-handled hedge shears across a flat-topped hedge' },
    cadence: 'Two to four visits a year depending on plant and growth, or added to weekly service',
    includes: [
      'Formal shearing of hedges with a slightly wider base so the bottom keeps its leaves',
      'Natural-form pruning for flowering shrubs, timed so you do not lose next year’s blooms',
      'Crape myrtle pruning that removes crossing and dead wood. We never top them.',
      'Clearance pruning off roofs, siding, windows, AC units and walkways',
      'Removal of dead, diseased and storm-damaged growth',
      'All clippings bagged and hauled away',
    ],
    details: [
      {
        title: 'No “crape murder”',
        body: 'Lopping crape myrtles back to stubs each winter leaves knobby, weak growth. We thin and shape them instead, so they keep their natural form and still flower well.',
      },
      {
        title: 'Pruning by the calendar',
        body: 'Spring bloomers are pruned right after they flower. Summer bloomers and evergreens are pruned in late winter. Heavy cuts are avoided in the worst of summer heat and just before a freeze.',
      },
      {
        title: 'Lines you can see from the street',
        body: 'Hedges are cut to a string line where the design calls for it, and finished by hand so the faces stay even.',
      },
    ],
    goodFor: ['Overgrown foundation plantings', 'Privacy hedges along fences', 'Homes getting ready to list'],
  },
  {
    slug: 'flower-beds-mulch',
    no: '05',
    name: 'Flower beds & mulch',
    short: 'Beds & mulch',
    icon: 'Flower2',
    lede: 'Clean beds, crisp edges and fresh mulch, plus seasonal color that can handle a Texas summer.',
    summary:
      'Mulch holds moisture, keeps roots cooler and slows weeds. We weed and edge beds, lay mulch at the right depth, keep it off stems and trunks, and plant seasonal color suited to the light each bed gets.',
    image: { src: pexels(7728082), alt: 'Gloved hands firming soil around young plants set into a freshly prepared bed' },
    detailImage: { src: pexels(186077), alt: 'Two-storey house at dusk with a lawn and planted foundation beds lit by porch lights' },
    cadence: 'Mulch once or twice a year, with bed weeding monthly or added to weekly service',
    includes: [
      'Hand-weeding and removal of root runners from beds',
      'A crisp spade-cut bed edge where beds meet lawn',
      'Mulch laid 2 to 3 inches deep, pulled back from stems and trunks',
      'Mulch choices: shredded hardwood, cedar or native blend',
      'Seasonal color: hardy summer annuals, plus fall and winter plantings',
      'Small bed redesigns using drought-tolerant and Texas-adapted plants',
    ],
    details: [
      {
        title: 'The right depth, kept off the stems',
        body: 'Two to three inches of mulch cools the soil and saves water. Mulch piled against trunks traps moisture and invites rot and insects, so we keep a clear ring around every stem.',
      },
      {
        title: 'Plants that suit the bed',
        body: 'Lantana, salvia, Gulf muhly and other well-adapted plants handle west-facing beds. Shadier spots get plants that like shade. Each bed is planted for the sun and water it actually gets.',
      },
      {
        title: 'Edges that stay put',
        body: 'A spade-cut edge stops Bermuda from creeping into beds. We recut it at each mulch visit and keep it clean as part of weekly service.',
      },
    ],
    goodFor: ['Front beds that set the tone for the house', 'Beds that are more weeds than plants', 'Homeowners cutting down on water use'],
  },
  {
    slug: 'seasonal-cleanups',
    no: '06',
    name: 'Seasonal cleanups',
    short: 'Cleanups',
    icon: 'Leaf',
    lede: 'Spring scalping, fall leaf removal and storm cleanup that reset the whole property in a single visit.',
    summary:
      'North Texas yards take a beating: hard freezes, spring hail, summer wind and oak leaves in late fall. A cleanup visit clears debris, cuts back dead growth and readies the lawn for the next season.',
    image: { src: pexels(9620215), alt: 'Worker in a red jacket using a backpack blower to clear fallen leaves from a yard' },
    detailImage: { src: pexels(20805905), alt: 'Leaves flying from a blower as a worker clears a wooded garden' },
    cadence: 'Spring (late February to March), fall (November to December), and on call after storms',
    includes: [
      'Spring scalping of Bermuda lawns once the risk of a hard freeze has passed',
      'Cutting back ornamental grasses and freeze-damaged perennials',
      'Fall leaf removal from lawns, beds and gutter run-outs',
      'Storm debris pickup: broken limbs, hail-stripped leaves, wind-blown trash',
      'Bed clear-out and a fresh edge',
      'Everything hauled off-site. No piles left at the curb.',
    ],
    details: [
      {
        title: 'Scalping, done at the right moment',
        body: 'Taking dormant Bermuda down low in early spring clears the brown thatch so sunlight reaches the soil and the lawn greens up faster. Do it too early and a late freeze can set it back. St. Augustine is never scalped.',
      },
      {
        title: 'After a freeze',
        body: 'After a hard freeze, we wait until new growth shows before cutting back damaged shrubs and perennials. Pruning too early can remove live wood.',
      },
      {
        title: 'One visit, whole property',
        body: 'Cleanups cover lawn, beds, hard surfaces and fence lines together. You get one invoice and the property is ready for the season.',
      },
    ],
    goodFor: ['Getting a lawn ready for spring green-up', 'Big oaks and heavy fall leaf drop', 'Yards hit by hail or wind'],
  },
];

export const getService = (slug) => services.find((s) => s.slug === slug);
