export interface Project {
  id: string;
  title: string;
  category: string;
  summary: string;
  thumbnail: string;
  completionDate: string;
  client: string;
  role: string;
  duration: string;
  metrics: { label: string; value: string }[];
  tags: string[];
  problem: string;
  solution: string;
  research: {
    methodology: string;
    insights: string[];
  };
  personas: {
    name: string;
    role: string;
    avatar: string;
    goals: string[];
    painPoints: string[];
  }[];
  journey: {
    stage: string;
    actions: string;
    thoughts: string;
    feeling: 'happy' | 'neutral' | 'frustrated';
  }[];
  wireframes: {
    title: string;
    desc: string;
  }[];
  designSystem: {
    colors: { name: string; hex: string }[];
    typography: { font: string; usage: string }[];
  };
  screens: {
    title: string;
    image: string;
    description: string;
  }[];
  challenges: string;
  solutions: string;
  results: string;
  feedback: {
    quote: string;
    author: string;
    role: string;
    company: string;
    rating: number;
  };
  popularity: number; // 1-10 for sorting
}

export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
  benefits: string[];
  process: string[];
  deliverables: string[];
  priceStartingFrom: string;
}

export interface BlogPost {
  id: string;
  title: string;
  category: string;
  tags: string[];
  readTime: string;
  date: string;
  summary: string;
  content: string;
  author: {
    name: string;
    role: string;
    avatar: string;
  };
  relatedIds: string[];
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  avatar: string;
  rating: number;
  quote: string;
  videoUrl?: string; // If present, indicates video testimonial option
  isSuccessStory?: boolean;
}

export interface TimelineItem {
  id: string;
  year: string;
  title: string;
  organization: string;
  type: 'experience' | 'education' | 'certification' | 'award';
  description: string;
}

