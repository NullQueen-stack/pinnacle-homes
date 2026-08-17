/**
 * Every piece of copy, media path and figure the marketing site renders.
 * Nothing below is hard-coded into JSX — swap a value here and the section
 * that consumes it updates. Figures marked PLACEHOLDER are illustrative.
 */

export const BRAND = {
  name: 'Pinnacle Homes',
  city: 'Dubai, UAE',
  address: 'Business Bay, Dubai, United Arab Emirates',
  email: 'info@pinnaclehomesuae.com',
  // Three reachable lines — Kuwait, UK, UAE — each rendered as its own tel: link.
  phones: [
    { label: 'Kuwait', display: '+965 97290521', href: '+96597290521' },
    { label: 'UK', display: '+44 7444352865', href: '+447444352865' },
    { label: 'UAE', display: '+971 541469986', href: '+971541469986' },
  ],
  socials: [
    { label: 'Instagram', href: 'https://instagram.com' },
    { label: 'LinkedIn', href: 'https://linkedin.com' },
    { label: 'WhatsApp', href: 'https://wa.me/97140000000' },
  ],
};

export const HERO = {
  headline: ["Building", "what's next."],
  kicker: ['Luxury real estate', 'Dubai'],
  poster: '/images/poster-hero-burj.jpg',
  // The hero crossfades between these, in order, for as long as it's on screen.
  videos: [
    { src: '/assets/hero-video-burj.mp4', mobileSrc: '/assets/hero-video-burj-mobile.mp4' },
    { src: '/assets/hero-video-luxury.mp4', mobileSrc: '/assets/hero-video-luxury-mobile.mp4' },
  ],
};

export const ABOUT = {
  index: '01',
  label: 'About us',
  heading: ["We don't just", 'build spaces.', 'We create', 'destinations.'],
  body: [
    'Pinnacle Homes develops, sells and manages property across Dubai — Downtown towers, Marina residences, waterfront villas. We take on a small number of addresses at a time and stay with each one from land acquisition through to handover.',
    'That means the person who prices your unit is the same person who knows how it was built, what the service charge covers, and what the block behind it will look like in three years.',
  ],
  image: '/images/about-story-house.jpg',
  imageAlt: 'Contemporary residence with timber, stone and full-height glazing at dusk',
  media: {
    type: 'video',
    src: '/assets/about-story.mp4',
    poster: '/images/about-story-poster.jpg',
  },
  backgroundImage: '/images/about-bg.jpg',
  backgroundImageAlt: '',
  // PLACEHOLDER figures — replace with audited numbers before launch.
  stats: [
    { value: 10, suffix: '+', label: 'Years in Dubai' },
    { value: 50, suffix: '+', label: 'Projects delivered' },
    { value: 100, suffix: '%', label: 'In-house management' },
  ],
};

export const SERVICES = {
  index: '02',
  label: 'Our expertise',
  heading: ['From vision', 'to reality.'],
  intro:
    'Five disciplines, one team. Each one is run in-house, so nothing about your asset is handed to a third party you never meet.',
  items: [
    {
      number: '01',
      key: 'development',
      title: ['Property', 'Development'],
      description:
        'Land acquisition, design management and delivery for residential and mixed-use schemes across the emirate.',
      highlights: ['Feasibility & land sourcing', 'Design and contractor management', 'RERA-compliant escrow delivery', 'Snagging and handover'],
      media: { type: 'video', src: '/assets/hero-video.mp4', poster: '/images/poster-hero.jpg' },
    },
    {
      number: '02',
      key: 'investment',
      title: ['Real Estate', 'Investment'],
      description:
        'Off-plan and income-producing positions, underwritten on rent rolls and exit assumptions rather than brochure yields.',
      highlights: ['Yield and exit modelling', 'Off-plan payment plan structuring', 'Portfolio rebalancing', 'Golden Visa thresholds'],
      media: { type: 'video', src: '/assets/service-skyline.mp4', poster: '/images/poster-skyline.jpg' },
    },
    {
      number: '03',
      key: 'sales',
      title: ['Property', 'Sales'],
      description:
        'Private and open-market sales, from villa collections to full-floor residences, with the whole transfer handled for you.',
      highlights: ['Valuation and pricing strategy', 'Private buyer network', 'Photography and staging', 'DLD transfer handled end-to-end'],
      media: { type: 'video', src: '/assets/service-villa.mp4', poster: '/images/poster-villa.jpg' },
    },
    {
      number: '04',
      key: 'management',
      title: ['Property', 'Management'],
      description:
        'Leasing, maintenance and owner reporting for landlords who would rather not field a 2am call about a chiller.',
      highlights: ['Tenant sourcing and screening', 'Ejari and renewals', '24/7 maintenance desk', 'Quarterly owner statements'],
      media: { type: 'image', src: '/images/about-story-house.jpg', poster: '/images/about-story-house.jpg' },
    },
    {
      number: '05',
      key: 'consultancy',
      title: ['Advisory &', 'Consultancy'],
      description:
        'Market studies, highest-and-best-use analysis and second opinions for owners, family offices and first-time developers.',
      highlights: ['Market and comparables studies', 'Highest-and-best-use analysis', 'Cost and programme review', 'Ownership structuring'],
      media: { type: 'image', src: '/images/about-bg.jpg', poster: '/images/about-bg.jpg' },
    },
  ],
};

export const BANNER = {
  heading: ['Step into the reality', 'that transcends luxury'],
  kicker: 'The Pinnacle standard',
  image: '/images/banner-residence.jpg',
  imageAlt: 'Aerial view of a beachfront residence with private pools and landscaped terraces',
};

export const CONTACT = {
  index: '03',
  label: 'Contact',
  heading: ["Let's build", "what's next."],
  intro:
    'Tell us what you are buying, selling or building. You will hear back from the person who will actually handle it, usually within one business day.',
};

export const NAV_LINKS = [
  { id: 'hero', label: 'Home' },
  { id: 'about', label: 'About us' },
  { id: 'services', label: 'Services' },
  { id: 'contact', label: 'Contact' },
];
