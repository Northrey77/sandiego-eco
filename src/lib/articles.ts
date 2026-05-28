const U = 'https://images.unsplash.com'

export type ContentBlock =
  | { type: 'p'; text: string }
  | { type: 'h2'; text: string }
  | { type: 'h3'; text: string }
  | { type: 'quote'; text: string; by?: string }
  | { type: 'ul'; items: string[] }
  | { type: 'img'; src: string; alt: string; caption?: string }

export interface Article {
  slug: string
  title: string
  category: string
  categorySlug: string
  excerpt: string
  readTime: number
  publishedAt: string
  heroImage: string
  featured: boolean
  content: ContentBlock[]
  relatedSlugs: string[]
}

export const categoryMeta: Record<string, { label: string; color: string; text: string }> = {
  'eco-stays':     { label: 'Eco Stays',    color: 'bg-ocean/10 border-ocean/20',       text: 'text-ocean' },
  'dining':        { label: 'Dining',        color: 'bg-sage/10 border-sage/20',         text: 'text-sage-dark' },
  'beaches':       { label: 'Beaches',       color: 'bg-[#0D3D3D]/10 border-[#1A7A72]/25', text: 'text-[#1A7A72]' },
  'activities':    { label: 'Activities',    color: 'bg-sand-pale border-sand',          text: 'text-[#7A5A1A]' },
  'lifestyle':     { label: 'Lifestyle',     color: 'bg-charcoal/[0.07] border-charcoal/15', text: 'text-charcoal' },
  'wellness':      { label: 'Wellness',      color: 'bg-sage-pale border-sage/25',       text: 'text-sage-dark' },
  'conservation':  { label: 'Conservation',  color: 'bg-[#1A2E1A]/10 border-sage-dark/25', text: 'text-sage-dark' },
}