// 1. Projects Data
export const projects: Project[] = [
  {
    id: 'saas-analytics-dashboard',
    title: 'Pulse - SaaS Revenue Analytics Dashboard',
    category: 'SaaS',
    summary: 'A sophisticated real-time data analytics platform designed to simplify complex financial metrics for modern SaaS operators.',
    thumbnail: 'https://picsum.photos/seed/analytics/800/600',
    completionDate: 'November 2025',
    client: 'Pulse Technologies',
    role: 'Lead UI/UX Designer',
    duration: '3 Months',
    metrics: [
      { label: 'User Retention', value: '+42%' },
      { label: 'Time-to-Value', value: '-65%' },
      { label: 'Conversion Rate', value: '4.8%' }
    ],
    tags: ['Figma', 'SaaS', 'Dashboard', 'Design System', 'Next.js'],
    problem: 'SaaS founders and executives were overwhelmed by disjointed data streams. Traditional financial analytics tools were either too academic, lacked real-time synchronization, or forced users to construct complex custom queries just to understand their Monthly Recurring Revenue (MRR) and customer churn indicators.',
    solution: 'Designed a high-density, glassmorphic dashboard interface focusing on cognitive load reduction, dynamic sub-menus, clear visual hierarchies, and contextual micro-actions that bring immediate clarity to core metrics.',
    research: {
      methodology: 'Conducted 15 semi-structured interviews with SaaS executives, alongside unmoderated usability testing on existing competitor products.',
      insights: [
        'Users prioritize actionable trends over raw, static figures.',
        'Customizing reports is tedious; they prefer pre-configured smart segments.',
        'Dark mode is not a preference; it is a baseline physical necessity for daily, high-intensity metric tracking.'
      ]
    },
    personas: [
      {
        name: 'Sarah Jenkins',
        role: 'SaaS Founder & CEO',
        avatar: 'https://picsum.photos/seed/sarah/150/150',
        goals: [
          'Quickly assess daily MRR movements',
          'Export high-fidelity reports for board members in seconds',
          'Identify churn risks before they happen'
        ],
        painPoints: [
          'Wastes hours merging spreadsheets every weekend',
          'Confused by cluttered, unintuitive analytics UI',
          'Felt legacy tools loaded too slowly'
        ]
      }
    ],
    journey: [
      {
        stage: 'Awareness',
        actions: 'Checks daily numbers inside traditional sheets.',
        thoughts: 'This is taking too long and doesn\'t show visual trends.',
        feeling: 'frustrated'
      },
      {
        stage: 'Integration',
        actions: 'Integrates Stripe and billing providers with Pulse Dashboard.',
        thoughts: 'The setup wizard was incredibly clean and instant.',
        feeling: 'happy'
      },
      {
        stage: 'Daily Use',
        actions: 'Navigates analytics dashboard and exports weekly reports.',
        thoughts: 'I can see everything at a single glance. Our churn risk is now visually highlighted.',
        feeling: 'happy'
      }
    ],
    wireframes: [
      { title: 'Low-Fidelity Sketching', desc: 'Explored multi-column grids and high-level card modularity to decide where key metrics should live.' },
      { title: 'Interactive UX Wireframes', desc: 'Validated user flows, responsive sidebar transitions, and data dense filter structures prior to visual skinning.' }
    ],
    designSystem: {
      colors: [
        { name: 'Teal Accent', hex: '#0D9488' },
        { name: 'Primary Slate', hex: '#0F172A' },
        { name: 'Sky Glow', hex: '#38BDF8' }
      ],
      typography: [
        { font: 'Inter', usage: 'High legibility body text and compact tabular data cells.' },
        { font: 'Space Grotesk', usage: 'Bold heading styles and prominent card figures.' }
      ]
    },
    screens: [
      { title: 'Active Dashboard Feed', image: 'https://picsum.photos/seed/screen1/800/500', description: 'Featuring modular widgets, sparkline trends, and quick filter pills.' },
      { title: 'Advanced Cohort Analysis', image: 'https://picsum.photos/seed/screen2/800/500', description: 'Visualizing month-over-month user retention cohorts in a high-contrast heatmap.' }
    ],
    challenges: 'Consolidating different analytical metrics (LTV, CAC, MRR, Churn) without cluttering the screen or causing choice paralysis.',
    solutions: 'Created a customized modular drag-and-drop widget library, allowing users to build a personalized dashboard view based on their organizational role.',
    results: 'The dashboard achieved a 94% User Satisfaction Score during beta tests and drove a 42% improvement in overall team retention for the target client.',
    feedback: {
      quote: "Suvo completely transformed our complex data pipeline into an incredibly elegant, simple-to-use platform. Our board was blown away by the clarity of the design.",
      author: "Sarah Jenkins",
      role: "CEO",
      company: "Pulse Technologies",
      rating: 5
    },
    popularity: 10
  },
  {
    id: 'zenspace-meditation',
    title: 'ZenSpace - Mindfulness & Meditation Mobile App',
    category: 'Mobile Apps',
    summary: 'A calm, immersive, and sensory-guided mobile meditation experience utilizing organic fluid layouts and relaxing dark/warm tones.',
    thumbnail: 'https://picsum.photos/seed/meditation/800/600',
    completionDate: 'August 2025',
    client: 'ZenSpace Inc.',
    role: 'Lead UX Researcher & UI Designer',
    duration: '4 Months',
    metrics: [
      { label: 'Daily Active Users', value: '45k+' },
      { label: 'App Rating', value: '4.9/5' },
      { label: 'Session Length', value: '+18 mins' }
    ],
    tags: ['Figma', 'UX Research', 'Mobile Design', 'User Personas', 'Prototyping'],
    problem: 'Most meditation applications are visually overwhelming with cluttered content screens, loud gamified streaks, and excessive pop-ups that ironically defeat the very goal of relaxation.',
    solution: 'Engineered a highly minimalist, fluid user interface utilizing twilight-sky gradients, calming breathing guides, organic shapes, and sensory-friendly micro-interactions.',
    research: {
      methodology: 'Conducted stress audits and user diary studies with 20 daily meditation practitioners over a 2-week period.',
      insights: [
        'Anxiety peaks at bedtime; users prefer a pitch-black theme with zero blue light emission.',
        'Audio controls must be highly thumb-accessible (bottom 30% of the screen).',
        'Traditional gamified streaks stress users out; they prefer encouraging organic progress maps.'
      ]
    },
    personas: [
      {
        name: 'Michael Torres',
        role: 'Software Engineer experiencing Burnout',
        avatar: 'https://picsum.photos/seed/torres/150/150',
        goals: [
          'Find short, effective breathing exercises during high-stress hours',
          'Fall asleep faster without screen glare',
          'Track habits gently without feeling judged'
        ],
        painPoints: [
          'Aggressive push notifications increase his anxiety',
          'Struggles with tiny buttons on existing wellness apps'
        ]
      }
    ],
    journey: [
      {
        stage: 'Stress Spike',
        actions: 'Feels overwhelmed at work, opens ZenSpace.',
        thoughts: 'I hope I can find a quick 3-minute exercise instantly.',
        feeling: 'frustrated'
      },
      {
        stage: 'The Breath Loop',
        actions: 'Launches breathing synthesizer with immediate haptic response.',
        thoughts: 'The visual shrink/grow circle aligns perfectly with my breathing.',
        feeling: 'happy'
      },
      {
        stage: 'Sleep Mode',
        actions: 'Enters dark ambient audio player for sleep stories.',
        thoughts: 'The UI is completely black; my eyes can finally rest.',
        feeling: 'happy'
      }
    ],
    wireframes: [
      { title: 'Thumb-Zone Optimization', desc: 'Iterated through layout patterns to place all major playback buttons within comfortable thumb range.' },
      { title: 'Fluid Navigation Loops', desc: 'Substituted traditional tab navigation with organic gesture-based transitions to maintain calm.' }
    ],
    designSystem: {
      colors: [
        { name: 'Warm Indigo', hex: '#1E1B4B' },
        { name: 'Saffron Calm', hex: '#F59E0B' },
        { name: 'Twilight Blue', hex: '#1E293B' }
      ],
      typography: [
        { font: 'Outfit', usage: 'Elegant display text to create visual softness.' },
        { font: 'Inter', usage: 'Comfortable, readable guide texts.' }
      ]
    },
    screens: [
      { title: 'Breathing Synthesizer', image: 'https://picsum.photos/seed/screen3/800/500', description: 'A fluid interactive bubble that guides inhalations and exhalations dynamically.' },
      { title: 'Ambient Audio Library', image: 'https://picsum.photos/seed/screen4/800/500', description: 'Calm card-style categories with soft glowing indicators.' }
    ],
    challenges: 'Designing a breathing loop that felt natural and responsive without distracting users during a session.',
    solutions: 'Implemented high-contrast visual pulsating rings mapped to a slow, relaxing sine-wave audio tone.',
    results: 'ZenSpace was featured on the App Store as App of the Day and drove an average session length increase of 18 minutes over traditional competitors.',
    feedback: {
      quote: "Working with Suvo was a breath of fresh air. He lived and breathed our target audience\'s needs, resulting in an app our users genuinely love.",
      author: "Michael Torres",
      role: "Product Owner",
      company: "ZenSpace Wellness",
      rating: 5
    },
    popularity: 9
  },
  {
    id: 'fintech-wallet',
    title: 'Nexa - Fintech Mobile Wallet',
    category: 'UI Design',
    summary: 'A secure, high-speed, and ultra-minimalist digital wallet facilitating multi-currency trading and instantaneous peer-to-peer payments.',
    thumbnail: 'https://picsum.photos/seed/wallet/800/600',
    completionDate: 'January 2026',
    client: 'Nexa Finance',
    role: 'Product Designer',
    duration: '3 Months',
    metrics: [
      { label: 'Transaction Speed', value: '1.2s avg' },
      { label: 'P2P Volume', value: '+180%' },
      { label: 'Error Rate', value: '0.04%' }
    ],
    tags: ['Figma', 'UI Design', 'Fintech', 'Prototyping', 'User Flows'],
    problem: 'Fintech products suffer from visual density and high stress triggers. Traditional bank applications use dark red, bright warning alerts, and confusing terminology that causes transaction anxiety.',
    solution: 'Created an exceptionally trustworthy, clean, and interactive digital currency interface using reassuring deep blues, gentle green success states, and lightning-fast action gates.',
    research: {
      methodology: 'Audited 8 banking layouts and ran usability tasks with 30 young professionals regarding card configuration.',
      insights: [
        'Users fear accidentally sending money to the wrong contact.',
        'Confirmation steps are crucial, but must not exceed 2 clicks.',
        'Users love immediate visual validation of currency conversion rates.'
      ]
    },
    personas: [
      {
        name: 'Elena Rostova',
        role: 'Freelance UX Architect',
        avatar: 'https://picsum.photos/seed/elena/150/150',
        goals: [
          'Send international payments with zero hidden fees',
          'Keep credit cards secure using temporary visual aliases',
          'See real-time exchange logs'
        ],
        painPoints: [
          'Scared of complex fintech terminologies',
          'Hates waiting days for transfers to clear'
        ]
      }
    ],
    journey: [
      {
        stage: 'Transfer Needed',
        actions: 'Enters recipient details into Nexa Wallet.',
        thoughts: 'The quick-profile matches the user immediately. Reassuring.',
        feeling: 'neutral'
      },
      {
        stage: 'The Gate',
        actions: 'Performs FaceID. Double checks amounts with color contrast highlights.',
        thoughts: 'I can see exactly how much I am sending in both currencies clearly.',
        feeling: 'happy'
      },
      {
        stage: 'Success',
        actions: 'Presents dynamic confetti transition and instant receipt PDF.',
        thoughts: 'That took less than 2 seconds, and I can download the voucher.',
        feeling: 'happy'
      }
    ],
    wireframes: [
      { title: 'Interactive Flow', desc: 'Designed custom friction points to prevent accidental transfers while ensuring maximum speed.' },
      { title: 'Responsive Cards', desc: 'Constructed an adaptive layout that works flawlessly on notched devices and smaller mobile screens.' }
    ],
    designSystem: {
      colors: [
        { name: 'Nexa Deep Slate', hex: '#020617' },
        { name: 'Nexa Vibrant Emerald', hex: '#10B981' },
        { name: 'Soft Gray', hex: '#F1F5F9' }
      ],
      typography: [
        { font: 'JetBrains Mono', usage: 'For security keys, exchange rates, and transaction digits.' },
        { font: 'Inter', usage: 'For general titles and standard interactions.' }
      ]
    },
    screens: [
      { title: 'Universal Scan & Pay', image: 'https://picsum.photos/seed/screen5/800/500', description: 'Presents high-speed scan overlays alongside quick-contact lists.' },
      { title: 'Multi-Currency Wallet', image: 'https://picsum.photos/seed/screen6/800/500', description: 'Visually distinct cards representing different global asset accounts.' }
    ],
    challenges: 'Displaying complex exchange rates, transfer speeds, and transaction histories dynamically on a narrow, single-column viewport.',
    solutions: 'Developed an elegant swipe-to-reveal carousel for wallets, and nested detail menus in sliding sheets.',
    results: 'Nexa Finance experienced a 180% surge in peer-to-peer volume and reduced client support tickets by 70%.',
    feedback: {
      quote: "The interface Suvo delivered has set a brand new benchmark in fintech design. Our transaction error rate completely plummeted.",
      author: "Elena Rostova",
      role: "Lead Architect",
      company: "Nexa Finance",
      rating: 5
    },
    popularity: 8
  },
  {
    id: 'ecommerce-rebrand',
    title: 'Aura - Luxury E-Commerce Redesign',
    category: 'E-commerce',
    summary: 'A complete brand and digital experience overhaul for a premium artisanal jewelry house, maximizing visual elegance and narrative storytelling.',
    thumbnail: 'https://picsum.photos/seed/aura/800/600',
    completionDate: 'October 2025',
    client: 'Aura Jewelry',
    role: 'Lead UX/UI Designer',
    duration: '2.5 Months',
    metrics: [
      { label: 'E-commerce Revenue', value: '+55%' },
      { label: 'Bounce Rate', value: '-35%' },
      { label: 'AOV (Avg Order Value)', value: '$240 avg' }
    ],
    tags: ['Figma', 'Web Design', 'E-commerce', 'Brand Identity', 'SEO'],
    problem: 'Aura Jewelry had beautiful, world-class artisanal products but their digital storefront felt like a generic, low-budget dropshipping site, which severely hurt user trust and luxury brand appeal.',
    solution: 'Designed an editorial-style e-commerce platform using ample negative space, stunning high-fidelity photography grids, interactive sizing calculators, and smooth product narrative sheets.',
    research: {
      methodology: 'Analyzed heatmaps of the old checkout process and ran digital styling interviews with 12 high-end jewelry buyers.',
      insights: [
        'Luxury shoppers want to read about the origin and craftsmanship of each piece.',
        'Sizing uncertainty is the primary driver of product returns.',
        'A dark-themed premium layout is preferred to make gold and gemstone assets visually pop.'
      ]
    },
    personas: [
      {
        name: 'Victoria Vance',
        role: 'Creative Director & Art Collector',
        avatar: 'https://picsum.photos/seed/victoria/150/150',
        goals: [
          'Purchase high-quality, authentic handcrafted products online',
          'Understand the sustainable ethics behind raw gemstone sourcing',
          'Enjoy a seamless, premium unwrapping experience'
        ],
        painPoints: [
          'Confused by cluttered category filters',
          'Disturbed by low-quality product photos'
        ]
      }
    ],
    journey: [
      {
        stage: 'Discovery',
        actions: 'Enters landing page via editorial blog post.',
        thoughts: 'The typography and slow fading images feel incredibly premium.',
        feeling: 'happy'
      },
      {
        stage: 'Evaluation',
        actions: 'Opens product detail sheet; reviews 3D interactive size preview.',
        thoughts: 'Now I know exactly how this pendant will fit on my neck.',
        feeling: 'happy'
      },
      {
        stage: 'Purchase',
        actions: 'Completes checkout with Apple Pay inside a clean 1-click dialog.',
        thoughts: 'No clutter, no surprise shipping rates. Elegant.',
        feeling: 'happy'
      }
    ],
    wireframes: [
      { title: 'Editorial Grids', desc: 'Explored asymmetric layout grids to give the storefront the aesthetic feel of a high-fashion magazine.' },
      { title: 'Interactive Sizing Guide', desc: 'Constructed modal components overlaying product assets with responsive sliders.' }
    ],
    designSystem: {
      colors: [
        { name: 'Luxury Gold Accent', hex: '#D4AF37' },
        { name: 'Obsidian Velvet', hex: '#0B0F12' },
        { name: 'Soft Alabaster', hex: '#F9F6F0' }
      ],
      typography: [
        { font: 'Playfair Display', usage: 'For romantic, luxury-tier headings and collection titles.' },
        { font: 'Inter', usage: 'For pricing tables, specifications, and descriptions.' }
      ]
    },
    screens: [
      { title: 'Editorial Storefront', image: 'https://picsum.photos/seed/screen7/800/500', description: 'Showcasing the flagship handcrafted collections on dark, elegant canvases.' },
      { title: 'Sizing Calculator', image: 'https://picsum.photos/seed/screen8/800/500', description: 'Providing visual reference points for gemstone scale and necklace length.' }
    ],
    challenges: 'Merging immersive brand storytelling with optimized e-commerce checkout paths to prevent drops in purchase conversion.',
    solutions: 'Designed product pages where storytelling is seamlessly woven into the scroll, keeping a sticky "Add to Bag" bar constantly accessible.',
    results: 'Aura saw a 55% surge in overall revenue, with average order values jumping to $240 and shopping cart drop-offs plunging.',
    feedback: {
      quote: "Suvo understands luxury like no other designer. He didn\'t just redesign our website; he elevated our entire global brand perception.",
      author: "Victoria Vance",
      role: "Founder",
      company: "Aura Jewelry House",
      rating: 5
    },
    popularity: 7
  },
  {
    id: 'ai-writing-assistant',
    title: 'Scribe - AI Document Writing Companion',
    category: 'Dashboard Design',
    summary: 'A futuristic SaaS playground where professional copywriters collaborate with custom-trained artificial intelligence agents in real-time.',
    thumbnail: 'https://picsum.photos/seed/scribe/800/600',
    completionDate: 'February 2026',
    client: 'Scribe AI',
    role: 'Lead UI/UX Designer',
    duration: '2 Months',
    metrics: [
      { label: 'Drafting Speed', value: '4x faster' },
      { label: 'Churn Reduction', value: '25%' },
      { label: 'AI Acceptance', value: '82%' }
    ],
    tags: ['Figma', 'SaaS', 'AI Integration', 'Interactive Prototyping', 'User Journeys'],
    problem: 'Standard AI writing interfaces are boring chat boxes. Copywriters waste time copying and pasting back and forth, losing context, and losing formatting in translation.',
    solution: 'Designed an inline co-writing canvas where the AI operates as a contextual bubble right beside the text cursor, providing smart inline autocomplete, style matching, and structural tips.',
    research: {
      methodology: 'Observed 10 content editors during draft curation and mapped keyboard shortcuts.',
      insights: [
        'Users find sidebars distracting; they want helper actions directly on top of selected text.',
        'Accepting or rejecting AI suggestions must be achievable with standard keyboard shortcuts (e.g., Tab).',
        'Tone switching must be quick and highly visual.'
      ]
    },
    personas: [
      {
        name: 'Darren Vance',
        role: 'Senior Copywriter',
        avatar: 'https://picsum.photos/seed/darren/150/150',
        goals: [
          'Generate high-quality blog drafts in minutes, not hours',
          'Maintain consistent brand tone across 20+ drafts simultaneously',
          'Collaborate with AI without breaking his flow'
        ],
        painPoints: [
          'Distracted by floating windows and slow prompt processing times',
          'Annoyed by generic, robotic AI outputs'
        ]
      }
    ],
    journey: [
      {
        stage: 'Stuck Draft',
        actions: 'Enters writing window, presses "/" to summon Scribe AI.',
        thoughts: 'I need to write an catchy introduction about green energy.',
        feeling: 'neutral'
      },
      {
        stage: 'Co-Authoring',
        actions: 'Scribes streams 3 text suggestions directly into the page. Presses Tab to accept.',
        thoughts: 'The transition was incredibly smooth; it feels like auto-complete on steroids.',
        feeling: 'happy'
      },
      {
        stage: 'Tone Check',
        actions: 'Highlights paragraph and modifies tone slider from "casual" to "authoritative".',
        thoughts: 'The rewrite was instantaneous and fits my brand perfectly.',
        feeling: 'happy'
      }
    ],
    wireframes: [
      { title: 'Inline Bubble UI', desc: 'Surgically designed contextual overlays that trigger upon selecting text blocks.' },
      { title: 'Multi-pane Sidebar', desc: 'A storage sidebar for custom-trained prompt profiles, history cards, and quick reference.' }
    ],
    designSystem: {
      colors: [
        { name: 'Scribe Indigo', hex: '#6366F1' },
        { name: 'Neon Purple', hex: '#A855F7' },
        { name: 'Base Slate', hex: '#0F172A' }
      ],
      typography: [
        { font: 'JetBrains Mono', usage: 'For prompt formulas and formatting shortcuts.' },
        { font: 'Inter', usage: 'For document contents and editing menus.' }
      ]
    },
    screens: [
      { title: 'The Inline Assistant', image: 'https://picsum.photos/seed/screen9/800/500', description: 'The text canvas overlay showing floating autocomplete parameters.' },
      { title: 'Brand Tone Manager', image: 'https://picsum.photos/seed/screen10/800/500', description: 'A highly visual console representing tone graphs and target descriptors.' }
    ],
    challenges: 'Minimizing layout shift when AI streams text directly into the page.',
    solutions: 'Created a pre-calculated placeholder box with a smooth typing state animation to house the streamed text.',
    results: 'Scribe AI raised user engagement by 60%, and shortened the average content drafting lifecycle by 4x.',
    feedback: {
      quote: "Suvo redesigned how humans write with AI. Scribe is now an absolute joy to use, thanks to his brilliant flow design.",
      author: "Darren Vance",
      role: "VP of Content",
      company: "Scribe AI Corp",
      rating: 5
    },
    popularity: 6
  }
];

