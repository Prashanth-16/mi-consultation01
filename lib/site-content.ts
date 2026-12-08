export const contact = {
  phones: [
    { region: 'India', display: '+91 7396451965', href: 'tel:+917396451965' },
    { region: 'Dubai, UAE', display: '+971 50 455 1965', href: 'tel:+971504551965' },
  ],
  email: 'ismail@miconsultation.com',
  website: 'www.miconsultation.com',
  websiteHref: 'https://www.miconsultation.com',
  // Leave empty until an official office address is confirmed; it is hidden while empty.
  address: '',
  // WhatsApp number in international format, digits only (e.g. '917396451965').
  // The WhatsApp buttons stay hidden until this is set.
  whatsappNumber: '',
  // Links stay hidden while empty. Add the official URLs when available.
  social: {
    instagram: 'https://www.instagram.com/mi_consultation/',
    facebook: '',
    youtube: '',
    linkedin: '',
  },
}

export const socialLinks = [
  { label: 'Instagram', href: contact.social.instagram, display: '@mi_consultation' },
  { label: 'Facebook', href: contact.social.facebook, display: '' },
  { label: 'YouTube', href: contact.social.youtube, display: '' },
  { label: 'LinkedIn', href: contact.social.linkedin, display: '' },
].filter((s) => s.href)

export const whatsappLink = (message = 'Hello MI Consultation, I would like to discuss an opportunity.') =>
  contact.whatsappNumber
    ? `https://wa.me/${contact.whatsappNumber.replace(/\D/g, '')}?text=${encodeURIComponent(message)}`
    : null

export const founder = {
  name: 'Mohammad Ismail',
  designation: 'Founder, MI Consultation',
  experienceYears: '40+',
  experienceLabel: 'Years of hospitality experience',
  portrait: '/images/founder-mohammad-ismail.jpg',
  portraitAlt: 'Portrait of Mohammad Ismail, Founder of MI Consultation, wearing a cream bandhgala jacket',
  intro: [
    'For more than four decades, Mohammad Ismail has lived inside the hospitality industry — learning how guest experiences are created, how teams are built and led, and how properties become profitable, enduring businesses.',
    'He founded MI Consultation to put that experience to work for landowners, investors and entrepreneurs. Every engagement draws on a practical, operator’s understanding of what makes a hotel, resort or venture succeed long after the launch.',
  ],
  quote: 'Hospitality teaches you that every detail matters — and that people make the difference.',
  // Fill these in when the details are confirmed. Empty fields are not shown on the site.
  credentials: {
    education: '',
    previousRoles: [] as string[],
    achievements: [] as string[],
  },
}

export const navLinks = [
  { label: 'Home', href: '#top' },
  { label: 'About Us', href: '#about' },
  { label: 'Founder', href: '#founder' },
  { label: 'Expertise', href: '#expertise' },
  { label: 'Approach', href: '#approach' },
  { label: 'Projects', href: '#land' },
  { label: 'Contact', href: '#contact' },
]

export type Service = {
  id: string
  index: string
  title: string
  short: string
  image: string
  alt: string
  scope: string[]
  forWho: string
}

