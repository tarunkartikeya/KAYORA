import { ProjectItem } from '../types';

export const PROJECTS: ProjectItem[] = [
  {
    id: 'aura-co',
    title: 'AURA & CO.',
    category: 'Haute Parfumerie & Atelier',
    tagline: 'An evocative sensory journey crafted for niche botanical fragrances.',
    description: 'An immersive editorial experience with dark glass textures, typography fragments, and olfactory storytelling.',
    fullStory: 'AURA & CO. required a digital flagship that conveyed the artisanal craftsmanship of botanical extraction and small-batch luxury perfumery. We crafted a dark, moody visual identity with smooth scroll transitions, micro-interactions, and bottle light refractions.',
    deliverables: ['Creative Direction', 'Immersive 3D Experience', 'Bespoke Typography', 'Direct Order Gateway'],
    palette: ['#0A0A0A', '#1F1B18', '#C9B27C', '#F5F3EE'],
    stats: [
      { label: 'Conversion Lift', value: '+140%' },
      { label: 'Time On Site', value: '4m 12s' },
      { label: 'Aesthetic Score', value: '10/10' }
    ],
    image: 'https://images.unsplash.com/photo-1615397349754-cfa2066a298e?auto=format&fit=crop&w=1200&q=80',
    badge: 'KAYORA Concept',
    features: ['Dark Glass Refraction', 'Bespoke Fragrance Finder', 'Micro-interactions', 'Subtle Audio Chimes']
  },
  {
    id: 'maison-noir',
    title: 'MAISON NOIR',
    category: 'Haute Horlogerie & Architecture',
    tagline: 'Precision horology presented with timeless architectural elegance.',
    description: 'A museum-grade digital showcase balancing monumental sans-serif titles, deep charcoal layers, and gold accents.',
    fullStory: 'Designed for a bespoke Geneva-inspired timepiece maker, MAISON NOIR treats each watch as a standalone sculpture. Every viewport is treated like a gallery installation with macro lens perspectives and smooth parallax motion.',
    deliverables: ['Editorial Grid System', 'Interactive Movement Visualizer', 'Client Consultation Booking'],
    palette: ['#080808', '#141414', '#D6C79F', '#FFFFFF'],
    stats: [
      { label: 'Engagement Rate', value: '78%' },
      { label: 'Private Bookings', value: '3.4x' },
      { label: 'Page Load', value: '0.4s' }
    ],
    image: 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=1200&q=80',
    badge: 'KAYORA Concept',
    features: ['360° Movement Inspection', 'Private VIP Concierge Portal', 'High-Res Texture Zoom']
  },
  {
    id: 'elena-roche',
    title: 'ELENA ROCHE',
    category: 'Cinematic Director & Visual Artist',
    tagline: 'A personal digital sanctuary for an international award-winning filmmaker.',
    description: 'Ultra-wide cinematic video canvas, masked typographic reveals, and seamless fullscreen film reels.',
    fullStory: 'Elena needed a portfolio that did not look like a template. We built a filmic, noir-toned director reel site featuring seamless fullscreen video transitions, subtle grain overlays, and custom film festival accolades styling.',
    deliverables: ['Director Portfolio Architecture', 'Fullscreen Video Reel Engine', 'Press & Screenings Hub'],
    palette: ['#050505', '#111111', '#B59C62', '#EBE7DF'],
    stats: [
      { label: 'Festival Reach', value: '18 Countries' },
      { label: 'Industry Inquiries', value: '250+' },
      { label: 'Lighthouse Score', value: '99/100' }
    ],
    image: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&w=1200&q=80',
    badge: 'KAYORA Concept',
    features: ['Custom Video Player Frame', 'Filmography Timeline', 'Festival Laurel Badges']
  },
  {
    id: 'the-golden-hour',
    title: 'THE GOLDEN HOUR',
    category: 'Surprise, Proposal & Anniversary Experience',
    tagline: 'An unforgettable private digital moment crafted for a lifelong milestone.',
    description: 'A deeply personal, passcode-protected digital chapter of love stories, intimate voice notes, and curated memories.',
    fullStory: 'A bespoke surprise experience created for an intimate Amalfi Coast proposal. Included ambient music playback, interactive photo timeline, hidden secret messages, and instant RSVP / celebration reactions.',
    deliverables: ['Private Storytelling Flow', 'Personal Soundscape Integration', 'Mobile-First Memory Carousel'],
    palette: ['#0B0907', '#1D1813', '#E8DCB5', '#FAF7EE'],
    stats: [
      { label: 'Emotional Impact', value: 'Priceless' },
      { label: 'Mobile Fluidity', value: '100%' },
      { label: 'Privacy Tier', value: 'End-to-End' }
    ],
    image: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1200&q=80',
    badge: 'KAYORA Concept',
    features: ['Passcode Memory Gateway', 'Interactive Timeline Map', 'Voice Note Audio Player']
  },
  {
    id: 'velox-intelligence',
    title: 'VELOX LABS',
    category: 'Autonomous AI Systems Studio',
    tagline: 'The intersection of computational intelligence and quiet luxury minimalism.',
    description: 'Dynamic neural network particle fields, sleek monochrome glass surfaces, and enterprise conversion pathways.',
    fullStory: 'Velox required a web identity that stood out from childish SaaS tech templates. We brought an understated Scandinavian luxury aesthetic with refined monospace code snippets, dark glass cards, and instant terminal simulation.',
    deliverables: ['Brand Positioning', 'Interactive Terminal Simulation', 'Technical Whitepaper Hub'],
    palette: ['#070707', '#121416', '#C9B27C', '#F4EEDA'],
    stats: [
      { label: 'Seed Inquiries', value: '45+ VCs' },
      { label: 'Demo Conversions', value: '28.4%' },
      { label: 'Load Performance', value: 'Sub-500ms' }
    ],
    image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1200&q=80',
    badge: 'KAYORA Concept',
    features: ['Neural Network Canvas', 'Interactive API Terminal', 'Live Model Benchmark Charts']
  },
  {
    id: 'lumen-sanctuary',
    title: 'LUMEN SANCTUARY',
    category: 'Boutique Wellness & Architecture Retreat',
    tagline: 'Serene Kyoto-inspired spaces designed for mindful living.',
    description: 'Earthy charcoal tones, gentle vertical Japanese typography balance, and tranquil booking flow.',
    fullStory: 'An architectural retreat nestled in nature needed a web presence reflecting its quiet, meditative atmosphere. We composed smooth scrolling imagery, subtle ambient sounds, and an effortless reservation experience.',
    deliverables: ['Retreat Showcase', 'Suite Reservation Suite', 'Editorial Wellness Journal'],
    palette: ['#0A0A09', '#1C1A17', '#D6C79F', '#F5F3EE'],
    stats: [
      { label: 'Direct Bookings', value: '+210%' },
      { label: 'Average Stay', value: '5.2 Days' },
      { label: 'Bounce Rate', value: '18%' }
    ],
    image: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1200&q=80',
    badge: 'KAYORA Concept',
    features: ['Ambient Soundscape Toggle', 'Curated Room 3D Walkthrough', 'Private Concierge Chat']
  }
];