// 2. Services Data
export const services: Service[] = [
  {
    id: 'ui-design',
    title: 'UI Design',
    description: 'Crafting visually stunning, pixel-perfect, and modern digital interfaces that establish brand authority and captivate users.',
    icon: 'Layers',
    benefits: [
      'Establish a cohesive brand-aligned design aesthetic',
      'Consistent responsive layouts across all viewports',
      'High-contrast, eye-safe typography hierarchy'
    ],
    process: [
      'Moodboarding & Brand Aesthetic Definition',
      'Visual Grid & Layout Systems Establishment',
      'High-Fidelity UI Screens Design in Figma',
      'Feedback & Iterative Refinement'
    ],
    deliverables: [
      'Figma source files (perfectly organized)',
      'Exported high-res PNG/SVG assets',
      'Interactive visual prototypes'
    ],
    priceStartingFrom: '$1,500'
  },
  {
    id: 'ux-research',
    title: 'UX Research',
    description: 'Uncovering critical user insights, analyzing behavioral patterns, and validating product ideas to eliminate user frustration.',
    icon: 'Search',
    benefits: [
      'Make evidence-backed product decisions',
      'Understand exactly where users get confused',
      'Identify massive untapped product opportunities'
    ],
    process: [
      'User Interviews & Qualitative Surveys',
      'Competitor Feature Audits & Stress Mapping',
      'Usability Lab Tests & Heatmap Analysis',
      'UX Insights Synthesis & Actionable Recommendations'
    ],
    deliverables: [
      'User Persona Sheets',
      'Friction Maps & Journey Logs',
      'Detailed Usability Research Report PDF'
    ],
    priceStartingFrom: '$2,200'
  },
  {
    id: 'wireframing',
    title: 'Wireframing',
    description: 'Mapping structural architecture and content hierarchy before visual design to guarantee simple, predictable, and logical paths.',
    icon: 'Layout',
    benefits: [
      'Fast validation of layout structure',
      'Saves engineering costs by locking UX first',
      'Clear, distraction-free visual logic'
    ],
    process: [
      'Information Architecture Mapping',
      'Low-Fidelity Sketched Flow Options',
      'Interactive Greyscale UX Wireframes',
      'Flow Walkthrough & Loop Validation'
    ],
    deliverables: [
      'Information Architecture Diagrams',
      'Greyscale UX Wireframes in Figma',
      'Interactive flow maps'
    ],
    priceStartingFrom: '$950'
  },
  {
    id: 'interactive-prototyping',
    title: 'Interactive Prototyping',
    description: 'Transforming static screens into fully interactive, animated click-through experiences that mimic the final live software.',
    icon: 'Activity',
    benefits: [
      'Communicate interactions clearly to developers',
      'Test user scenarios without writing a line of code',
      'Raise venture capital with highly polished demos'
    ],
    process: [
      'Establish Screen Transition Rules',
      'Configure Micro-interactions and Hover states',
      'Construct Complex Click-through User Scenarios',
      'Continuous Usability Verification'
    ],
    deliverables: [
      'High-fidelity interactive Figma prototype links',
      'Screen animation videos (MP4)',
      'Developer transition specification briefs'
    ],
    priceStartingFrom: '$1,200'
  },
  {
    id: 'mobile-app-design',
    title: 'Mobile App Design',
    description: 'Designing intuitive, thumb-friendly iOS and Android experiences optimized for on-the-go user interaction models.',
    icon: 'Smartphone',
    benefits: [
      'Strict adherence to Apple HIG and Google Material Design guidelines',
      'Optimized thumb-zone button configuration',
      'Fluid gesture-based micro-interactions'
    ],
    process: [
      'Mobile User Flow Optimization',
      'Navigation Scheme Modeling (Tabs vs. Drawers)',
      'Component Library & Screen Design in Figma',
      'Haptic feedback maps documentation'
    ],
    deliverables: [
      'Pixel-perfect iOS/Android screens in Figma',
      'Interactive mobile mockups',
      'Assets slice exports for development packages'
    ],
    priceStartingFrom: '$2,500'
  },
  {
    id: 'saas-dashboard-design',
    title: 'SaaS Dashboard Design',
    description: 'Designing high-density, performance-oriented data displays that present complex metrics simply without causing cognitive overload.',
    icon: 'Grid',
    benefits: [
      'Modular layouts adapted for rapid information scanning',
      'Actionable data indicators over static, cluttered logs',
      'Beautifully structured Dark and Light themes'
    ],
    process: [
      'Metric Prioritization Workshops',
      'Modular Card Grid Structuring',
      'Interactive Chart & Heatmap Skinning',
      'Settings & Multi-tenant Profile Flow mapping'
    ],
    deliverables: [
      'Modular widget system layouts in Figma',
      'Interactive table, modal, and state displays',
      'Custom charted components'
    ],
    priceStartingFrom: '$3,500'
  },
  {
    id: 'landing-page-design',
    title: 'Landing Page Design',
    description: 'Creating high-converting marketing landing pages that blend storytelling, brand value, and conversion-focused Call to Actions.',
    icon: 'Sparkles',
    benefits: [
      'Drastically improve lead capture and conversion rates',
      'Beautiful editorial visual design that builds authority',
      'Blazing fast layout structures ready for frontend setup'
    ],
    process: [
      'Copy structure & Hero Hook alignment',
      'Wireframing the conversion funnel sequence',
      'Visual styling with custom vectors and backgrounds',
      'Responsive mobile adaptation'
    ],
    deliverables: [
      'Desktop & Mobile landing pages in Figma',
      'Optimized web SVG asset files',
      'Typography style guide and spacing charts'
    ],
    priceStartingFrom: '$800'
  },
  {
    id: 'ecommerce-design',
    title: 'E-commerce Design',
    description: 'Reimagining commercial web stores into elegant virtual galleries where sensory product sheets drive larger basket values.',
    icon: 'ShoppingBag',
    benefits: [
      'Dramatically lowered checkout drop-out metrics',
      'Smart sizing helpers and custom filters',
      'Clear, secure, premium order processing flows'
    ],
    process: [
      'Cart & Checkout Flow Auditing',
      'Product Detail Page modular design',
      'Micro-actions modeling (quick-add, interactive size calculators)',
      'Visual polishing of catalogs'
    ],
    deliverables: [
      'Storefront, catalog, and checkout screen blueprints',
      'Interactive shopping prototypes',
      'UI kits for billing segments'
    ],
    priceStartingFrom: '$2,800'
  },
  {
    id: 'design-system-creation',
    title: 'Design System Creation',
    description: 'Building comprehensive, reusable, and tokenized Figma component libraries that accelerate development and maintain consistency.',
    icon: 'BookOpen',
    benefits: [
      'Speed up product cycles by up to 3x',
      'Keep visual consistency across 100+ screens',
      'Seamless collaboration bridge between design & engineering'
    ],
    process: [
      'Audit existing visual inconsistencies',
      'Establish global design tokens (Colors, Typography, Spacing, Shadows)',
      'Build atomic auto-layout variants in Figma (Buttons, Inputs, Modals)',
      'Publish documentation and integration guidelines'
    ],
    deliverables: [
      'Tokenized atomic design library in Figma',
      'Interactive states documentation',
      'Tailwind CSS configuration-ready parameter sheets'
    ],
    priceStartingFrom: '$4,000'
  },
  {
    id: 'website-redesign',
    title: 'Website Redesign',
    description: 'Re-engineering legacy websites into highly modern, secure, and intuitive web experiences that match current product offerings.',
    icon: 'RefreshCw',
    benefits: [
      'Erase outdated design debt',
      'Boost search engine rankings with semantic structures',
      'Increase visitor session durations'
    ],
    process: [
      'Legacy structure audit & user complaint review',
      'UX improvement mapping & IA overhaul',
      'Modern glassmorphic style application',
      'Responsive validation testing'
    ],
    deliverables: [
      'Redesigned high-fidelity page screens',
      'Comparative visual reports (Before/After)',
      'Interactive prototype links'
    ],
    priceStartingFrom: '$1,800'
  }
];