export const services: Service[] = [
  {
    id: 'real-estate',
    index: '01',
    title: 'Real Estate Development',
    short: 'Residential, commercial and mixed-use developments from land to launch.',
    image: '/images/service-realestate.png',
    alt: 'Contemporary luxury residential towers with glass and white stone facades',
    scope: [
      'Residential developments',
      'Luxury villas',
      'Commercial buildings',
      'Integrated townships',
      'Mixed-use projects',
      'Land development',
      'Project planning',
      'Construction coordination',
    ],
    forWho: 'Landowners, investors and developers planning their next project.',
  },
  {
    id: 'hotels-resorts',
    index: '02',
    title: 'Hotels & Resorts Development',
    short: 'Hospitality destinations planned, developed and operated with intent.',
    image: '/images/service-hotels.png',
    alt: 'Luxury beachfront resort at twilight with an illuminated palm-lined pool',
    scope: [
      'Luxury hotels',
      'Resorts',
      'Boutique hotels',
      'Farm stays',
      'Eco-tourism',
      'Hospitality planning',
      'Development',
      'Management',
    ],
    forWho: 'Hospitality owners and investors seeking development and operational expertise.',
  },
  {
    id: 'land-concepts',
    index: '03',
    title: 'Land Utilisation & Unique Concepts',
    short: 'Turning land into commercially viable destinations and experiences.',
    image: '/images/service-land.png',
    alt: 'Aerial view of a coastal land development with island resorts and lagoons',
    scope: [
      'Creative development concepts',
      'Resorts',
      'Tourism destinations',
      'Entertainment developments',
      'Mixed-use projects',
      'Feasibility evaluation',
    ],
    forWho: 'Landowners who want to unlock the full potential of their property.',
  },
  {
    id: 'business-startups',
    index: '04',
    title: 'Business Consulting & Startups',
    short: 'From a first idea to a structured, investable and growing business.',
    image: '/images/service-business.png',
    alt: 'Executive boardroom with a walnut table overlooking a city skyline',
    scope: [
      'Business ideas',
      'Market research',
      'Feasibility studies',
      'Business models',
      'Startup planning',
      'Investment guidance',
      'Business setup',
      'Growth strategies',
    ],
    forWho: 'Founders with an idea, and businesses ready for their next stage.',
  },
  {
    id: 'franchise-partnerships',
    index: '05',
    title: 'Franchise Development & Partnerships',
    short: 'Scalable franchise models and the partnerships that power expansion.',
    image: '/images/service-franchise.png',
    alt: 'Close-up of two business partners shaking hands in tailored suits',
    scope: [
      'Franchise models',
      'Strategic collaborations',
      'Partner identification',
      'Investor relations',
      'Franchise expansion',
      'Operational support',
    ],
    forWho: 'Brands ready to expand and partners looking for the right opportunity.',
  },
  {
    id: 'digital-marketing',
    index: '06',
    title: 'Digital Solutions & Marketing',
    short: 'Brands, platforms and campaigns that turn attention into growth.',
    image: '/images/service-digital.png',
    alt: 'Laptop on a marble desk displaying analytics charts',
    scope: [
      'Brand development',
      'Website creation',
      'Digital transformation',
      'Social media management',
      'Advertising',
      'SEO',
      'Lead generation',
    ],
    forWho: 'Businesses and developments preparing to launch or grow in market.',
  },
]

export const stages = [
  { index: '01', title: 'Discover', text: 'Understand the opportunity, vision and objectives.' },
  { index: '02', title: 'Strategise', text: 'Research, feasibility, concept creation and investment planning.' },
  {
    index: '03',
    title: 'Develop',
    text: 'Project planning, development guidance and coordination with relevant professionals.',
  },
  { index: '04', title: 'Launch', text: 'Brand positioning, marketing, launch and market entry.' },
  { index: '05', title: 'Grow', text: 'Business operations, profitability, strategic growth and expansion.' },
]

export const strengths = [
  'Hospitality Operations',
  'Business Strategy & Growth',
  'Franchise Development',
  'Strategic Partnerships',
  'Team Building & Leadership',
  'Profitability & Cost Optimisation',
  'Brand Building & Market Positioning',
  'Investment Guidance',
  'Project Development',
]

export const reasons = [
  { title: 'End-to-end guidance', text: 'One partner from the first conversation to execution and beyond.' },
  { title: 'Business & development expertise', text: 'Commercial thinking applied to real projects on real land.' },
  { title: 'Strategic planning & feasibility', text: 'Decisions grounded in research, viability and clear numbers.' },
  { title: 'Strong hospitality experience', text: 'Deep understanding of how hotels and resorts truly operate.' },
  { title: 'Investment & growth guidance', text: 'Structuring opportunities that investors can believe in.' },
  { title: 'Partner & franchise development', text: 'Building the relationships that make expansion possible.' },
  { title: 'India & GCC market understanding', text: 'Local insight across two of the world’s most dynamic regions.' },
  { title: 'Concept to execution', text: 'We stay involved until the vision is operating and growing.' },
]