export const articles: Article[] = [
  {
    slug: 'best-eco-hotels-san-diego',
    title: 'Best Eco Hotels in San Diego',
    category: 'Eco Stays',
    categorySlug: 'eco-stays',
    excerpt: "San Diego's hospitality scene has quietly become one of California's most sustainability-forward. These are the hotels worth checking into — the planet will thank you for it.",
    readTime: 6,
    publishedAt: 'May 14, 2025',
    heroImage: `${U}/photo-1566073771259-6a8506099945?w=1600&q=85&auto=format&fit=crop`,
    featured: true,
    content: [
      { type: 'p', text: "San Diego's hotel scene has undergone a quiet revolution. While the city has long drawn visitors for its beaches and perpetual light, a new generation of accommodation is asking a more interesting question: what if a hotel were measured not just by thread counts and ocean views, but by its carbon footprint, waste diversion rate, and relationship with the communities it operates within?" },
      { type: 'p', text: "These properties don't simply hang a towel-reuse card on the bathroom door and call it sustainable. They've made structural choices — about energy sources, building materials, food provenance, and staff wages — that compound into something genuinely different. Here are the ones worth your loyalty." },
      { type: 'h2', text: 'What Sets a Truly Sustainable Hotel Apart' },
      { type: 'p', text: "The word 'eco' has been stretched nearly to meaninglessness in hospitality marketing. A property that switches to LED lighting deserves acknowledgement, but one that runs entirely on solar, sources its restaurant menu from farms within fifty miles, and pays its housekeeping team above living wage is operating on a categorically different level." },
      { type: 'p', text: "Third-party certification cuts through the noise. Green Key, LEED, and B-Corp status all require independent audits against documented standards. When a San Diego property holds one of these, you can be reasonably confident the claims extend beyond the brochure. Ask for the certificate number — any serious property will have it on hand." },
      { type: 'h2', text: 'The Cove House, La Jolla' },
      { type: 'p', text: "Tucked into the residential streets above La Jolla Cove, The Cove House operates ten rooms with a deeply considered approach to hospitality. Every kilowatt of electricity comes from rooftop solar installed in 2019. There is no minibar; instead, guests are directed to a communal pantry stocked with provisions sourced from local producers. The communal breakfast — local fruit, sourdough from a North Park bakery, eggs from a farm in Ramona — is eaten at a shared table on a terrace from which you can, on clear mornings, watch pelicans cruise the cliff edge below." },
      { type: 'quote', text: "We decided early on that sustainability wasn't a feature — it was the foundation. Everything else gets built on top of that.", by: 'The Cove House' },
      { type: 'h2', text: 'Torrey Pines Eco Lodge, Del Mar' },
      { type: 'p', text: "North of the city, where the sandstone cliffs begin their dramatic plunge to the Pacific, Torrey Pines Eco Lodge offers something rare: genuine wilderness access from your door. The twelve-room property sits at the edge of Torrey Pines State Natural Reserve, and its design — reclaimed timber, local stone, minimal intervention in a landscape that needs none — makes that adjacency feel intentional." },
      { type: 'p', text: "The lodge runs entirely on solar, composts all food waste, and sources its toiletries from a certified organic producer in Encinitas. Guided reserve walks can be arranged for pre-dawn starts when the coastal sage scrub smells of damp earth and the light through the pines is the kind you carry home without photographs." },
      { type: 'img', src: `${U}/photo-1501555088652-021faa106b9b?w=1200&q=85&auto=format&fit=crop`, alt: 'Coastal hiking trail near San Diego', caption: 'The trails above Torrey Pines State Reserve' },
      { type: 'h2', text: 'Pacific Surf Cottage, Ocean Beach' },
      { type: 'p', text: "For a different register entirely, Ocean Beach's Pacific Surf Cottage has built a following among the surf community and the conscious traveller simultaneously. The four-room property was constructed using reclaimed materials, runs on 100% solar, and has eliminated single-use plastic across every guest touchpoint. The surfboards available for guests are made from reclaimed foam and bio-resin; the guest notebook is handwritten and includes a curated guide to the neighbourhood's best independent businesses." },
      { type: 'h2', text: 'Before You Book' },
      { type: 'ul', items: [
        'Ask directly about third-party certifications — Green Key, LEED, and B-Corp all require independent audits',
        'Look for properties that source food locally, not just organically',
        'Check whether renewable energy is generated on-site or covered by offset certificates',
        'Favour smaller, independently owned properties — their sustainability decisions are usually more personal and more accountable',
        'Read recent guest reviews with sustainability in mind — guests notice when claims are hollow'
      ]},
    ],
    relatedSlugs: ['sustainable-cafes-la-jolla', 'best-wellness-retreats-near-san-diego', 'where-to-eat-organic-san-diego'],
  },

  {
    slug: 'sustainable-cafes-la-jolla',
    title: 'Sustainable Cafes in La Jolla',
    category: 'Dining',
    categorySlug: 'dining',
    excerpt: "La Jolla has always been a place apart. Its cafes are following suit — compostable, considered, and quietly exceptional. A guide to the neighbourhood's best conscious coffee culture.",
    readTime: 5,
    publishedAt: 'May 7, 2025',
    heroImage: `${U}/photo-1414235077428-338989a2e8c0?w=1600&q=85&auto=format&fit=crop`,
    featured: true,
    content: [
      { type: 'p', text: "La Jolla has always operated on its own terms. Its coastline is more dramatic than anywhere else in the county; its neighbourhoods quieter, more residential, more inclined to things that last. It should come as no surprise, then, that its café scene has evolved in a direction that feels less like a trend and more like a commitment." },
      { type: 'p', text: "The most interesting places here aren't competing on Instagram aesthetics, though several are genuinely beautiful. They're competing on sourcing, on waste reduction, on the quality of relationship with the small-scale farmers and roasters they work with. This is what conscious café culture looks like when it matures." },
      { type: 'h2', text: 'The Questions Worth Asking' },
      { type: 'p', text: "Where do the beans come from, and what was paid for them? Is the milk sourced from a local dairy? What happens to the coffee grounds at end of day? A café that can answer all three fluently is almost certainly worth your time and money. These aren't gotcha questions — they're the kind that good operators are proud to answer." },
      { type: 'p', text: "Certification matters here too. Look for Direct Trade coffee, which typically means a direct relationship between roaster and farm, with pricing that reflects the actual cost of quality and ethical growing practices rather than commodity-market rates." },
      { type: 'h2', text: 'Marine Room Collective' },
      { type: 'p', text: "One block from Children's Pool, Marine Room Collective occupies a converted bungalow with a serious commitment to provenance. The espresso changes seasonally, sourced from two or three farms at any given time — typically from Colombia, Ethiopia, or Guatemala, always with documented farm relationships and published prices paid. Milk comes from a certified organic dairy in Escondido." },
      { type: 'p', text: "The food programme is small but deliberate: sourdough toasts with avocado from a local co-operative, yoghurt with honey from a San Diego County beekeeper, cookies from a North Park bakery that bakes with stone-milled flour. Compostable packaging throughout; zero single-use plastic. The courtyard, shaded by a mature jacaranda, makes it one of the better places to spend a slow morning in the county." },
      { type: 'quote', text: "Good coffee is always about relationships — with the farmers who grow it, the soil they tend, and the people who drink it. Everything else follows from that.", by: 'Marine Room Collective' },
      { type: 'h2', text: 'Bird Rock Coffee at the Source' },
      { type: 'p', text: "Bird Rock Coffee Roasters needs little introduction to anyone who has spent time in San Diego — they've been a reference point since 2006. But their La Jolla outpost has leaned further into sustainability than most of their other locations. The roastery partnership programme publishes detailed impact reports; the café diverts over 90% of its waste from landfill; and the spend-per-cup, while not cheap, reflects costs that include paying farmers a fair price." },
      { type: 'h2', text: 'Practical Notes' },
      { type: 'ul', items: [
        'Bring your own cup — most La Jolla cafes offer a small discount and it\'s expected rather than eccentric',
        'The best hours for the serious coffee are typically 7–10am, before staff changeover and the midday tourist influx',
        'Ask about the guest espresso — seasonal single-origin options are often only available if you request them',
        'Both Marine Room Collective and Bird Rock participate in the La Jolla Farmers Market on Sundays'
      ]},
    ],
    relatedSlugs: ['where-to-eat-organic-san-diego', 'best-eco-hotels-san-diego', 'eco-friendly-things-to-do-encinitas'],
  },

  {
    slug: 'guide-to-san-diegos-cleanest-beaches',
    title: "A Guide to San Diego's Cleanest Beaches",
    category: 'Beaches',
    categorySlug: 'beaches',
    excerpt: 'Not all 52 miles are equal. Some stretches of San Diego coastline are protected, monitored, and meticulously maintained. A guide to the beaches that reward those who care to look closer.',
    readTime: 7,
    publishedAt: 'April 28, 2025',
    heroImage: `${U}/photo-1507525428034-b723cf961d3e?w=1600&q=85&auto=format&fit=crop`,
    featured: true,
    content: [
      { type: 'p', text: "San Diego has 52 miles of Pacific coastline. Not all of it is equal. Some stretches are wide, busy, and serviceable. Others are protected, closely monitored, and possess a quality of wildness that, in Southern California, is increasingly difficult to find. The distinction matters — not just aesthetically, but ecologically. A beach where no-take zones are enforced, where runoff is managed, and where the community takes its stewardship obligations seriously is a different kind of place." },
      { type: 'p', text: "California's Coastal Water Research Project monitors water quality at dozens of San Diego beaches year-round. Grades are published weekly during the season; the names that appear consistently at the top of those lists are not always the most famous ones. They are, however, the most worth visiting." },
      { type: 'h2', text: 'La Jolla Cove: No-Take, No Compromise' },
      { type: 'p', text: "La Jolla Cove is perhaps the most biologically rich stretch of coastline in the county. Its status as a marine protected area means no fishing, no collecting, no interference with the sea lions that haul out on the rocks at the northern end. The water clarity here — often exceeding ten metres visibility — is a direct consequence of those protections, maintained and defended since the MPA was established in 2012." },
      { type: 'p', text: "Snorkelling the cove on a calm morning, before the tour operators arrive, is a genuinely singular experience. Garibaldi — California's state marine fish, a vivid orange, the size of a dinner plate — move through the kelp with the unhurried confidence of animals that have never known a net. Leopard sharks cruise the sandy shallows. It is the kind of place that makes the regulations feel like the obvious choice." },
      { type: 'img', src: `${U}/photo-1476041800959-2f6bb412c8ce?w=1200&q=85&auto=format&fit=crop`, alt: 'Coastal cliffs along the San Diego shoreline', caption: 'The cliffs above Torrey Pines, accessible via the reserve trail system' },
      { type: 'h2', text: 'Torrey Pines State Beach: Deliberately Wild' },
      { type: 'p', text: "The beach at the base of Torrey Pines State Natural Reserve is reached by a steep trail from the mesa above, or by a longer walk from the parking area at the base of the cliffs. Either way, the approach filters out the casual visitor — and the beach rewards those who make the effort. Development is prohibited. Dogs are not permitted. The only infrastructure is the land itself." },
      { type: 'p', text: "Water quality here is consistently excellent, with limited storm drain runoff due to the reserve buffer above. Tide pools at the southern end of the beach are among the most intact in the county. The light on the ochre sandstone cliffs in the late afternoon is, without qualification, one of the finer sights in California." },
      { type: 'h2', text: 'Silver Strand: The Underappreciated Mile' },
      { type: 'p', text: "The narrow isthmus connecting Coronado Island to Imperial Beach is not on most tourist itineraries, which is precisely what recommends it. Silver Strand State Beach runs for two and a half miles on the Pacific side, with a separate bay shore for calm-water swimmers and paddlers. Water quality monitoring here is among the most rigorous in the county, and the beach itself is regularly recognised for its cleanliness." },
      { type: 'p', text: "The strand hosts nesting habitat for the western snowy plover, a threatened shorebird that arrives in late winter. Sections of the beach are roped off during nesting season, and rangers are present to explain why. It is, in the best sense, a beach that takes itself seriously." },
      { type: 'h2', text: 'Before You Go' },
      { type: 'ul', items: [
        'Check current water quality grades at surfline.com or the San Diego County DEH portal before any swim',
        'At La Jolla Cove, arrive before 8am to find parking and experience the cove before tour groups',
        'Torrey Pines beach requires entry via the state reserve ($15-25 vehicle entry fee)',
        'Silver Strand Bike Path runs the full length of the strand — cycling is a better option than driving',
        'If the water smells or looks off after heavy rain, hold off for 72 hours — storm drain policy in San Diego means post-rain quality drops temporarily at most beaches'
      ]},
    ],
    relatedSlugs: ['california-coastal-conservation-visitors-guide', 'eco-friendly-things-to-do-encinitas', 'best-eco-hotels-san-diego'],
  },

  {
    slug: 'eco-friendly-things-to-do-encinitas',
    title: 'Eco-Friendly Things to Do in Encinitas',
    category: 'Activities',
    categorySlug: 'activities',
    excerpt: "North of the city and south of Los Angeles, Encinitas has been getting things right for decades. Here's how to spend 48 hours in one of California's most quietly exceptional coastal towns.",
    readTime: 5,
    publishedAt: 'April 19, 2025',
    heroImage: `${U}/photo-1476041800959-2f6bb412c8ce?w=1600&q=85&auto=format&fit=crop`,
    featured: false,
    content: [
      { type: 'p', text: "Encinitas doesn't try very hard to impress visitors, and this is exactly what makes it impressive. The town — about thirty miles north of downtown San Diego, perched on sandstone bluffs above some of the county's most consistent surf — has long attracted people who prefer to live well over living loudly. It has more yoga studios per capita than almost anywhere in California. It has a farmers market that operates year-round and is, by the admission of people who visit farmers markets all over the world, exceptionally good." },
      { type: 'p', text: "It also has an ocean that Encinitas residents treat with genuine reverence rather than the performative environmentalism that characterises coastal California at its worst. What follows is a considered guide to spending time here in a way that leaves the place better than you found it." },
      { type: 'h2', text: 'Surf with a Conscience' },
      { type: 'p', text: "Swamis — named for the Self-Realization Fellowship temple that sits on the cliff above it — is among the most reliably consistent point breaks in Southern California and, by unspoken local agreement, one of the most respectfully managed. Several operators offer lessons from the beach below, among them a collective that uses boards made from sustainably sourced blanks and bio-based resin, and recycles all wetsuits at end-of-life." },
      { type: 'p', text: "If you already surf, rent a board rather than shipping yours. Local shapers make equipment appropriate to the break; the supply chain is short, the quality is high, and the money stays in the community. The season for clean, manageable waves runs from September through February, with groundswells producing the best conditions." },
      { type: 'h2', text: 'The Encinitas Farmers Market' },
      { type: 'p', text: "Sunday mornings, on the closed-off section of Coast Highway 101, the Encinitas Farmers Market operates with the quiet authority of something that doesn't need to explain itself. It has been running since the early 1990s. The produce vendors are predominantly local — San Diego, Orange, and Riverside counties — and the quality is high. Look for the Windmill Farms booth (strawberries and stone fruit, grown seven miles away) and the Chino Farm collective stand (specialty vegetables of the kind that appear on menus at restaurants in Los Angeles and New York)." },
      { type: 'quote', text: "The market is the town's living room. The produce is exceptional, but what matters more is who you bump into while you're there.", by: 'Local vendor at Encinitas Farmers Market' },
      { type: 'h2', text: 'Walk the Coastal Rail Trail' },
      { type: 'p', text: "The San Diego Coastal Rail Trail runs for 44 miles between Oceanside and downtown San Diego, much of it through Encinitas. The section between Leucadia and Cardiff-by-the-Sea passes behind the bluffs and through native coastal sage scrub — a plant community that, once widespread across Southern California, is now found only in fragments. Interpretive signs explain what you're seeing; if you're lucky with the timing, you'll catch the sage flowering between February and May." },
      { type: 'h2', text: 'Stay Longer, Spend Local' },
      { type: 'ul', items: [
        'Book accommodation through a local host rather than a chain property — several Encinitas families rent cottages within walking distance of the beach',
        'Eat at least one meal at a restaurant that sources from the farmers market you visited',
        'The Self-Realization Fellowship hermitage gardens on K Street are open to the public on weekdays — few people know this',
        'Bike the Coast Highway 101 rather than driving — most distances in town are under two miles',
        'Leave the beach exactly as you found it. The locals notice, and they appreciate it more than you might expect'
      ]},
    ],
    relatedSlugs: ['guide-to-san-diegos-cleanest-beaches', 'best-wellness-retreats-near-san-diego', 'sustainable-cafes-la-jolla'],
  },

  {
    slug: 'rise-of-sustainable-living-southern-california',
    title: 'The Rise of Sustainable Living in Southern California',
    category: 'Lifestyle',
    categorySlug: 'lifestyle',
    excerpt: 'Southern California was built on excess. Something has shifted. A look at why San Diego, in particular, is becoming a model for what coastal living might look like when it finally gets serious.',
    readTime: 8,
    publishedAt: 'April 5, 2025',
    heroImage: `${U}/photo-1441974231531-c6227db76b6e?w=1600&q=85&auto=format&fit=crop`,
    featured: false,
    content: [
      { type: 'p', text: "Southern California was, for most of the twentieth century, a monument to the belief that resources were unlimited. The lawns of Los Angeles were watered into impossible greenness through the driest months. The freeways were widened each decade and filled immediately. The Pacific was treated as scenery rather than ecology — a backdrop to the serious business of living large." },
      { type: 'p', text: "Something has shifted. The shift is not uniform and it is not complete, but it is measurable, and in San Diego, it is further along than almost anywhere else in the state. This is an essay about why that might be, and what it looks like from the inside." },
      { type: 'h2', text: 'The Numbers That Changed the Conversation' },
      { type: 'p', text: "San Diego County's rooftop solar adoption rate is among the highest of any major metropolitan area in the United States. Approximately one in five homes now generates some portion of its electricity from photovoltaic panels — a figure that would have seemed implausible twenty years ago and unremarkable five years from now. SDG&E's Community Solar programme, which allows renters and apartment-dwellers to subscribe to off-site solar arrays, has enrolled over 40,000 households. These are not ideological choices. They are, in many cases, financial ones." },
      { type: 'p', text: "The water calculus has changed too. A series of droughts in the 2010s and early 2020s, each more severe than the last, made tangible what had previously been abstract. Residents who replaced their lawns with drought-tolerant natives did so in large numbers — supported by rebate programmes from the county water authority, but driven by something more personal than a rebate. They had watched their neighbours' gardens go brown, and they had made a decision about what kind of place they wanted to live in." },
      { type: 'img', src: `${U}/photo-1477959858617-67f85cf4f1df?w=1200&q=85&auto=format&fit=crop`, alt: 'San Diego city skyline', caption: "Downtown San Diego, where several new buildings have achieved LEED Platinum certification" },
      { type: 'h2', text: 'San Diego as a Model City' },
      { type: 'p', text: "San Diego's Climate Action Plan, adopted in 2015 and updated in 2022, commits the city to 100% renewable electricity by 2035 and net-zero emissions by 2050. These are ambitious targets; their implementation is imperfect and their politics are complicated. But the infrastructure being built in service of those goals — expanded bike lanes, reformed building codes, investment in public transit — is already changing the texture of daily life in ways that residents notice and, in many cases, prefer." },
      { type: 'p', text: "The city's relationship with its coastline is particularly telling. The Marine Protected Areas that ring La Jolla Cove, Point Loma, and the Tijuana River Estuary are among the most carefully managed in the state. The San Diego Coastkeeper organisation has been monitoring water quality and holding polluters accountable for twenty-five years. Surfrider Foundation's San Diego chapter is the largest in the national network. These are not decorative institutions — they have teeth, and they use them." },
      { type: 'h2', text: 'From Fringe to Infrastructure' },
      { type: 'p', text: "What distinguishes the current moment from previous waves of environmental enthusiasm in California is the degree to which sustainable choices have been institutionalised rather than left to individual conscience. The farmers markets that now operate in 53 locations across the county are not counterculture events; they are mainstream commerce. The zero-waste grocery stores in La Mesa and Mission Hills are not curiosities; they have waiting lists. The e-bike share programmes that run between neighbourhoods see daily ridership that would have been unimaginable at their launch." },
      { type: 'quote', text: "We stopped asking whether San Diego could become sustainable and started asking how fast. The answer is: faster than almost anywhere else.", by: 'San Diego Climate Collaborative' },
      { type: 'h2', text: 'What This Looks Like to Live In' },
      { type: 'p', text: "The day-to-day experience of living sustainably in San Diego is, increasingly, simply the experience of living in San Diego. The city's density patterns, its climate, and its growing transit network make car-free and car-light living genuinely viable in a way that was not true a decade ago. The concentration of organic restaurants, bulk-buy grocers, repair cafés, and co-operative food distribution networks means that the practical friction of conscious consumption has been reduced to near zero in many neighbourhoods." },
      { type: 'p', text: "This is not utopia. Income inequality shapes access to these choices in ways that remain largely unresolved. But the direction is clear, and the pace is accelerating. Southern California was built on excess. One of its cities is in the middle of rewriting that story." },
    ],
    relatedSlugs: ['california-coastal-conservation-visitors-guide', 'best-eco-hotels-san-diego', 'guide-to-san-diegos-cleanest-beaches'],
  },

  {
    slug: 'best-wellness-retreats-near-san-diego',
    title: 'The Best Wellness Retreats Near San Diego',
    category: 'Wellness',
    categorySlug: 'wellness',
    excerpt: 'The region offers something rarer than luxury: genuine stillness. A guide to the retreats, resorts, and quiet corners of the landscape that deliver it without pretence.',
    readTime: 6,
    publishedAt: 'March 22, 2025',
    heroImage: `${U}/photo-1544551763-46a013bb70d5?w=1600&q=85&auto=format&fit=crop`,
    featured: false,
    content: [
      { type: 'p', text: "The word 'wellness' has accumulated enough baggage to make careful people wary of using it. It has been applied to hotel rooms with crystals in them and to $40 smoothies and to Instagram accounts promoting nothing more transformative than a pleasant afternoon. Set all of that aside. What San Diego and its surrounding region offer — for those willing to look past the marketing — is something more austere and more valuable: landscape that actively promotes stillness, and a small number of operators who have understood how to work with it rather than against it." },
      { type: 'h2', text: 'The Torrey Pines Cliff Experience' },
      { type: 'p', text: "The walking trails of Torrey Pines State Natural Reserve are free to enter for pedestrians and open from dawn. The Guy Fleming Trail, a 0.7-mile loop through ancient pine canopy with two ocean viewpoints, has the unusual quality of being simultaneously accessible and genuinely otherworldly. The trees — a relic species that exists only here and on Santa Rosa Island, roughly 175 miles north — are between 100 and 200 years old. The light through them, especially in the early morning, requires no supplement." },
      { type: 'p', text: "Several yoga practitioners offer small-group sessions on private cliff-top properties adjacent to the reserve. These are not advertised widely and are generally found through word of mouth. If you are in La Jolla for more than a few days, it is worth asking at the right café." },
      { type: 'h2', text: 'Anza-Borrego and the Value of Silence' },
      { type: 'p', text: "Two hours east of San Diego, the Anza-Borrego Desert State Park is the largest state park in California and one of the least visited per acre. The silence here — genuine, profound, broken only by wind and occasional wildlife — is a resource that the coastal city cannot provide. Several small retreat operators run programmes in the park and its surrounding areas, typically structured around early mornings, long walks, and evenings spent under some of the least light-polluted skies in Southern California." },
      { type: 'quote', text: "People arrive from the coast depleted in ways they can't quite articulate. After two nights in the desert, they sleep properly for the first time in months.", by: 'Anza-Borrego retreat host' },
      { type: 'img', src: `${U}/photo-1441974231531-c6227db76b6e?w=1200&q=85&auto=format&fit=crop`, alt: 'Forest light through coastal trees near San Diego', caption: "The morning light through the pines at Torrey Pines State Natural Reserve" },
      { type: 'h2', text: "Golden Door, Escondido" },
      { type: 'p', text: "In a different category entirely, Golden Door in Escondido has operated as one of California's most serious spa and wellness properties since 1958. It sits on 600 acres of Japanese-inspired gardens in the San Pasqual Valley, accepts only 40 guests per week, and runs programmes that combine physical conditioning, therapeutic bodywork, and something more difficult to describe — a purposeful slowing of pace that arrives not through instruction but through immersion in an environment designed for it." },
      { type: 'p', text: "The food programme sources heavily from the property's own gardens and an on-site farm; the spa menu is anchored in traditional Japanese bathing culture rather than the generic spa vocabulary that has colonised most resort wellness offerings. It is expensive and intentional and, for those it suits, transformative in the plainest sense." },
      { type: 'h2', text: 'Choosing the Right Experience' },
      { type: 'ul', items: [
        'Define what you are actually seeking — solitude, physical recovery, structured programming, or landscape immersion — before researching options',
        'The best retreats near San Diego tend to be small, often with fewer than twenty guests at a time',
        'Ask about the food sourcing before booking — a retreat serious about wellbeing is usually equally serious about what it feeds you',
        'The desert retreats around Anza-Borrego are significantly more affordable than the coastal and mountain options, and the landscape is unmatched',
        'Some of the most valuable wellness experiences in the region are free: the reserve trails, the early-morning beach, the Sunday farmers market'
      ]},
    ],
    relatedSlugs: ['best-eco-hotels-san-diego', 'eco-friendly-things-to-do-encinitas', 'rise-of-sustainable-living-southern-california'],
  },

  {
    slug: 'where-to-eat-organic-san-diego',
    title: 'Where to Eat Organic in San Diego',
    category: 'Dining',
    categorySlug: 'dining',
    excerpt: 'San Diego has been quietly building one of California\'s most interesting organic dining scenes for the better part of a decade. A neighbourhood-by-neighbourhood guide to eating well without compromise.',
    readTime: 5,
    publishedAt: 'March 10, 2025',
    heroImage: `${U}/photo-1482049016688-2d3e1b311543?w=1600&q=85&auto=format&fit=crop`,
    featured: false,
    content: [
      { type: 'p', text: "San Diego is not Los Angeles. It has never had the concentrated food media attention, the Michelin infrastructure, or the celebrity-chef circus that tends to define a city's culinary reputation nationally. What it has is something more durable: proximity to exceptional agricultural land, a year-round growing season, and a dining culture that has spent the past decade quietly building something genuinely worth eating." },
      { type: 'p', text: "The organic restaurant scene here is not a niche. It has spread into enough neighbourhoods, at enough price points, that it has become simply how a significant portion of the city eats. What follows is a guide by area." },
      { type: 'h2', text: 'North Park: The Culinary Epicentre' },
      { type: 'p', text: "If San Diego has an organic dining district, it is North Park. The neighbourhood's density of independent restaurants, its walkability, and its established culture of supporting local producers have made it the most reliable place in the city to eat well and thoughtfully. Commune Kitchen is the reference point: fully plant-based, 100% composted, with a sourcing radius that keeps nearly every ingredient within 150 miles. The menu changes weekly based on what's available, which is either inconvenient or exactly the point, depending on your disposition." },
      { type: 'p', text: "Nearby, Kindred — which opened in 2016 as one of San Diego's first plant-based fine dining experiments and has since become one of its most consistently excellent restaurants — demonstrates what the cuisine becomes when applied at the highest technical level. The tasting menu changes with the season; the wine list leans natural; the room is small and serious without being solemn." },
      { type: 'img', src: `${U}/photo-1414235077428-338989a2e8c0?w=1200&q=85&auto=format&fit=crop`, alt: 'Organic restaurant dining in San Diego', caption: "Farm-to-table dining has become the expectation rather than the exception in North Park" },
      { type: 'h2', text: 'La Jolla and the Coastside Table' },
      { type: 'p', text: "La Jolla's organic dining scene operates at a higher price point than North Park but with an equally serious commitment to sourcing. George's at the Cove — a landmark that has been serving locally sourced food long before the phrase became ubiquitous — maintains close relationships with farms in Fallbrook, Valley Center, and the San Pasqual Valley. The Ocean Terrace, the property's most casual level, serves some of the best value food in the neighbourhood given the provenance and the view." },
      { type: 'h2', text: 'Hillcrest: Community and Conscience' },
      { type: 'p', text: "Hillcrest eats with its values visible. The neighbourhood has long been one of San Diego's most community-oriented, and its restaurant scene reflects that. Nolita Hall and Trust Restaurant — both within the same block — operate farm-to-table programmes that publish their current supplier relationships on their menus. There is a directness to the Hillcrest dining culture that some find refreshing and others find earnest. It is, in any case, sincere." },
      { type: 'h2', text: 'Quick Reference' },
      { type: 'ul', items: [
        'Commune Kitchen, North Park — fully plant-based, B-Corp certified, weekly-changing menu',
        'Kindred, South Park — plant-based fine dining, natural wine, seasonal tasting menu',
        "George's at the Cove, La Jolla — long-established sourcing relationships, Ocean Terrace offers the best value",
        'Puesto, Little Italy — certified sustainable seafood, locally sourced ingredients, exceptional taco programme',
        'Seagrass Market, La Mesa — for self-catering: zero-waste grocery, bring your own containers'
      ]},
    ],
    relatedSlugs: ['sustainable-cafes-la-jolla', 'best-eco-hotels-san-diego', 'rise-of-sustainable-living-southern-california'],
  },

  {
    slug: 'california-coastal-conservation-visitors-guide',
    title: 'California Coastal Conservation: What Visitors Should Know',
    category: 'Conservation',
    categorySlug: 'conservation',
    excerpt: "California's coastline is among the most protected in the United States. It is also under greater pressure than at any point in its history. What every visitor to San Diego owes the ocean.",
    readTime: 7,
    publishedAt: 'February 28, 2025',
    heroImage: `${U}/photo-1544551763-46a013bb70d5?w=1600&q=85&auto=format&fit=crop`,
    featured: false,
    content: [
      { type: 'p', text: "California's coastline is among the most legislated, most studied, and most litigated stretches of shoreline on the planet. The California Coastal Act of 1976, which established the framework for public access and environmental protection that governs the coast today, was a significant legal achievement — one that has been defended and challenged continuously in the fifty years since its passage." },
      { type: 'p', text: "The protections it provides are real but not self-enforcing. They depend on an informed public that understands what the rules mean and why they exist. For visitors to San Diego in particular, a brief education on what you are encountering — and what your presence means for it — is not a luxury. It is, at this point, a responsibility." },
      { type: 'h2', text: 'Marine Protected Areas: The Architecture of Recovery' },
      { type: 'p', text: "San Diego County is home to fourteen Marine Protected Areas, established under California's MLPA (Marine Life Protection Act) network in 2012. These areas range from ecological reserves, where take of any living or non-living marine resource is prohibited, to conservation areas, which permit limited recreational take with specific restrictions. The La Jolla MPA complex — which includes the San Diego-La Jolla Underwater Park and extends from Point La Jolla to Scripps Canyon — is the most visited and most closely monitored in the county." },
      { type: 'p', text: "The evidence from the first decade of MPA implementation is clear. Fish populations within protected zones have increased significantly in both biomass and species diversity. The spillover effect — where fish populations in MPAs become dense enough that individuals disperse into adjacent unprotected areas — has been documented at La Jolla and Point Loma. These are not abstract ecological statistics. They are the garibaldi you see when you snorkel the cove; the sea bass a diver reports at Underwater Park. They are the direct consequence of restraint." },
      { type: 'img', src: `${U}/photo-1507525428034-b723cf961d3e?w=1200&q=85&auto=format&fit=crop`, alt: 'Crystal clear Pacific waters at La Jolla', caption: "The water clarity at La Jolla Cove is a direct consequence of MPA enforcement since 2012" },
      { type: 'h2', text: 'What the Rules Actually Prohibit' },
      { type: 'p', text: "In an ecological reserve such as the San Diego-La Jolla Underwater Park: no take of any living organism, no collection of shells, no interference with wildlife. The sea lions at La Jolla Cove are habituated to human presence but are wild animals; approaching within the California Marine Mammal Protection Act's recommended 50-yard distance is both illegal and, for the animal, genuinely stressful." },
      { type: 'p', text: "At the tidepools of Point Loma and Cabrillo National Monument, no-collect rules are strictly enforced. The temptation to pocket a hermit crab or a small sea star is understandable and the actual harm from any single collection is arguably minimal — but the cumulative effect of thousands of visitors making the same calculation is the systematic impoverishment of intertidal communities that can take decades to recover." },
      { type: 'quote', text: "The tidepools look like they can take anything, because they survive the waves. What they can't survive is being picked clean by people who don't understand what they're looking at.", by: 'Cabrillo National Monument ranger' },
      { type: 'h2', text: 'Organisations Worth Supporting' },
      { type: 'p', text: "San Diego Coastkeeper has operated since 1999, monitoring water quality across the county's coastline and holding industrial polluters legally accountable for coastal discharges. Surfrider Foundation's San Diego chapter is the largest in the national network and operates monthly beach clean-ups at locations across the county, as well as a long-running water quality testing programme at surf breaks. The Ocean Foundation's San Diego office funds reef restoration and MPA monitoring research. All three accept donations and volunteers." },
      { type: 'h2', text: 'What Visitors Can Do in 48 Hours' },
      { type: 'ul', items: [
        'Use reef-safe sunscreen — Hawaii and several California municipalities have moved to ban oxybenzone-based products for documented reef toxicity; San Diego has not yet, but the science is settled',
        'Pack out everything you bring, plus one additional piece of litter per beach visit',
        'Stay on marked paths at tidepools and cliff-top access points — the vegetation above the high-tide line is actively preventing cliff erosion',
        'Report wildlife violations to the California Department of Fish and Wildlife hotline: 1-888-334-2258',
        'Consider a donation to Surfrider or SD Coastkeeper — the value of a single day at a well-maintained beach is not zero'
      ]},
    ],
    relatedSlugs: ['guide-to-san-diegos-cleanest-beaches', 'rise-of-sustainable-living-southern-california', 'eco-friendly-things-to-do-encinitas'],
  },
]

export function getArticleBySlug(slug: string): Article | undefined {
  return articles.find(a => a.slug === slug)
}

export function getRelatedArticles(slugs: string[]): Article[] {
  return slugs.map(s => articles.find(a => a.slug === s)).filter(Boolean) as Article[]
}

export function getArticlesByCategory(categorySlug: string): Article[] {
  return articles.filter(a => a.categorySlug === categorySlug)
}

export function getFeaturedArticles(count = 3): Article[] {
  const featured = articles.filter(a => a.featured)
  const rest = articles.filter(a => !a.featured)
  return [...featured, ...rest].slice(0, count)
}