// 3. Blog Data
export const blogPosts: BlogPost[] = [
  {
    id: 'future-of-glassmorphic-ui',
    title: 'The Future of Glassmorphic UI in SaaS Applications',
    category: 'UI Design',
    tags: ['Glassmorphism', 'SaaS', 'UI Design', 'Trends'],
    readTime: '5 min read',
    date: 'March 14, 2026',
    summary: 'Why glassmorphism is transitioning from a playful visual trend into a functional styling choice for complex dashboard systems.',
    content: `Glassmorphism has taken the design world by storm, but for a long time, critics dismissed it as a simple "aesthetic trend" that had no business in complex, multi-tenant B2B SaaS software.

Today, we are seeing a massive shift. Designers are moving past the "AI-generated glass cards with high glow" phase into highly functional, structural glass layers. Let's explore why this happens:

### 1. Visual Hierarchy Through Depth
In dense dashboards, users struggle to separate background configurations from immediate, focused modal worksheets. Glassmorphism provides a natural blur background (backdrop-filter) that isolates the active panel while keeping context visible behind it.

### 2. Reducing Interface Heavyweight-ness
Opaque panels stack up, creating a claustrophobic user interface. A translucent glass layer styled with subtle borders (e.g., \`rgba(255, 255, 255, 0.05)\`) gives the dashboard breathing room, making high-density charts feel light and digestible.

### 3. How to Implement Safely (WCAG compliance)
To use glassmorphism without ruining accessibility:
* Always ensure your underlying text is backed by a sufficiently opaque layer (\`rgba\` transparency should not exceed 80% opacity for body fonts).
* Use distinct borders (at least 1.5px) with higher contrast colors to define card boundaries clearly.
* Test your designs with colour contrast meters in both dark and light modes.

\`\`\`css
/* Clean Glassmorphic Tailwind class equivalent */
.glass-card {
  background: rgba(15, 23, 42, 0.6);
  backdrop-filter: blur(12px);
  border: 1px solid rgba(255, 255, 255, 0.1);
  box-shadow: 0 8px 32px 0 rgba(0, 0, 0, 0.37);
}
\`\`\`

By paying close attention to these parameters, we can craft interfaces that are both breathtakingly creative and highly accessible.`,
    author: {
      name: 'Suvo Dev',
      role: 'UI/UX Designer',
      avatar: 'https://picsum.photos/seed/suvopic/150/150'
    },
    relatedIds: ['design-system-scale-startup', 'figma-auto-layout-practices']
  },
  {
    id: 'figma-auto-layout-practices',
    title: 'Mastering Figma: Core Auto Layout Best Practices',
    category: 'Figma Tips',
    tags: ['Figma', 'Auto Layout', 'Workflow', 'Efficiency'],
    readTime: '4 min read',
    date: 'February 28, 2026',
    summary: 'A deep dive into building responsive, modular, and developer-friendly Figma layouts using nested Auto Layout configurations.',
    content: `Ask any frontend developer about their biggest design handoff nightmare, and they will likely mention "unstructured static elements in Figma".

Figma Auto Layout is not just a tool to keep your buttons looking aligned—it is a translation of how CSS Flexbox works. To build components that developers can instantly code with Tailwind, you must master these core Auto Layout practices.

### 1. Stop Using Fixed Widths
Unless you are building a fixed-size avatar, almost everything in your viewport should be set to **"Fill Container"** or **"Hug Contents"**.
* Use **"Fill Container"** to ensure elements grow with their parent card (crucial for responsive design).
* Use **"Hug Contents"** for dynamic content blocks like button labels and text fields.

### 2. Standardize Your Spacing (The 8pt Grid)
Avoid custom margins like \`13px\` or \`21px\`. Standardize your system using an 8-pixel spacing scale:
* **Micro-gaps:** \`4px\`, \`8px\` (for labels next to inputs).
* **Grid divisions:** \`16px\`, \`24px\` (for card paddings).
* **Layout separations:** \`32px\`, \`48px\`, \`64px\`.

### 3. Absolute Positioning is Not a Crime
Figma allows absolute positioning within Auto Layout frames. Use this for notifications badges, subtle decorative glows, or custom close buttons inside modals. This keeps your structures aligned while supporting creative layout offsets.`,
    author: {
      name: 'Suvo Dev',
      role: 'UI/UX Designer',
      avatar: 'https://picsum.photos/seed/suvopic/150/150'
    },
    relatedIds: ['future-of-glassmorphic-ui', 'design-system-scale-startup']
  },
  {
    id: 'designing-for-web-accessibility',
    title: 'Designing for Web Accessibility (WCAG 2.2) Made Simple',
    category: 'Accessibility',
    tags: ['Accessibility', 'WCAG', 'Inclusivity', 'Web Design'],
    readTime: '6 min read',
    date: 'January 15, 2026',
    summary: 'Practical actionable strategies to ensure your digital designs are fully accessible, highly readable, and legally compliant.',
    content: `Many designers treat accessibility as a boring post-design checklist. They build beautiful, low-contrast, highly experimental websites and then try to "fix" the colors just before launch.

Accessibility is a fundamental pillar of creative excellence. A design is only beautiful if everyone can read, navigate, and experience it. Here is how to incorporate WCAG 2.2 into your workflow effortlessly.

### 1. Contrast is King
To meet WCAG 2.2 AA standards:
* Text smaller than 18pt requires a contrast ratio of **4.5:1** against its background.
* Large titles (over 18pt or bold over 14pt) require a contrast ratio of **3:1**.
* Use tools like Stark or the built-in Figma contrast analyzers to check this on the fly.

### 2. Don't Rely on Color Alone
If an input is in an error state, do not just change the border color to red. Red-green colorblind users will miss it completely.
* Always add an **icon indicator** or a **text feedback message** (e.g., "Password must contain at least 8 characters") directly beneath the field.

### 3. Focus States are Creative Elements
Keyboard users navigate your app using the \`Tab\` key. If you hide the browser default focus ring without building a custom, beautifully styled replacement focus state, you make your app unusable for millions of people. Use high-contrast blue or sky outlines with proper offsets to make focus rings an aesthetic asset.`,
    author: {
      name: 'Suvo Dev',
      role: 'UI/UX Designer',
      avatar: 'https://picsum.photos/seed/suvopic/150/150'
    },
    relatedIds: ['future-of-glassmorphic-ui', 'design-system-scale-startup']
  },
  {
    id: 'design-system-scale-startup',
    title: 'How a Design System Can Scale Your Startup\'s UX',
    category: 'Design Systems',
    tags: ['Design Systems', 'Startups', 'Figma', 'Scaling'],
    readTime: '7 min read',
    date: 'December 20, 2025',
    summary: 'A complete blueprint on when and how a startup should establish its first unified design token library.',
    content: `Startups move at breakneck speeds. Features are designed on Monday, coded on Wednesday, and shipped on Friday. In this rapid race, design consistency is usually the first casualty.

If every new page introduces a slightly different shade of blue, another button style, and custom font weights, you build a massive mountain of visual debt. Here is how a lightweight design system scales your UX:

### Why Build a System Early?
* **Development Speed:** Developers stop asking "how much margin does this button have?". They just write \`<Button />\` and proceed.
* **Continuous Brand Perception:** Whether a user visits your pricing page, logs into their billing panel, or reads an email, they experience the exact same brand aesthetic.
* **Component Reusability:** When you update your primary brand color, it updates everywhere across your screens automatically.

### The Lean Design System Blueprint
Startups do not need a 500-component system like Shopify\'s Polaris. Start atomic and lean:
1. **Define Tokens:** Choose 5 core colors, 1 typography scale, and 3 standard spacing variables.
2. **Build Atomic Elements:** Create robust components for Buttons, Inputs, Checkboxes, and Badge indicators.
3. **Establish Design-to-Code Bridges:** Share a common Tailwind config configuration file with your developers. Keep the naming conventions in Figma perfectly matching your code classes.`,
    author: {
      name: 'Suvo Dev',
      role: 'UI/UX Designer',
      avatar: 'https://picsum.photos/seed/suvopic/150/150'
    },
    relatedIds: ['future-of-glassmorphic-ui', 'figma-auto-layout-practices']
  }
];

// 4. Testimonials Data
export const testimonials: Testimonial[] = [
  {
    id: 'test-1',
    name: 'Sarah Jenkins',
    role: 'CEO & Co-founder',
    company: 'Pulse Technologies',
    avatar: 'https://picsum.photos/seed/sarah/100/100',
    rating: 5,
    quote: 'Suvo completely revolutionized how our financial dashboard works. He simplified millions of complex data rows into a smooth, modular, glassmorphic visual system. Our user retention shot up by 42% in less than 3 months. I cannot recommend him enough!',
    videoUrl: 'https://picsum.photos/seed/v1/400/300',
    isSuccessStory: true
  },
  {
    id: 'test-2',
    name: 'Michael Torres',
    role: 'Product Owner',
    company: 'ZenSpace Wellness',
    avatar: 'https://picsum.photos/seed/torres/100/100',
    rating: 5,
    quote: 'We hired Suvo to redesign our wellness and meditation mobile app. He took the time to understand user anxiety triggers, delivering a dark-sky breathing loop that users absolutely adore. Our App Store reviews surged to 4.9 stars.',
    videoUrl: 'https://picsum.photos/seed/v2/400/300',
    isSuccessStory: true
  },
  {
    id: 'test-3',
    name: 'Elena Rostova',
    role: 'Lead Architect',
    company: 'Nexa Finance',
    avatar: 'https://picsum.photos/seed/elena/100/100',
    rating: 5,
    quote: 'Fintech is notoriously hard to design due to user anxiety and compliance clutter. Suvo created Nexa Wallet, an interface so trustworthy, lightning-fast, and beautiful that our P2P volume leaped by 180% within a month.',
    isSuccessStory: false
  },
  {
    id: 'test-4',
    name: 'Victoria Vance',
    role: 'Founder',
    company: 'Aura Jewelry House',
    avatar: 'https://picsum.photos/seed/victoria/100/100',
    rating: 5,
    quote: 'Aura felt like a cheap storefront before we brought Suvo in. He transformed our brand with an editorial e-commerce layout that reads like a fashion magazine. Our revenue went up by 55%, and visitors spend twice as much time on product stories.',
    isSuccessStory: true
  },
  {
    id: 'test-5',
    name: 'Darren Vance',
    role: 'VP of Content',
    company: 'Scribe AI Corp',
    avatar: 'https://picsum.photos/seed/darren/100/100',
    rating: 5,
    quote: 'Suvo solved the worst aspect of writing with AI: layout shifts and copy-paste friction. His inline context bubble makes writing with Scribe feel like magic. Autocomplete rates are at an all-time high of 82%.',
    isSuccessStory: false
  },
  {
    id: 'test-6',
    name: 'Marcus Kael',
    role: 'Creative Partner',
    company: 'Vanguard Agency',
    avatar: 'https://picsum.photos/seed/marcus/100/100',
    rating: 5,
    quote: 'Whenever our agency has a high-value client that demands out-of-this-world visuals paired with bulletproof UX, we call Suvo. He is incredibly professional, keeps deadlines, and delivers spectacular results.',
    isSuccessStory: false
  }
];

// 5. Timeline Data
export const timelineData: TimelineItem[] = [
  {
    id: 'time-1',
    year: '2024 - Present',
    title: 'Lead UI/UX & Web Designer',
    organization: 'Freelance & Agency Collaborations',
    type: 'experience',
    description: 'Designed and deployed high-converting SaaS platforms, intuitive mobile interfaces, and conversion-focused web products for over 40 global clients, raising user retention and sales conversions.'
  },
  {
    id: 'time-2',
    year: '2022 - 2024',
    title: 'UI/UX Designer',
    organization: 'Apex Software Solutions',
    type: 'experience',
    description: 'Spearheaded mobile wellness applications and financial dashboard interfaces. Constructed and managed atomic Figma design systems that reduced engineering handoff times by 40%.'
  },
  {
    id: 'time-3',
    year: '2020 - 2022',
    title: 'Frontend Developer & WordPress Designer',
    organization: 'PixelCraft Creative Agency',
    type: 'experience',
    description: 'Designed custom responsive web interfaces and coded lightweight interactive frontend views using React, Tailwind CSS, and headless WordPress setups.'
  },
  {
    id: 'time-4',
    year: '2022',
    title: 'Google UX Design Professional Certificate',
    organization: 'Coursera / Google',
    type: 'certification',
    description: 'Rigorous 6-month curriculum covering end-to-end user research methods, persona construction, accessibility testing, paper sketching, wireframing, and interactive prototyping.'
  },
  {
    id: 'time-5',
    year: '2019 - 2022',
    title: 'B.Sc. in Computer Science',
    organization: 'Eastern University of Technology',
    type: 'education',
    description: 'Acquired core competencies in data structures, human-computer interaction (HCI), frontend engineering, and algorithms.'
  },
  {
    id: 'time-6',
    year: '2025',
    title: 'CSS Design Awards - Best UI/UX Portfolio',
    organization: 'CSSDA Panel',
    type: 'award',
    description: 'Recognized for visual distinction, high accessibility integration, and creative motion-based interface flows.'
  }
];

export const funFacts = [
  { emoji: '☕', label: 'Coffee Consumed', value: '1,420+ Cups' },
  { emoji: '🎧', label: 'Lofi Listening Hours', value: '2,800+ Hours' },
  { emoji: '🎨', label: 'Figma Components Built', value: '4,500+' },
  { emoji: '🚲', label: 'Weekend Cycling Trips', value: '84 Trips' },
  { emoji: '🎮', label: 'Retro Indie Games Beaten', value: '42 Games' }
];

export const clientLogos = [
  { name: 'Pulse Tech', logo: 'Pulse' },
  { name: 'ZenSpace', logo: 'ZenSpace' },
  { name: 'Nexa Finance', logo: 'Nexa' },
  { name: 'Aura Luxury', logo: 'Aura' },
  { name: 'Scribe AI', logo: 'Scribe' },
  { name: 'Vanguard', logo: 'Vanguard' }
];
