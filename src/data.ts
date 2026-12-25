import { Project, PersonalInfo, CodingProject, WorkExperience, SkillCategory, ProjectCategoryKey } from './types';

// Engineering Web Platform Mockups (preserved for Coding Projects section)
import ccdiWebsiteMockupImg from './assets/images/engineering/ccdi_website_mockup.webp';
import taichiWebsiteMockupImg from './assets/images/engineering/taichi_website_mockup.webp';

// T-Shirt & Apparel Artwork (27 transparent PNG/WebP designs)
import pickleballKingImg from './assets/images/tshirts/pickleball-king.webp';
import pickleballQueenImg from './assets/images/tshirts/pickleball-queen.webp';
import pickleballNinjaImg from './assets/images/tshirts/pickleball-ninja.webp';
import femalePickleballImg from './assets/images/tshirts/female-pickleball.webp';
import whoseServePlayerImg from './assets/images/tshirts/whose-serve-player.webp';
import heavyDinkerImg from './assets/images/tshirts/heavy-dinker.webp';
import notArguingImg from './assets/images/tshirts/not-arguing-just-explaining.png';
import grandpaPickleballImg from './assets/images/tshirts/grandpa-loves-pickleball.webp';
import pickleballStickmanImg from './assets/images/tshirts/pickleball-stickman.webp';
import mayThePaddleImg from './assets/images/tshirts/may-the-paddle-be-with-you.webp';
import chasingMyDreamsImg from './assets/images/tshirts/chasing-my-dreams.png';
import mindOfItsOwnImg from './assets/images/tshirts/mind-of-its-own.webp';
import lifeIsAPickleImg from './assets/images/tshirts/life-is-a-pickle.webp';
import perfectServeImg from './assets/images/tshirts/perfect-serve.webp';
import pickleballHorizonsImg from './assets/images/tshirts/pickleball-horizons.webp';
import howeverYouLookImg from './assets/images/tshirts/however-you-look-at-it.webp';
import ifItWasntForPickleballImg from './assets/images/tshirts/if-it-wasnt-for-pickleball.webp';
import jollyEnoughStarImg from './assets/images/tshirts/jolly-enough-star.webp';
import jollyEnoughCloseupImg from './assets/images/tshirts/jolly-enough-closeup.webp';
import jollyEnoughGiftsImg from './assets/images/tshirts/jolly-enough-gifts.webp';
import geniusLoadingImg from './assets/images/tshirts/genius-loading.webp';
import geniusBeaverImg from './assets/images/tshirts/genius-beaver.webp';
import trustMeKnowEverythingImg from './assets/images/tshirts/trust-me-i-know-everything.webp';
import apparentlyAttitudeImg from './assets/images/tshirts/apparently-has-attitude.webp';
import grumpyOldManKillinItImg from './assets/images/tshirts/grumpy-old-man-killin-it.webp';
import mindThinks25Img from './assets/images/tshirts/mind-thinks-25.webp';
import certifiedClassicImg from './assets/images/tshirts/certified-classic.webp';

export interface ShowcaseCategoryMeta {
  key: Exclude<ProjectCategoryKey, 'all'>;
  index: string;
  label: string;
  shortLabel: string;
  description: string;
  viewerLabel: string;
}

/**
 * Ordered showcase section definitions.
 * Adding projects with a matching categoryKey automatically populates that section.
 */
export const SHOWCASE_CATEGORIES: ShowcaseCategoryMeta[] = [
  {
    key: 'apparel',
    index: '01',
    label: 'T-Shirt & Apparel Design',
    shortLabel: 'T-Shirts',
    description:
      'Scroll through four original graphic tee collections to swap artwork directly on the live 3D heavyweight crewneck mockup, or open the studio for left/right orbit, colorways, and print art.',
    viewerLabel: 'Scroll 3D Mockup',
  },
  {
    key: 'brand-identity',
    index: '02',
    label: 'Brand Identity & Logos',
    shortLabel: 'Branding',
    description:
      'Original brand marks and precision vector redraws shown across full-color, all-white, and all-black finishes—scroll to lock the gallery and glide horizontally through all 12 identities.',
    viewerLabel: 'Horizontal Scroll',
  },
  {
    key: 'brochures',
    index: '03',
    label: 'Brochures & Editorial Print',
    shortLabel: 'Brochures',
    description:
      'Multi-page corporate brochures, technical spec sheets, and sales collateral presented in an interactive page-turning 3D flipbook.',
    viewerLabel: '3D Flipbook',
  },
  {
    key: 'stationery',
    index: '04',
    label: 'Business Cards & Stationery',
    shortLabel: 'Cards',
    description:
      'Executive calling cards, letterheads, and print-ready corporate stationery with tactile specular lighting inspection.',
    viewerLabel: '3D Tactile Card',
  },
  {
    key: 'packaging-3d',
    index: '05',
    label: '3D Packaging & Spatial',
    shortLabel: '3D Packaging',
    description:
      'Container labels, industrial packaging mockups, and Blender 3D exhibition booth spatial layouts.',
    viewerLabel: '3D Studio Pedestal',
  },
  {
    key: 'print-displays',
    index: '06',
    label: 'Print Layouts & Displays',
    shortLabel: 'Print Layouts',
    description:
      'Exhibition banners, magazine advertisements, desktop calendars, corporate notebooks, calling cards, and employee IDs organized by print format.',
    viewerLabel: 'Categorized Print',
  },
  {
    key: 'web-ui',
    index: '07',
    label: 'Web & UI Prototypes',
    shortLabel: 'Web UI',
    description:
      'Responsive corporate web interfaces and interactive digital product prototypes staged inside a 3D glass browser frame.',
    viewerLabel: '3D Browser Frame',
  },
];

export const personalInfo: PersonalInfo = {
  name: "Patrick John Galang",
  titles: ["Design Technologist", "Digital & Web Designer", "React Developer", "IT Administrator"],
  location: "Dau, Mabalacat City, Pampanga, Philippines",
  emails: ["patrickgalang.2024@gmail.com"],
  phones: ["(+63) 992 108 8936"],
  summary: "I bridge the gap between design and engineering. I craft high-impact brand systems and UI layouts, seamlessly translating them into scalable, high-performance React applications.",
  designBio: "As a Design Technologist with 7+ years of experience, I bridge high-end commercial design with pixel-perfect technical execution. I specialize in crafting clean, high-impact web layouts, brand identity systems, digital marketing assets, and 3D product mockups while engineering responsive React applications.",
  devBio: "On the engineering front, I build clean, fast, and responsive web applications with React, TypeScript, and Vite. My background in commercial graphic design allows me to accurately interpret visual brand identities and provided UI mockups, translating them directly into precise React components using proper state management, React hooks, and Atomic Design architecture."
};

export const codingProjects: CodingProject[] = [
  {
    id: "3d-ideation",
    title: "3D Ideation & Manufacturing Web App",
    subtitle: "React | Vite | Gen AI SDK | Bambu Lab Hardware",
    techStack: ["React", "Vite", "Gen AI SDK", "Bambu Lab Hardware", "Atomic Design", "React Hooks"],
    description: "Developed a custom React web application integrated with generative AI to generate creative 3D product designs, directly facilitating localized manufacturing.",
    highlights: [
      "Orchestrated multi-agent workflows utilizing the Google Gen AI SDK.",
      "Configured Vite environment variables and organized project files rigorously using Atomic Design principles.",
      "Managed localized manufacturing workflows utilizing automated Bambu Lab P2S printing hardware to produce the generated structural designs."
    ],
    tag: "Featured AI Web App",
    githubUrl: "https://github.com/PatrickJCG/3D-Ideation.git"
  },
  {
    id: "ccdi-website",
    title: "Clarkbase Construction Dev't Inc. (CCDI) Web Platform",
    subtitle: "React | TypeScript | Tailwind CSS | Vite",
    techStack: ["React", "TypeScript", "Tailwind CSS", "Vite", "Atomic Design"],
    description: "Developed the initial corporate web platform featuring structured project portfolios, construction service breakdowns, and modern interactive UI components.",
    highlights: [
      "Architected clean component layouts using the Atomic Design structure for strict modularity.",
      "Implemented a responsive, type-safe interface utilizing Tailwind CSS and TypeScript.",
      "Interpreted visual branding into scalable developer handoffs."
    ],
    tag: "Corporate Web Platform",
    imageUrl: ccdiWebsiteMockupImg,
    demoUrl: "https://ccdi-website.vercel.app/",
    githubUrl: "https://github.com/patrickgalang/ccdi-website"
  },
  {
    id: "taichi-website",
    title: "Tai Chi Newtech Inc. Corporate Showcase",
    subtitle: "React | TypeScript | Tailwind CSS | Vite",
    techStack: ["React", "TypeScript", "Tailwind CSS", "Vite", "Atomic Design"],
    description: "Created the digital web platform design featuring specialized agricultural product catalogs, animal feed additive specifications, and corporate branding assets.",
    highlights: [
      "Seamlessly translated Tai Chi's brand identity and B2B marketing assets into technical product specifications.",
      "Structured the interface with scalable React & TypeScript components built with Atomic Design architecture."
    ],
    tag: "Product & Corporate Web Showcase",
    imageUrl: taichiWebsiteMockupImg,
    demoUrl: "https://taichi-website-l6kx.vercel.app/",
    githubUrl: "https://github.com/patrickgalang/taichi-newtech-showcase"
  },
  {
    id: "internal-automations",
    title: "Internal Business & Workflow Automations",
    subtitle: "DingTalk Workflows | Spreadsheet Logic | Operations Architecture",
    techStack: ["DingTalk Workflows", "Spreadsheet Logic", "Workflow Architecture", "Process Automation"],
    description: "Built internal operational systems and automated workflows to streamline company processes, approvals, financial calculations, and inventory tracking.",
    highlights: [
      "Designed automated DingTalk form workflows (Travel, Leave, IT Requisitions, Expense Requests), architecting strict initiator-to-approver hierarchies.",
      "Developed functional spreadsheet logic to automate marketing fee calculations, client invoicing, and inventory management."
    ],
    tag: "Internal Operational Tool"
  },
  {
    id: "rick-and-morty-api-explorer",
    title: "Rick and Morty REST API Explorer",
    subtitle: "React 19 | Vite 8 | React Router 7 | REST API | CSS Architecture",
    techStack: ["React 19", "Vite 8", "React Router 7", "REST API", "CSS Architecture"],
    description: "A personal technical sandbox project developed to master modern React 19 architecture. Engineered a responsive web application leveraging a RESTful API to execute real-time data querying, multi-criteria filtering, and persistent data tracking.",
    highlights: [
      "Added saved bookmarks that sync across browser sessions.",
      "Added multi-page routing with React Router 7, including dynamic detail pages and clean error handling for API calls.",
      "Built a fast, mobile-friendly layout with CSS Grid, Flexbox, loading states, and lightweight SVG icons."
    ],
    tag: "REST API Web Application",
    githubUrl: "https://github.com/PatrickJCG/rick-and-morty-explorer.git"
  }
];

export const workExperiences: WorkExperience[] = [
  {
    company: "Tai Chi Newtech Inc. & Clarkbase Construction (CCDI)",
    role: "GRAPHIC DESIGNER & MARKETING ASSOCIATE",
    roleByMode: {
      hybrid: "GRAPHIC DESIGNER & MARKETING ASSOCIATE",
      dev: "IT ADMINISTRATOR & FRONT-END SUPPORT",
      design: "GRAPHIC DESIGNER & MARKETING ASSOCIATE",
    },
    period: "Dec 2018 - Feb 2026",
    location: "Pampanga, Philippines",
    itResponsibilities: [
      "Web & Digital Assets: Built responsive web showcase pages and product catalogs on Vercel to support B2B sales presentations.",
      "Workflow & Tracking: Managed design queues, asset handoffs, and deadlines in Trello, and set up DingTalk forms to speed up team approvals.",
      "Reporting & Tools: Built Excel tools to track inventory, calculate marketing service fees, and speed up monthly reports."
    ],
    designResponsibilities: [
      {
        title: "VISUAL LAYOUTS & TEMPLATES",
        description: "Designed B2B brochures, catalogs, and pitch decks. Created reusable templates to keep brand visuals consistent across print and digital."
      },
      {
        title: "ASSET & PRINT MANAGEMENT",
        description: "Organized vector assets, fonts, and print-ready files for vendors, keeping CMYK print and RGB digital files neatly separated."
      }
    ],
    devFocusItems: [
      {
        title: "Web Catalog & RFQ Site",
        description: "Built and deployed a responsive React website for CCDI on Vercel to replace paper quotation forms."
      },
      {
        title: "Workflow Automation",
        description: "Created DingTalk digital forms and Excel VBA macros to cut down manual data entry."
      },
      {
        title: "Systems & Access Admin",
        description: "Managed Microsoft 365 (Exchange, Entra ID), role-based access (RBAC), and Bluehost/cPanel hosting."
      }
    ],
    designFocusItems: [
      {
        title: "Brand & Vector Assets",
        description: "Designed logos, vector illustrations, and typography systems for agricultural, truck, and construction lines."
      },
      {
        title: "Print & Pre-Press",
        description: "Produced print-ready catalogs, brochures, and spec sheets, coordinating with vendors for accurate CMYK color."
      },
      {
        title: "3D Product Mockups",
        description: "Created 3D equipment renders in Blender to support sales decks and marketing demos."
      },
      {
        title: "Digital & Retouching",
        description: "Handled photo retouching, layout templates, and campaign visuals using Photoshop, Illustrator, and Canva."
      }
    ],
    generalResponsibilities: []
  }
];

export const devSkillCategories: SkillCategory[] = [
  {
    category: "Frontend Engineering",
    skills: [
      { name: "React", badge: "Framework" },
      { name: "TypeScript", badge: "Typed JS" },
      { name: "Tailwind CSS", badge: "Styling" },
      { name: "Vite", badge: "Build Tool" },
      { name: "Git", badge: "VCS" },
      { name: "HTML5 / CSS3", badge: "Semantic Web" }
    ]
  },
  {
    category: "Architecture & Logic",
    skills: [
      { name: "Atomic Design", badge: "Architecture" },
      { name: "React Hooks", badge: "State Management" },
      { name: "API Integrations", badge: "Connections" },
      { name: "State Management", badge: "Logic" },
      { name: "Excel Data Workflows", badge: "Automation" }
    ]
  },
  {
    category: "AI & Development Infrastructure",
    skills: [
      { name: "Antigravity IDE", badge: "Agentic AI Coding" },
      { name: "Google Gen AI SDK", badge: "AI SDK" },
      { name: "Prompt Engineering", badge: "AI Workflows" },
      { name: "Cloud Hosting", badge: "Deployment" }
    ]
  },
  {
    category: "Design Interpretation",
    skills: [
      { name: "Canva Pro", badge: "Layout & Assets" },
      { name: "Typography Selection", badge: "Tokens" },
      { name: "Layout Optimization", badge: "UI Precision" },
      { name: "Adobe XD", badge: "Basic Prototyping" }
    ]
  }
];

export const skillCategories: SkillCategory[] = [
  {
    category: "Design & Prototyping",
    skills: [
      { name: "Figma", badge: "UI/UX & Prototyping" },
      { name: "Photoshop", badge: "Digital Graphics" },
      { name: "Illustrator", badge: "Vector & Branding" },
      { name: "Blender 3D", badge: "3D Visuals & Mockups" },
      { name: "Fresco", badge: "Digital Artwork" },
      { name: "Adobe XD", badge: "UI Prototyping" },
      { name: "Canva", badge: "Digital Layouts" },
      { name: "MS PowerPoint", badge: "B2B Pitch Decks" },
      { name: "Typography", badge: "Design System" },
      { name: "CapCut", badge: "Video Production" }
    ]
  },
  {
    category: "Engineering",
    skills: [
      { name: "React", badge: "Framework" },
      { name: "TypeScript", badge: "Typed JS" },
      { name: "Tailwind CSS", badge: "Styling" },
      { name: "JavaScript", badge: "Language" },
      { name: "Vite", badge: "Build Tool" },
      { name: "HTML5 / CSS3", badge: "Semantic Web" },
      { name: "Git", badge: "VCS" },
      { name: "npm", badge: "Package Manager" },
      { name: "Atomic Design", badge: "Architecture" },
      { name: "React Hooks", badge: "State Management" },
      { name: "API Integrations", badge: "Connections" }
    ]
  },
  {
    category: "AI & Infrastructure",
    skills: [
      { name: "Antigravity IDE", badge: "Agentic AI Coding" },
      { name: "Gen AI SDK / Gemini", badge: "AI Agents" },
      { name: "ChatGPT", badge: "AI Productivity" },
      { name: "Adobe Firefly", badge: "Generative AI" },
      { name: "Cloud Hosting (Bluehost)", badge: "Infrastructure" },
      { name: "IT Security Basics", badge: "Security" },
      { name: "Workflow Automation", badge: "Operations" },
      { name: "Software Evaluation", badge: "Tech Ops" },
      { name: "DingTalk & Trello", badge: "Team Management" }
    ]
  }
];

export const hybridCodingProjects: CodingProject[] = [
  {
    id: "3d-ideation",
    title: "3D Ideation & Manufacturing Web App",
    subtitle: "React | Vite | Gen AI SDK | Bambu Lab Hardware",
    techStack: ["React", "Vite", "Gen AI SDK", "Bambu Lab Hardware", "React Hooks"],
    description: "Built a React web app using generative AI to sketch 3D product ideas and prepare them for local 3D printing.",
    highlights: [
      "Connected multi-step AI prompts with the Google Gen AI SDK.",
      "Set up Vite environment configs and reusable React components.",
      "Ran local test prints using Bambu Lab P2S hardware to check generated parts."
    ],
    tag: "AI Web App",
    githubUrl: "https://github.com/PatrickJCG/3D-Ideation.git"
  },
  {
    id: "ccdi-website",
    title: "Clarkbase Construction Dev't Inc. (CCDI) Web Platform",
    subtitle: "React | TypeScript | Tailwind CSS | Vite",
    techStack: ["React", "TypeScript", "Tailwind CSS", "Vite"],
    description: "Built the corporate website showing project portfolios, construction services, and contact/quotation sections.",
    highlights: [
      "Organized clean, reusable React components with TypeScript.",
      "Built a responsive layout using Tailwind CSS and deployed it on Vercel.",
      "Turned brand logos and print layouts into working web pages."
    ],
    tag: "Corporate Website",
    imageUrl: ccdiWebsiteMockupImg,
    demoUrl: "https://ccdi-website.vercel.app/",
    githubUrl: "https://github.com/patrickgalang/ccdi-website"
  },
  {
    id: "taichi-website",
    title: "Tai Chi Newtech Inc. Corporate Showcase",
    subtitle: "React | TypeScript | Tailwind CSS | Vite",
    techStack: ["React", "TypeScript", "Tailwind CSS", "Vite"],
    description: "Built a product showcase site featuring agricultural catalogs, feed additive specs, and company branding.",
    highlights: [
      "Adapted Tai Chi's print catalogs and product sheets into clear web specs.",
      "Built responsive React and TypeScript pages for desktop and mobile viewing."
    ],
    tag: "Product Showcase Site",
    imageUrl: taichiWebsiteMockupImg,
    demoUrl: "https://taichi-website-l6kx.vercel.app/",
    githubUrl: "https://github.com/patrickgalang/taichi-newtech-showcase"
  },
  {
    id: "internal-automations",
    title: "Internal Business & Workflow Automations",
    subtitle: "DingTalk Forms | Excel VBA | Workflow Automation",
    techStack: ["DingTalk Forms", "Excel VBA", "Workflow Automation"],
    description: "Built internal approval forms and spreadsheet tools to cut down manual entry across approvals, invoicing, and inventory.",
    highlights: [
      "Set up DingTalk approval forms for travel, leave, and department expenses.",
      "Built Excel VBA macros to track inventory, calculate fees, and speed up monthly reports."
    ],
    tag: "Internal Tool"
  },
  {
    id: "rick-and-morty-api-explorer",
    title: "Rick and Morty REST API Explorer",
    subtitle: "React 19 | Vite 8 | React Router 7 | REST API | CSS",
    techStack: ["React 19", "Vite 8", "React Router 7", "REST API", "CSS"],
    description: "A personal React 19 project connecting to a REST API for live search, filtering, and saved bookmarks.",
    highlights: [
      "Added saved bookmarks that sync across browser sessions.",
      "Added multi-page routing with React Router 7, including dynamic detail pages and clean error handling for API calls.",
      "Built a fast, mobile-friendly layout with CSS Grid, Flexbox, loading states, and lightweight SVG icons."
    ],
    tag: "REST API Web App",
    githubUrl: "https://github.com/PatrickJCG/rick-and-morty-explorer.git"
  }
];

export const hybridSkillCategories: SkillCategory[] = [
  {
    category: "DESIGN & 3D",
    skills: [
      { name: "Photoshop" },
      { name: "Illustrator" },
      { name: "InDesign" },
      { name: "Fresco" },
      { name: "Blender 3D" },
      { name: "Print & Pre-Press" },
      { name: "Canva" },
      { name: "CapCut" }
    ]
  },
  {
    category: "WEB & DIGITAL",
    skills: [
      { name: "HTML5 / CSS3" },
      { name: "JavaScript" },
      { name: "React" },
      { name: "Tailwind CSS" },
      { name: "Figma" },
      { name: "Adobe XD" },
      { name: "Vercel" },
      { name: "Git / GitHub" }
    ]
  },
  {
    category: "MARKETING & WORKFLOW",
    skills: [
      { name: "MS PowerPoint" },
      { name: "Excel VBA" },
      { name: "Trello" },
      { name: "DingTalk Forms" },
      { name: "Adobe Firefly" },
      { name: "ChatGPT / Gemini" },
      { name: "Photo Retouching" },
      { name: "CMYK & RGB Prep" }
    ]
  }
];

const makeBrochurePages = (slug: string, count: number): string[] =>
  Array.from({ length: count }, (_, i) => `/brochures/${slug}/p${String(i + 1).padStart(2, '0')}.jpg`);

const makeLogoGallery = (slug: string) => [
  { label: 'All-White Mark', imageUrl: `/logos/${slug}/white.png`, surface: 'dark' as const },
  { label: 'All-Black Mark', imageUrl: `/logos/${slug}/black.png`, surface: 'light' as const },
  { label: 'Full Color', imageUrl: `/logos/${slug}/color.png`, surface: 'light' as const },
];

const makePrintPages = (slug: string, count: number): string[] =>
  Array.from({ length: count }, (_, i) => `/prints/${slug}/p${String(i + 1).padStart(2, '0')}.jpg`);

const MONTH_LABELS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

/**
 * Active visual design projects.
 * Populated with 4 merged T-Shirt & Apparel collections (27 transparent PNGs),
 * 12 Brand Identity logos (7 Original Marks + 5 Vector Redraw),
 * 26 deduplicated Brochures & Catalogs across 4 sub-categories (211 total rendered pages),
 * and 12 Print Layouts & Displays projects (66 rendered print sheets).
 */
export const projects: Project[] = [
  {
    id: 'apparel-pickleball-icons',
    title: 'Pickleball Heroes & Lifestyle',
    categoryKey: 'apparel',
    categoryLabel: 'T-Shirt & Apparel Design',
    viewerType: 'apparel-3d',
    viewerBadge: '3D Apparel Studio',
    badge: '9 Designs',
    description: 'Nine energetic character, mascot, and scenic emblem tees celebrating pickleball culture—combining comic crown art, dynamic action portraits, and outdoor lifestyle crests.',
    highlights: [
      'Merged Heroes & Lifestyle series: King, Queen, Ninja, Action & 5 Lifestyle & community emblems',
      'Live horizontal 3D rotating crewneck mockup with 5 cotton colorways',
      'High-resolution isolated artwork view for print inspection'
    ],
    imageUrl: pickleballKingImg,
    apparelDesigns: [
      { id: 'king', title: 'Pickleball King', subtitle: 'Comic halftone crown & paddle emblem', artworkUrl: pickleballKingImg, defaultColor: 'black' },
      { id: 'queen', title: 'Pickleball Queen', subtitle: 'Dynamic crown illustration & bold lettering', artworkUrl: pickleballQueenImg, defaultColor: 'black' },
      { id: 'ninja', title: 'Pickleball Ninja', subtitle: 'Chibi mascot graphic with bold crimson backdrop', artworkUrl: pickleballNinjaImg, defaultColor: 'black' },
      { id: 'female-action', title: 'Court Action Illustration', subtitle: 'Stylized mid-swing sports art', artworkUrl: femalePickleballImg, defaultColor: 'black' },
      { id: 'life-is-a-pickle', title: 'Life Is A Pickle — Play Ball', subtitle: 'Dynamic court net & splash graphic', artworkUrl: lifeIsAPickleImg, defaultColor: 'black' },
      { id: 'perfect-serve', title: 'The Perfect Serve', subtitle: 'Alpine silhouette & circular crest', artworkUrl: perfectServeImg, defaultColor: 'black' },
      { id: 'horizons', title: 'Pickleball Horizons', subtitle: 'Crisp navy & cyan mountain badge', artworkUrl: pickleballHorizonsImg, defaultColor: 'black' },
      { id: 'however-you-look', title: 'However You Look At It…', subtitle: 'Vibrant tri-color splash composition', artworkUrl: howeverYouLookImg, defaultColor: 'black' },
      { id: 'if-it-wasnt-for-pickleball', title: "If It Wasn't For Pickleball", subtitle: 'Community dome emblem & twin paddles', artworkUrl: ifItWasntForPickleballImg, defaultColor: 'black' },
    ],
    tags: ['3D Apparel Mockup', 'Heroes & Lifestyle', 'Pickleball', 'Series (9)'],
  },
  {
    id: 'apparel-court-humor-mascots',
    title: 'Court Humor & Beaver Mascots',
    categoryKey: 'apparel',
    categoryLabel: 'T-Shirt & Apparel Design',
    viewerType: 'apparel-3d',
    viewerBadge: '3D Apparel Studio',
    badge: '8 Designs',
    description: 'Eight playful court-side humor and mascot graphic tees—pairing witty pickleball jokes, expressive portraits, and the sci-fi beaver paddle trio in one cohesive collection.',
    highlights: [
      'Merged Court Humor & Beaver Sci-Fi series (8 original tees)',
      'Interactive 3D left/right garment showcase with colorway switcher',
      'Balanced chest-zone placement calibrated for heavyweight cotton tees'
    ],
    imageUrl: whoseServePlayerImg,
    apparelDesigns: [
      { id: 'whose-serve-player', title: 'Whose Serve? (Player)', subtitle: 'Teal badge cartoon humor tee', artworkUrl: whoseServePlayerImg, defaultColor: 'black' },
      { id: 'heavy-dinker', title: 'Warning: Heavy Dinker', subtitle: 'Bold two-tone action silhouette sign', artworkUrl: heavyDinkerImg, defaultColor: 'black' },
      { id: 'not-arguing', title: 'Not Arguing, Just Explaining!!', subtitle: 'Expressive comic visor portrait', artworkUrl: notArguingImg, defaultColor: 'black' },
      { id: 'grandpa', title: 'Just a Grandpa Who Loves Pickleball', subtitle: 'Heroic sunburst character tee', artworkUrl: grandpaPickleballImg, defaultColor: 'black' },
      { id: 'stickman', title: 'Pickleball Stickman Heart', subtitle: 'Simple hand-drawn progression art', artworkUrl: pickleballStickmanImg, defaultColor: 'black' },
      { id: 'may-the-paddle', title: 'May The Paddle Be With You', subtitle: 'Galaxy lightsaber-paddle showdown', artworkUrl: mayThePaddleImg, defaultColor: 'black' },
      { id: 'chasing-dreams', title: 'Chasing My Dreams', subtitle: 'Kinetic lime & cyan motion rings', artworkUrl: chasingMyDreamsImg, defaultColor: 'black' },
      { id: 'mind-of-its-own', title: 'A Mind of Its Own', subtitle: 'Whimsical wandering-ball cartoon', artworkUrl: mindOfItsOwnImg, defaultColor: 'black' },
    ],
    tags: ['3D Apparel Mockup', 'Humor & Mascots', 'Character Art', 'Series (8)'],
  },
  {
    id: 'apparel-holiday-cat',
    title: 'Holiday Grumpy Cat',
    categoryKey: 'apparel',
    categoryLabel: 'T-Shirt & Apparel Design',
    viewerType: 'apparel-3d',
    viewerBadge: '3D Apparel Studio',
    badge: '3 Designs',
    description: 'A seasonal trio of deadpan black-cat holiday graphics blending sarcastic charm with festive color gradients, tangled string lights, and expressive cartoon silhouettes.',
    highlights: [
      '3 festive variants designed for seasonal merch drops',
      'High-contrast highlights built specifically for dark & pine shirts',
      'Interactive 3D lighting sweep showing print color richness'
    ],
    imageUrl: jollyEnoughStarImg,
    apparelDesigns: [
      { id: 'jolly-star', title: 'Jolly Enough? — Star Edition', subtitle: 'Tangled fairy lights & skeptical glare', artworkUrl: jollyEnoughStarImg, defaultColor: 'black' },
      { id: 'jolly-closeup', title: 'Jolly Enough? — Close-Up', subtitle: 'Bold gradient title & snowy tree frame', artworkUrl: jollyEnoughCloseupImg, defaultColor: 'black' },
      { id: 'jolly-gifts', title: 'Jolly Enough? — Gift Stack', subtitle: 'Snowfall scene with holiday presents', artworkUrl: jollyEnoughGiftsImg, defaultColor: 'black' },
    ],
    tags: ['3D Apparel Mockup', 'Holiday Merch', 'Cat Art', 'Series (3)'],
  },
  {
    id: 'apparel-attitude-classics',
    title: 'Attitude, Wit & Classics',
    categoryKey: 'apparel',
    categoryLabel: 'T-Shirt & Apparel Design',
    viewerType: 'apparel-3d',
    viewerBadge: '3D Apparel Studio',
    badge: '7 Designs',
    description: 'Seven bold novelty and vintage statement tees spanning classic automotive nostalgia, grumpy-old-man comedy, witty genius tropes, and snappy character portraits.',
    highlights: [
      '7 versatile statement graphics across retro, comic & mascot styles',
      'Seamless carousel switching directly onto the live 3D garment',
      'Includes standalone print art inspection via 180° flip'
    ],
    imageUrl: certifiedClassicImg,
    apparelDesigns: [
      { id: 'certified-classic', title: 'Certified Classic', subtitle: 'Vintage cruiser & script crest emblem', artworkUrl: certifiedClassicImg, defaultColor: 'black' },
      { id: 'grumpy-killin-it', title: 'Grumpy Old Man — Killin\' It', subtitle: 'Carnival high-striker cartoon comedy', artworkUrl: grumpyOldManKillinItImg, defaultColor: 'black' },
      { id: 'genius-beaver', title: 'Trust Me I Am A Genius (Beaver)', subtitle: 'Graduate beaver & Rubik\'s cube art', artworkUrl: geniusBeaverImg, defaultColor: 'black' },
      { id: 'genius-loading', title: 'Genius Loading…', subtitle: 'Highlighter marker & progress-bar gag', artworkUrl: geniusLoadingImg, defaultColor: 'black' },
      { id: 'know-everything', title: 'Trust Me, I Know Everything', subtitle: 'Shades & sparkle shrug portrait', artworkUrl: trustMeKnowEverythingImg, defaultColor: 'black' },
      { id: 'attitude', title: 'Apparently This One Has Attitude', subtitle: 'Skeptical doctor & stethoscope cartoon', artworkUrl: apparentlyAttitudeImg, defaultColor: 'black' },
      { id: 'mind-thinks-25', title: 'Mind Thinks 25, Body Thinks Otherwise', subtitle: 'Lightbulb gag & tired realism tee', artworkUrl: mindThinks25Img, defaultColor: 'black' },
    ],
    tags: ['3D Apparel Mockup', 'Statement Tees', 'Retro Classic', 'Series (7)'],
  },

  // ─── BRAND IDENTITY & LOGOS · ORIGINAL MARKS (5) ───────────────────────────
  {
    id: 'logo-animalmd',
    title: 'AnimalMD Veterinary Center',
    categoryKey: 'brand-identity',
    logoSubCategory: 'original-marks',
    categoryLabel: 'Original Mark',
    viewerType: 'studio-stage',
    viewerBadge: 'Brand Mark Stage',
    badge: 'Original Mark',
    description: 'Horizontal brand mark for AnimalMD Veterinary Center combining a friendly clinician silhouette, companion animals, and a stethoscope framing a cross emblem.',
    highlights: [
      'Balanced horizontal lockup engineered for clinic signage & headers',
      'Delivered in full-color, all-white & all-black monochrome cuts',
      'Clean negative-space silhouettes readable at small favicon sizes'
    ],
    imageUrl: '/logos/animalmd/color.png',
    logoWhiteUrl: '/logos/animalmd/white.png',
    logoBlackUrl: '/logos/animalmd/black.png',
    gallery: makeLogoGallery('animalmd'),
    tags: ['Original Mark', 'Veterinary', 'Horizontal Lockup', 'Monochrome Ready'],
  },
  {
    id: 'logo-ccdi',
    title: "Clarkbase Construction Dev't Inc.",
    categoryKey: 'brand-identity',
    logoSubCategory: 'original-marks',
    categoryLabel: 'Original Mark',
    viewerType: 'studio-stage',
    viewerBadge: 'Brand Mark Stage',
    badge: 'Original Mark',
    description: 'Architectural wordmark emblem for CCDI featuring bold perspective-angled lettering beneath a structural gable roofline and solid corporate name bar.',
    highlights: [
      'Industrial roofline geometry expressing construction strength',
      'High-contrast knocked-out banner typography for print & hard hats',
      'Exported with crisp all-white and all-black variants'
    ],
    imageUrl: '/logos/ccdi/color.png',
    logoWhiteUrl: '/logos/ccdi/white.png',
    logoBlackUrl: '/logos/ccdi/black.png',
    gallery: makeLogoGallery('ccdi'),
    tags: ['Original Mark', 'Construction', 'Architectural Emblem', 'Monochrome Ready'],
  },
  {
    id: 'logo-taichi',
    title: 'Tai Chi Newtech Inc.',
    categoryKey: 'brand-identity',
    logoSubCategory: 'original-marks',
    categoryLabel: 'Original Mark',
    viewerType: 'studio-stage',
    viewerBadge: 'Brand Mark Stage',
    badge: 'Original Mark',
    description: 'Primary horizontal corporate mark for Tai Chi Newtech pairing a fluid yin-yang leaf-and-drop sphere with condensed sans-serif wordmark and brand tagline.',
    highlights: [
      'Dual agricultural-leaf & tech-circuit sphere symbolizing sustainability',
      'Scalable lockup used across 26+ catalogs, booths & web platforms',
      'Balanced monochrome cuts preserving sphere flow & tagline clarity'
    ],
    imageUrl: '/logos/taichi/color.png',
    logoWhiteUrl: '/logos/taichi/white.png',
    logoBlackUrl: '/logos/taichi/black.png',
    gallery: makeLogoGallery('taichi'),
    tags: ['Original Mark', 'Agri-Tech', 'Corporate Identity', 'Monochrome Ready'],
  },
  {
    id: 'logo-muse-active',
    title: 'Muse Active',
    categoryKey: 'brand-identity',
    logoSubCategory: 'original-marks',
    categoryLabel: 'Original Mark',
    viewerType: 'studio-stage',
    viewerBadge: 'Brand Mark Stage',
    badge: 'Original Mark',
    description: 'Minimal activewear identity pairing an interwoven ribbon monogram with expressive serif display typography and clean tracking for the ACTIVE sub-mark.',
    highlights: [
      'Custom ribbon monogram designed for woven tags & chest prints',
      'Refined serif-to-sans hierarchy calibrated for lifestyle apparel',
      'Prepared in crisp single-color white and black lockups'
    ],
    imageUrl: '/logos/muse-active/color.png',
    logoWhiteUrl: '/logos/muse-active/white.png',
    logoBlackUrl: '/logos/muse-active/black.png',
    gallery: makeLogoGallery('muse-active'),
    tags: ['Original Mark', 'Activewear & Wellness', 'Monogram', 'Monochrome Ready'],
  },
  {
    id: 'logo-petwell',
    title: 'Petwell Animal Clinic',
    categoryKey: 'brand-identity',
    logoSubCategory: 'original-marks',
    categoryLabel: 'Original Mark',
    viewerType: 'studio-stage',
    viewerBadge: 'Brand Mark Stage',
    badge: 'Original Mark',
    description: 'Warm, approachable veterinary brand mark integrating negative-space dog and cat silhouettes inside a clean paw icon beside bold boxed clinic typography.',
    highlights: [
      'Negative-space pet silhouettes remain legible on light & dark stock',
      'High-visibility boxed sub-header built for clinic storefronts',
      'Full monochrome white & black PNGs with clean cutouts'
    ],
    imageUrl: '/logos/petwell/color.png',
    logoWhiteUrl: '/logos/petwell/white.png',
    logoBlackUrl: '/logos/petwell/black.png',
    gallery: makeLogoGallery('petwell'),
    tags: ['Original Mark', 'Pet Care', 'Negative Space', 'Monochrome Ready'],
  },
  {
    id: 'logo-agpro',
    title: 'AGPRO',
    categoryKey: 'brand-identity',
    logoSubCategory: 'original-marks',
    categoryLabel: 'Original Mark',
    viewerType: 'studio-stage',
    viewerBadge: 'Brand Mark Stage',
    badge: 'Original Mark',
    description: 'Agricultural identity pairing three overlapping leaves cradled by a stylized golden hand arc above bold, high-impact sans-serif typography.',
    highlights: [
      'Organic leaf-and-hand emblem expressing care & sustainable growth',
      'Clean bold wordmark calibrated for feed bags, labels & signage',
      'Exported in full-color, all-white & all-black monochrome cuts'
    ],
    imageUrl: '/logos/agpro/color.png',
    logoWhiteUrl: '/logos/agpro/white.png',
    logoBlackUrl: '/logos/agpro/black.png',
    gallery: makeLogoGallery('agpro'),
    tags: ['Original Mark', 'Agriculture', 'Leaf & Hand Emblem', 'Monochrome Ready'],
  },
  {
    id: 'logo-achievers-crest',
    title: "Achiever's Crest",
    categoryKey: 'brand-identity',
    logoSubCategory: 'original-marks',
    categoryLabel: 'Original Mark',
    viewerType: 'studio-stage',
    viewerBadge: 'Brand Mark Stage',
    badge: 'Original Mark',
    description: "Shield crest emblem for Achiever's Crest Pet Wellness and Clinic, uniting dual-tone peak geometry, dog and cat negative-space silhouettes, paw prints, and a ribbon banner.",
    highlights: [
      'Balanced heraldic shield combining script & display typography',
      'Clean negative-space cat, eye & CREST banner cutouts',
      'Delivered in full-color, all-white & all-black monochrome cuts'
    ],
    imageUrl: '/logos/achievers-crest/color.png',
    logoWhiteUrl: '/logos/achievers-crest/white.png',
    logoBlackUrl: '/logos/achievers-crest/black.png',
    gallery: makeLogoGallery('achievers-crest'),
    tags: ['Original Mark', 'Pet Wellness', 'Shield Crest', 'Monochrome Ready'],
  },

  // ─── BRAND IDENTITY & LOGOS · VECTOR REDRAW (5) ────────────────────────────
  {
    id: 'logo-vet-one',
    title: 'vet.one',
    categoryKey: 'brand-identity',
    logoSubCategory: 'vector-redraw',
    categoryLabel: 'Vector Redraw',
    viewerType: 'studio-stage',
    viewerBadge: 'Brand Mark Stage',
    badge: 'Vector Redraw',
    description: 'Clean precision vector redraw of the vet.one checkmark-ring brand mark, lowercase rounded wordmark, and spaced corporate tagline.',
    highlights: [
      'Reconstructed Bézier curves for razor-sharp large-format printing',
      'Exact optical spacing across lowercase wordmark & wide tagline',
      'Transparent color, all-white & all-black master exports'
    ],
    imageUrl: '/logos/vet-one/color.png',
    logoWhiteUrl: '/logos/vet-one/white.png',
    logoBlackUrl: '/logos/vet-one/black.png',
    gallery: makeLogoGallery('vet-one'),
    tags: ['Vector Redraw', 'Veterinary Supply', 'Curve Cleanup', 'Monochrome Ready'],
  },
  {
    id: 'logo-solutions-beyond-limits',
    title: 'Solutions Beyond Limits Corp.',
    categoryKey: 'brand-identity',
    logoSubCategory: 'vector-redraw',
    categoryLabel: 'Vector Redraw',
    viewerType: 'studio-stage',
    viewerBadge: 'Brand Mark Stage',
    badge: 'Vector Redraw',
    description: 'High-resolution vector reconstruction of the S-leaf eye emblem integrating livestock and aquaculture silhouettes inside a crisp corporate lockup.',
    highlights: [
      'Retraced intricate interior livestock & fish counter-shapes',
      'Smoothed sweeping S-ribbon and outer eye geometry',
      'Balanced monochrome variants preserving nested icon contrast'
    ],
    imageUrl: '/logos/solutions-beyond-limits/color.png',
    logoWhiteUrl: '/logos/solutions-beyond-limits/white.png',
    logoBlackUrl: '/logos/solutions-beyond-limits/black.png',
    gallery: makeLogoGallery('solutions-beyond-limits'),
    tags: ['Vector Redraw', 'Agri-Solutions', 'Symbol Restoration', 'Monochrome Ready'],
  },
  {
    id: 'logo-skystone',
    title: 'Skystone (天石)',
    categoryKey: 'brand-identity',
    logoSubCategory: 'vector-redraw',
    categoryLabel: 'Vector Redraw',
    viewerType: 'studio-stage',
    viewerBadge: 'Brand Mark Stage',
    badge: 'Vector Redraw',
    description: 'Precision digitized bilingual mark for Skystone featuring the stylized orbital S-symbol, balanced Chinese characters (天石), and clean English wordmark.',
    highlights: [
      'Crisp vector redraw preserving orbital accent spheres & flow',
      'Consistent stroke weight across bilingual 天石 & SKYSTONE type',
      'Ready for dark banners, embroidery & monochrome specs'
    ],
    imageUrl: '/logos/skystone/color.png',
    logoWhiteUrl: '/logos/skystone/white.png',
    logoBlackUrl: '/logos/skystone/black.png',
    gallery: makeLogoGallery('skystone'),
    tags: ['Vector Redraw', 'Industrial', 'Bilingual Mark', 'Monochrome Ready'],
  },
  {
    id: 'logo-urban-crest',
    title: 'Urban Crest',
    categoryKey: 'brand-identity',
    logoSubCategory: 'vector-redraw',
    categoryLabel: 'Vector Redraw',
    viewerType: 'studio-stage',
    viewerBadge: 'Brand Mark Stage',
    badge: 'Vector Redraw',
    description: 'Clean vector redraw of the Urban Crest Cleaning & Hospitality Services emblem, refining the U-monogram, sparkle star, eco leaf, and rule-framed tagline.',
    highlights: [
      'Cleaned inner leaf shading & crescent arc tapering points',
      'Re-kerned primary wordmark and tracked service descriptor',
      'High-contrast all-white & all-black uniform-ready marks'
    ],
    imageUrl: '/logos/urban-crest/color.png',
    logoWhiteUrl: '/logos/urban-crest/white.png',
    logoBlackUrl: '/logos/urban-crest/black.png',
    gallery: makeLogoGallery('urban-crest'),
    tags: ['Vector Redraw', 'Hospitality', 'Emblem Cleanup', 'Monochrome Ready'],
  },
  {
    id: 'logo-philsan',
    title: 'PHILSAN',
    categoryKey: 'brand-identity',
    logoSubCategory: 'vector-redraw',
    categoryLabel: 'Vector Redraw',
    viewerType: 'studio-stage',
    viewerBadge: 'Brand Mark Stage',
    badge: 'Vector Redraw',
    description: 'Detailed vector restoration of the historic PHILSAN emblem containing the P-frame, industrial gear, corn cob, poultry, cattle, swine, and shrimp line art.',
    highlights: [
      'Painstakingly retraced multi-species line work & gear teeth',
      'Cleaned crisp uniform strokes suitable for large event backdrops',
      'High-legibility all-white and all-black monochrome versions'
    ],
    imageUrl: '/logos/philsan/color.png',
    logoWhiteUrl: '/logos/philsan/white.png',
    logoBlackUrl: '/logos/philsan/black.png',
    gallery: makeLogoGallery('philsan'),
    tags: ['Vector Redraw', 'Animal Nutrition', 'Detailed Line Art', 'Monochrome Ready'],
  },

  // ─── BROCHURES & EDITORIAL PRINT · CATALOGS (3) ────────────────────────────
  {
    id: 'catalog-accessories',
    title: 'EI Farm — Accessories Manual',
    categoryKey: 'brochures',
    brochureSubCategory: 'catalogs',
    categoryLabel: 'Catalogs & Manuals',
    viewerType: 'flipbook-spread',
    viewerBadge: '3D Flipbook',
    badge: '16 Pages',
    description: 'Complete accessories manual designed for Tai Chi Agro Machine Division, featuring structured parts indexes, hardware specifications, and clean technical product layouts.',
    highlights: [
      '16-page interactive 3D flipbook split cleanly from print spreads',
      'Structured technical catalog grids for farm hardware & fittings',
      'Consistent corporate brand system with Tai Chi & GHM branding'
    ],
    imageUrl: '/brochures/catalog-accessories/p01.jpg',
    flipbookPages: makeBrochurePages('catalog-accessories', 16),
    pageAspectRatio: 0.665,
    tags: ['Catalog', '16 Pages', 'Technical Layout', 'Print Ready'],
  },
  {
    id: 'catalog-ei-farm',
    title: 'EI Farm Equipment Digital Catalog',
    categoryKey: 'brochures',
    brochureSubCategory: 'catalogs',
    categoryLabel: 'Catalogs & Manuals',
    viewerType: 'flipbook-spread',
    viewerBadge: '3D Flipbook',
    badge: '68 Pages',
    description: 'Flagship 68-page digital product catalog for EI & Tai Chi Newtech covering poultry farm equipment, housing systems, company profile, vision/mission, and full project specs.',
    highlights: [
      '68-page interactive 3D catalog with quick page scrubber & ←/→ nav',
      'Editorial company profile, core values & equipment specification tables',
      'Designed for both commercial B2B digital sharing and print spreads'
    ],
    imageUrl: '/brochures/catalog-ei-farm/p01.jpg',
    flipbookPages: makeBrochurePages('catalog-ei-farm', 68),
    pageAspectRatio: 0.732,
    tags: ['Catalog', '68 Pages', 'Poultry Equipment', 'Editorial'],
  },
  {
    id: 'catalog-feed-machinery',
    title: 'Feed Machinery Equipment Catalog',
    categoryKey: 'brochures',
    brochureSubCategory: 'catalogs',
    categoryLabel: 'Catalogs & Manuals',
    viewerType: 'flipbook-spread',
    viewerBadge: '3D Flipbook',
    badge: '74 Pages',
    description: 'Comprehensive 74-page industrial feed machinery catalog for Tai Chi Agro Machine Division, detailing milling, mixing, pelleting, cooling, and turnkey production lines.',
    highlights: [
      '74-page interactive 3D flipbook with smart neighbor-page preloading',
      'Clean industrial spec charts, flow diagrams & machine callouts',
      'Engineered for fast browser browsing from 37 print-ready spreads'
    ],
    imageUrl: '/brochures/catalog-feed-machinery/p01.jpg',
    flipbookPages: makeBrochurePages('catalog-feed-machinery', 74),
    pageAspectRatio: 0.737,
    tags: ['Catalog', '74 Pages', 'Industrial', 'Turnkey Systems'],
  },

  // ─── BROCHURES & EDITORIAL PRINT · 4-PAGE BI-FOLDS (8) ─────────────────────
  {
    id: 'brochure-sunpro',
    title: 'SunPro Broad Spectrum Protease',
    categoryKey: 'brochures',
    brochureSubCategory: 'bifold-4p',
    categoryLabel: 'Bi-Fold Brochure · 4P',
    viewerType: 'flipbook-spread',
    viewerBadge: '3D Flipbook',
    badge: '4 Pages',
    description: 'Four-page corporate product brochure for SunPro broad spectrum protease enzyme (SunHY / Tai Chi Newtech), combining trial growth charts, digestibility data, and global reach.',
    highlights: [
      '4-page interactive bi-fold flipbook (Cover, Inside Spread, Back)',
      'Data visualization for Tilapia, Broiler & Swine trial performance',
      'International ISO/FAMI-QS certification badges & export map'
    ],
    imageUrl: '/brochures/brochure-sunpro/p01.jpg',
    flipbookPages: makeBrochurePages('brochure-sunpro', 4),
    pageAspectRatio: 0.738,
    tags: ['Bi-Fold', '4 Pages', 'Data Viz', 'Feed Enzyme'],
  },
  {
    id: 'brochure-hydrolip',
    title: 'HydroLip E+ Feed Emulsifier',
    categoryKey: 'brochures',
    brochureSubCategory: 'bifold-4p',
    categoryLabel: 'Bi-Fold Brochure · 4P',
    viewerType: 'flipbook-spread',
    viewerBadge: '3D Flipbook',
    badge: '4 Pages',
    description: 'Four-page technical product brochure for HydroLip E+ innovative feed emulsifier, illustrating lipid absorption mode of action, heat stability graphs, and R&D enzyme trials.',
    highlights: [
      'Custom visual mode-of-action infographic explaining fat emulsification',
      'Heat stability & endogenous enzyme resistance bar charts',
      'Clean SunHY / Tai Chi co-branded editorial print layout'
    ],
    imageUrl: '/brochures/brochure-hydrolip/p01.jpg',
    flipbookPages: makeBrochurePages('brochure-hydrolip', 4),
    pageAspectRatio: 0.738,
    tags: ['Bi-Fold', '4 Pages', 'Infographic', 'Emulsifier'],
  },
  {
    id: 'brochure-altrimo',
    title: 'ALTRIMO Chelated Trace Minerals',
    categoryKey: 'brochures',
    brochureSubCategory: 'bifold-4p',
    categoryLabel: 'Bi-Fold Brochure · 4P',
    viewerType: 'flipbook-spread',
    viewerBadge: '3D Flipbook',
    badge: '4 Pages',
    description: 'Four-page bi-fold brochure for ALTRIMO chelated trace minerals (Ferrous, Zinc, Manganese & Copper Glycine/Methionine), structured with crisp multi-column chemical spec tables.',
    highlights: [
      'Clear spec tables for Organic Ferrous, Zinc, Manganese & Copper',
      'Visual mineral molecular sphere cover artwork',
      'International quality seals (HACCP, FAMI-QS, GMP+, ISO)'
    ],
    imageUrl: '/brochures/brochure-altrimo/p01.jpg',
    flipbookPages: makeBrochurePages('brochure-altrimo', 4),
    pageAspectRatio: 0.732,
    tags: ['Bi-Fold', '4 Pages', 'Spec Tables', 'Minerals'],
  },
  {
    id: 'brochure-butacyd',
    title: 'BUTACYD GML + Tributyrin',
    categoryKey: 'brochures',
    brochureSubCategory: 'bifold-4p',
    categoryLabel: 'Bi-Fold Brochure · 4P',
    viewerType: 'flipbook-spread',
    viewerBadge: '3D Flipbook',
    badge: '4 Pages',
    description: 'Four-page B2B brochure for BUTACYD modified glycerol monolaurate + tributyrin, featuring low-poly livestock visuals, pathogen-target diagram, and species dosage charts.',
    highlights: [
      'Control vs. BUTACYD visual comparison photography panels',
      'Structured Swine, Broiler, Layer & Breeder dosage tables',
      'Crisp geometric livestock hero cover composition'
    ],
    imageUrl: '/brochures/brochure-butacyd/p01.jpg',
    flipbookPages: makeBrochurePages('brochure-butacyd', 4),
    pageAspectRatio: 0.732,
    tags: ['Bi-Fold', '4 Pages', 'Comparison', 'Feed Additive'],
  },
  {
    id: 'brochure-combio-1',
    title: 'COMBIO I Probiotic Complex',
    categoryKey: 'brochures',
    brochureSubCategory: 'bifold-4p',
    categoryLabel: 'Bi-Fold Brochure · 4P',
    viewerType: 'flipbook-spread',
    viewerBadge: '3D Flipbook',
    badge: '4 Pages',
    description: 'Four-page technical brochure for COMBIO I heat-stable multi-probiotic complex, utilizing hexagonal microscopy layouts, mechanism steps, and broiler/layer performance metrics.',
    highlights: [
      'Hexagonal photo collage layout highlighting microbiology R&D',
      '5-step mechanism diagram & E. coli/Salmonella efficacy visuals',
      'Structured ADG, FCR, mortality & egg production metric callouts'
    ],
    imageUrl: '/brochures/brochure-combio-1/p01.jpg',
    flipbookPages: makeBrochurePages('brochure-combio-1', 4),
    pageAspectRatio: 0.732,
    tags: ['Bi-Fold', '4 Pages', 'Microbiology', 'Probiotics'],
  },
  {
    id: 'brochure-sunzyme-w500',
    title: 'SunZyme W500 Multi-Enzyme',
    categoryKey: 'brochures',
    brochureSubCategory: 'bifold-4p',
    categoryLabel: 'Bi-Fold Brochure · 4P',
    viewerType: 'flipbook-spread',
    viewerBadge: '3D Flipbook',
    badge: '4 Pages',
    description: 'Four-page technical brochure for SunZyme W500 multi-enzyme blend, presenting substrate-target bubbles, digestibility improvement tables, and multi-species trial graphs.',
    highlights: [
      'Multi-enzyme target breakdown (Xylanase, Beta-Glucanase, Protease)',
      'Swine, Broiler & Layer research trial bar charts',
      'Storage & thermal stability retention analytics'
    ],
    imageUrl: '/brochures/brochure-sunzyme-w500/p01.jpg',
    flipbookPages: makeBrochurePages('brochure-sunzyme-w500', 4),
    pageAspectRatio: 0.732,
    tags: ['Bi-Fold', '4 Pages', 'Trials', 'Multi-Enzyme'],
  },
  {
    id: 'brochure-sp900',
    title: 'SP900 Functional Protein',
    categoryKey: 'brochures',
    brochureSubCategory: 'bifold-4p',
    categoryLabel: 'Bi-Fold Brochure · 4P',
    viewerType: 'flipbook-spread',
    viewerBadge: '3D Flipbook',
    badge: '4 Pages',
    description: 'Four-page corporate brochure for SP900 functional protein for animal feed, pairing soybean comparison charts, anti-nutritional factor tables, and aqua/poultry/swine trials.',
    highlights: [
      'Protein source comparison & anti-nutritional factor data matrix',
      'Aqua-carp, shrimp, poultry & swine trial visualizations',
      'Clean warm-gold agricultural palette with species iconography'
    ],
    imageUrl: '/brochures/brochure-sp900/p01.jpg',
    flipbookPages: makeBrochurePages('brochure-sp900', 4),
    pageAspectRatio: 0.732,
    tags: ['Bi-Fold', '4 Pages', 'Nutrition', 'Functional Protein'],
  },
  {
    id: 'brochure-actovis-omega3',
    title: 'ACTOVIS Omega 3 (Digital)',
    categoryKey: 'brochures',
    brochureSubCategory: 'bifold-4p',
    categoryLabel: 'Bi-Fold Brochure · 4P',
    viewerType: 'flipbook-spread',
    viewerBadge: '3D Flipbook',
    badge: '4 Pages',
    description: 'Four-page digital product brochure for ACTOVIS microencapsulated Omega-3 (ALA, DHA, EPA), highlighting microencapsulation diagrams, emulsification proof, and animal performance.',
    highlights: [
      'Illustrated microencapsulation cutaway showing core-coating layers',
      'Visual particle-size comparison against standard fat sources',
      'Warm amber/gold ALA-DHA-EPA molecular hero cover'
    ],
    imageUrl: '/brochures/brochure-actovis-omega3/p01.jpg',
    flipbookPages: makeBrochurePages('brochure-actovis-omega3', 4),
    pageAspectRatio: 0.732,
    tags: ['Bi-Fold', '4 Pages', 'Digital Brochure', 'Omega-3'],
  },

  // ─── BROCHURES & EDITORIAL PRINT · DOUBLE-SIDED 2P (6) ─────────────────────
  {
    id: 'brochure-betaine',
    title: 'Betaine HCL (>98%)',
    categoryKey: 'brochures',
    brochureSubCategory: 'double-sided-2p',
    categoryLabel: 'Double-Sided · 2P',
    viewerType: 'flipbook-spread',
    viewerBadge: '3D Flip 2P',
    badge: '2 Pages',
    description: 'Double-sided technical product sheet for Tai Chi Betaine HCL (>98% purity), highlighting osmotic hydration protection, drip-loss prevention, and species dosage charts.',
    highlights: [
      'Interactive front/back 3D sheet flip',
      'Species-specific guidelines for Poultry, Aqua & Swine',
      'Water-splash livestock composite & HALAL/ISO/FAMI-QS badges'
    ],
    imageUrl: '/brochures/brochure-betaine/p01.jpg',
    flipbookPages: makeBrochurePages('brochure-betaine', 2),
    pageAspectRatio: 0.743,
    tags: ['2 Pages', 'Double-Sided', 'Product Sheet', 'Feed Additive'],
  },
  {
    id: 'brochure-montcare',
    title: 'MONTCARE Nano Montmorillonite',
    categoryKey: 'brochures',
    brochureSubCategory: 'double-sided-2p',
    categoryLabel: 'Double-Sided · 2P',
    viewerType: 'flipbook-spread',
    viewerBadge: '3D Flip 2P',
    badge: '2 Pages',
    description: 'Double-sided brochure for MONTCARE purified nano montmorillonite (>95%), featuring a shield-protection cover concept, mycotoxin adsorption details, and mining facility showcase.',
    highlights: [
      'Interactive front/back 3D flip showcase',
      'Tri-panel shield cover highlighting gut protection & adsorption',
      'Facility photo grid & worldwide distribution summary'
    ],
    imageUrl: '/brochures/brochure-montcare/p01.jpg',
    flipbookPages: makeBrochurePages('brochure-montcare', 2),
    pageAspectRatio: 0.743,
    tags: ['2 Pages', 'Double-Sided', 'Toxin Binder', 'B2B'],
  },
  {
    id: 'brochure-skymold',
    title: 'SKYMOLD Mold Inhibitor',
    categoryKey: 'brochures',
    brochureSubCategory: 'double-sided-2p',
    categoryLabel: 'Double-Sided · 2P',
    viewerType: 'flipbook-spread',
    viewerBadge: '3D Flip 2P',
    badge: '2 Pages',
    description: 'Double-sided specification brochure for SKYMOLD feed mold inhibitor, detailing Calcium Propionate & Propionic Acid composition, inclusion levels, and quality assurance seals.',
    highlights: [
      'Interactive front/back 3D sheet flip',
      'Clean icon-driven benefits & technical spec table',
      'Coordinated design system paired with SKYOXI line'
    ],
    imageUrl: '/brochures/brochure-skymold/p01.jpg',
    flipbookPages: makeBrochurePages('brochure-skymold', 2),
    pageAspectRatio: 0.752,
    tags: ['2 Pages', 'Double-Sided', 'Mold Inhibitor', 'Spec Sheet'],
  },
  {
    id: 'brochure-skyoxi',
    title: 'SKYOXI Feed Antioxidant',
    categoryKey: 'brochures',
    brochureSubCategory: 'double-sided-2p',
    categoryLabel: 'Double-Sided · 2P',
    viewerType: 'flipbook-spread',
    viewerBadge: '3D Flip 2P',
    badge: '2 Pages',
    description: 'Double-sided specification brochure for SKYOXI feed antioxidant, outlining synergistic Ethoxyquin/BHT/TBHQ actives, dosage rates, and international quality certifications.',
    highlights: [
      'Interactive front/back 3D sheet flip',
      'Color-coded amber/crimson series companion to SKYMOLD',
      'Concise B2B chemical breakdown & shelf-life grid'
    ],
    imageUrl: '/brochures/brochure-skyoxi/p01.jpg',
    flipbookPages: makeBrochurePages('brochure-skyoxi', 2),
    pageAspectRatio: 0.752,
    tags: ['2 Pages', 'Double-Sided', 'Antioxidant', 'Spec Sheet'],
  },
  {
    id: 'brochure-csp',
    title: 'Copper Sulfate Pentahydrate (CSP)',
    categoryKey: 'brochures',
    brochureSubCategory: 'double-sided-2p',
    categoryLabel: 'Double-Sided · 2P',
    viewerType: 'flipbook-spread',
    viewerBadge: '3D Flip 2P',
    badge: '2 Pages',
    description: 'Double-sided technical brochure for Copper Sulfate Pentahydrate (≥25.0% Cu²⁺), detailing biological roles, swine/poultry/aqua dosage rates, and ISO/HACCP/FAMI-QS assurance.',
    highlights: [
      'Interactive front/back 3D sheet flip',
      'Radial biological role diagram anchored by Cu element badge',
      'Consistent series template paired with Zinc Oxide'
    ],
    imageUrl: '/brochures/brochure-csp/p01.jpg',
    flipbookPages: makeBrochurePages('brochure-csp', 2),
    pageAspectRatio: 0.743,
    tags: ['2 Pages', 'Double-Sided', 'Commodity', 'Minerals'],
  },
  {
    id: 'brochure-zinc-oxide',
    title: 'Zinc Oxide (ZnO)',
    categoryKey: 'brochures',
    brochureSubCategory: 'double-sided-2p',
    categoryLabel: 'Double-Sided · 2P',
    viewerType: 'flipbook-spread',
    viewerBadge: '3D Flip 2P',
    badge: '2 Pages',
    description: 'Double-sided technical brochure for Zinc Oxide (≥95.0% ZnO / ≥76.3% Zn²⁺), presenting skeletal/reproductive benefits, dosage instructions, and certification seals.',
    highlights: [
      'Interactive front/back 3D sheet flip',
      'Warm gold mineral series visual identity matching CSP',
      'Clear tabular specification & swine/poultry usage layout'
    ],
    imageUrl: '/brochures/brochure-zinc-oxide/p01.jpg',
    flipbookPages: makeBrochurePages('brochure-zinc-oxide', 2),
    pageAspectRatio: 0.722,
    tags: ['2 Pages', 'Double-Sided', 'Commodity', 'Zinc'],
  },

  // ─── BROCHURES & EDITORIAL PRINT · SPEC SHEETS (9) ─────────────────────────
  {
    id: 'brochure-actmix-broiler',
    title: 'ACTMIX Broiler Premix',
    categoryKey: 'brochures',
    brochureSubCategory: 'spec-sheets',
    categoryLabel: 'Spec Sheet · 1P',
    viewerType: 'studio-stage',
    viewerBadge: '3D Zoom Stage',
    badge: '1 Page',
    description: 'Single-page technical premix sheet for ACTMIX Broiler feed premix powder, detailing multivitamin composition, dosage (0.30–0.50 kg/T), storage, packaging, and GMP/FAMI-QS/ISO certifications.',
    highlights: [
      'Complete per-kilogram multivitamin composition table',
      'Clean usage, storage & 25 kg bag packaging callouts',
      'International quality seals (GMP, FAMI-QS, HACCP, ISO)'
    ],
    imageUrl: '/brochures/brochure-actmix-broiler/p01.jpg',
    flipbookPages: makeBrochurePages('brochure-actmix-broiler', 1),
    pageAspectRatio: 0.713,
    tags: ['1 Page', 'Premix', 'Broiler', 'Spec Sheet'],
  },
  {
    id: 'brochure-actmix-layer',
    title: 'ACTMIX Layer Premix',
    categoryKey: 'brochures',
    brochureSubCategory: 'spec-sheets',
    categoryLabel: 'Spec Sheet · 1P',
    viewerType: 'studio-stage',
    viewerBadge: '3D Zoom Stage',
    badge: '1 Page',
    description: 'Single-page technical premix sheet for ACTMIX Layer feed premix powder, presenting the layer-specific multivitamin assay, dosage instructions, and Tai Chi / Better Pharma co-branding.',
    highlights: [
      'Tailored layer multivitamin formulation specification',
      'Consistent modular layout matching the ACTMIX line',
      'Inspectable in high-resolution 1.8× zoom studio stage'
    ],
    imageUrl: '/brochures/brochure-actmix-layer/p01.jpg',
    flipbookPages: makeBrochurePages('brochure-actmix-layer', 1),
    pageAspectRatio: 0.713,
    tags: ['1 Page', 'Premix', 'Layer', 'Spec Sheet'],
  },
  {
    id: 'brochure-actmix-swine',
    title: 'ACTMIX Swine Premix',
    categoryKey: 'brochures',
    brochureSubCategory: 'spec-sheets',
    categoryLabel: 'Spec Sheet · 1P',
    viewerType: 'studio-stage',
    viewerBadge: '3D Zoom Stage',
    badge: '1 Page',
    description: 'Single-page technical premix sheet for ACTMIX Swine feed premix powder, clearly laying out swine multivitamin composition, 0.30–0.50 kg/T inclusion rate, and certification badges.',
    highlights: [
      'High-Vitamin E swine premix assay table for rapid reference',
      'Print-ready B2B layout with species silhouette badge',
      'GMP, FAMI-QS, HACCP & SGS ISO certification strip'
    ],
    imageUrl: '/brochures/brochure-actmix-swine/p01.jpg',
    flipbookPages: makeBrochurePages('brochure-actmix-swine', 1),
    pageAspectRatio: 0.713,
    tags: ['1 Page', 'Premix', 'Swine', 'Spec Sheet'],
  },
  {
    id: 'brochure-sphemix-poultry',
    title: 'SPHEMIX P — Poultry Minerals',
    categoryKey: 'brochures',
    brochureSubCategory: 'spec-sheets',
    categoryLabel: 'Spec Sheet · 1P',
    viewerType: 'studio-stage',
    viewerBadge: '3D Zoom Stage',
    badge: '1 Page',
    description: 'Single-page technical specification sheet for SPHEMIX P inorganic mineral blend for poultry, detailing Cu, Fe, Zn, and Mn content alongside 25 kg packaging and 18-month shelf life.',
    highlights: [
      'Clean mineral content table formatted in mg/kg',
      'Teal poultry color-coding with Clark Freeport contact block',
      'High-resolution zoom inspection for technical spec clarity'
    ],
    imageUrl: '/brochures/brochure-sphemix-poultry/p01.jpg',
    flipbookPages: makeBrochurePages('brochure-sphemix-poultry', 1),
    pageAspectRatio: 0.707,
    tags: ['1 Page', 'Mineral Blend', 'Poultry', 'Spec Sheet'],
  },
  {
    id: 'brochure-sphemix-swine',
    title: 'SPHEMIX S — Swine Minerals',
    categoryKey: 'brochures',
    brochureSubCategory: 'spec-sheets',
    categoryLabel: 'Spec Sheet · 1P',
    viewerType: 'studio-stage',
    viewerBadge: '3D Zoom Stage',
    badge: '1 Page',
    description: 'Single-page technical specification sheet for SPHEMIX S inorganic mineral blend for swine, displaying Cu, Fe, Zn, and Mn ppm levels, formulation usage, packaging, and shelf life.',
    highlights: [
      'Swine-calibrated mineral assay table formatted in ppm',
      'Distinct green header companion to SPHEMIX P poultry sheet',
      'Print-ready B2B flyer design for distributor binders'
    ],
    imageUrl: '/brochures/brochure-sphemix-swine/p01.jpg',
    flipbookPages: makeBrochurePages('brochure-sphemix-swine', 1),
    pageAspectRatio: 0.707,
    tags: ['1 Page', 'Mineral Blend', 'Swine', 'Spec Sheet'],
  },
  {
    id: 'brochure-biotric-l',
    title: 'BIOTRIC-L Liquid Acidifier',
    categoryKey: 'brochures',
    brochureSubCategory: 'spec-sheets',
    categoryLabel: 'Spec Sheet · 1P',
    viewerType: 'studio-stage',
    viewerBadge: '3D Zoom Stage',
    badge: '1 Page',
    description: 'Single-page technical product sheet for BIOTRIC-L liquid acidifier, combining a radial acid-composition ring, 3D bottle mockup render, and crisp broiler/layer dosage specs.',
    highlights: [
      'Integrated Formic, Citric, Propionic & Lactic acid diagram',
      'Clean specification grid covering packaging, shelf life & dosage',
      'Inspectable in crisp 1.8× zoom studio stage'
    ],
    imageUrl: '/brochures/brochure-biotric-l/p01.jpg',
    tags: ['1 Page', 'Acidifier', 'Product Sheet', 'B2B'],
  },
  {
    id: 'brochure-chromium',
    title: 'Chromium Picolinate (≥0.2%)',
    categoryKey: 'brochures',
    brochureSubCategory: 'spec-sheets',
    categoryLabel: 'Spec Sheet · 1P',
    viewerType: 'studio-stage',
    viewerBadge: '3D Zoom Stage',
    badge: '1 Page',
    description: 'Single-page product specification flyer for Chromium Picolinate (≥0.2% Cr³⁺), featuring crisp checklist benefits, assay specs, and a clean dosage/packaging strip.',
    highlights: [
      'Minimal technical layout optimized for rapid sales reference',
      'Highlighted active content callout badge (≥0.2% Cr³⁺)',
      'Deduplicated from PDF & print JPG master files'
    ],
    imageUrl: '/brochures/brochure-chromium/p01.jpg',
    tags: ['1 Page', 'Spec Sheet', 'Trace Mineral', 'Print Ready'],
  },
  {
    id: 'brochure-vitamin-c',
    title: 'Vitamin C Coated (≥97%)',
    categoryKey: 'brochures',
    brochureSubCategory: 'spec-sheets',
    categoryLabel: 'Spec Sheet · 1P',
    viewerType: 'studio-stage',
    viewerBadge: '3D Zoom Stage',
    badge: '1 Page',
    description: 'Single-page technical flyer for coated Vitamin C (≥97% ascorbic acid), pairing warm citrus gradient energy with livestock/aqua imagery and clean packaging specs.',
    highlights: [
      'Vibrant orange-gold purity badge highlighting ≥97% content',
      'Clear icon strip for usage, packaging & 2-year shelf life',
      'Clean editorial balance across copy and species photography'
    ],
    imageUrl: '/brochures/brochure-vitamin-c/p01.jpg',
    tags: ['1 Page', 'Vitamin', 'Product Sheet', 'Commodity'],
  },
  {
    id: 'brochure-choline-chloride',
    title: 'Choline Chloride (Corn Cob / Silica)',
    categoryKey: 'brochures',
    brochureSubCategory: 'spec-sheets',
    categoryLabel: 'Spec Sheet · 1P',
    viewerType: 'studio-stage',
    viewerBadge: '3D Zoom Stage',
    badge: '1 Page',
    description: 'Single-page commodity flyer for Choline Chloride (44.7% Choline), featuring crisp numeric purity badges, numbered physiological benefits, and feed pellet photography.',
    highlights: [
      'Bold circular numeric badges for Choline % & Trimethylamine %',
      'Numbered step layout explaining metabolic benefits',
      'Structured tabular specification & 2-year shelf-life callout'
    ],
    imageUrl: '/brochures/brochure-choline-chloride/p01.jpg',
    tags: ['1 Page', 'Commodity', 'Spec Sheet', 'Print Ready'],
  },

  // ─── PRINT LAYOUTS & DISPLAYS · ADS & BANNER (4) ───────────────────────────
  {
    id: 'print-banner-2x5',
    title: 'Tai Chi 2×5 Exhibition Banner',
    categoryKey: 'print-displays',
    printSubCategory: 'ads-banners',
    categoryLabel: 'Exhibition Banner',
    viewerType: 'studio-stage',
    viewerBadge: '3D Print Stage',
    badge: '2×5 ft Banner',
    description: 'Large-format vertical roll-up banner (2×5 ft) for Tai Chi Newtech trade shows, summarizing global presence, core values, full feed additive portfolio, and quality certifications.',
    highlights: [
      'High-impact vertical reading hierarchy built for expo floor viewing',
      'Organized multi-column product lineup with packaging lineup cutout',
      'Global export map header with FDA, FAMI-QS, ISO & HALAL seals'
    ],
    imageUrl: '/prints/banner-2x5/p01.jpg',
    tags: ['Large Format', '2×5 ft', 'Trade Show', 'Exhibition'],
  },
  {
    id: 'print-ad-balance-nature',
    title: 'Balance of Nature — Magazine Ad',
    categoryKey: 'print-displays',
    printSubCategory: 'ads-banners',
    categoryLabel: 'Magazine Ad',
    viewerType: 'studio-stage',
    viewerBadge: '3D Print Stage',
    badge: 'Magazine Ad',
    description: 'Full-page print advertisement illustrating Tai Chi Newtech\'s yin-yang philosophy—uniting feed pellet nutrition and healthy livestock beneath crisp metallic display typography.',
    highlights: [
      'Custom yin-yang photo composite pairing pellets with farm livestock',
      'Hexagonal scientific backdrop reinforcing R&D positioning',
      'Clean contact footer designed for A4 glossy magazine spreads'
    ],
    imageUrl: '/prints/ad-balance-nature/p01.jpg',
    tags: ['Magazine Ad', 'Photo Composite', 'A4 Print', 'Branding'],
  },
  {
    id: 'print-ad-productive-nutrition',
    title: 'Productive Nutrition — Editorial Ad',
    categoryKey: 'print-displays',
    printSubCategory: 'ads-banners',
    categoryLabel: 'Magazine Ad',
    viewerType: 'studio-stage',
    viewerBadge: '3D Print Stage',
    badge: 'Magazine Ad',
    description: 'Conceptual full-page magazine ad highlighting balanced animal nutrition through suspended glass spheres arranged across a precision timber seesaw fulcrum.',
    highlights: [
      'Custom editorial visual metaphor communicating precision formulation',
      'Top raw-ingredient strip anchoring texture & scientific credibility',
      'Clean white-space layout tuned for rapid print readability'
    ],
    imageUrl: '/prints/ad-productive-nutrition/p01.jpg',
    tags: ['Magazine Ad', 'Editorial Art', 'A4 Print', 'Campaign'],
  },
  {
    id: 'print-ad-corporate-profile',
    title: 'Tai Chi Corporate Profile Ad',
    categoryKey: 'print-displays',
    printSubCategory: 'ads-banners',
    categoryLabel: 'Magazine Ad',
    viewerType: 'studio-stage',
    viewerBadge: '3D Print Stage',
    badge: 'Magazine Ad',
    description: 'Full-page B2B corporate overview print ad presenting both Tai Chi divisions—Feed Additives and Agro Machines—alongside company mission, pillars, and turnkey capability lists.',
    highlights: [
      'Structured dual-division grid (Feed Additives + Agro Machines)',
      'Clear icon badges for Explore, Research & Sustain pillars',
      'Balanced typography packing dense B2B catalogs cleanly on one page'
    ],
    imageUrl: '/prints/ad-corporate-profile/p01.jpg',
    tags: ['Magazine Ad', 'Corporate Profile', 'B2B', 'A4 Print'],
  },

  // ─── PRINT LAYOUTS & DISPLAYS · CALENDARS & NOTEBOOK (3) ───────────────────
  {
    id: 'print-calendar-2026',
    title: 'Tai Chi 2026 Desktop Calendar',
    categoryKey: 'print-displays',
    printSubCategory: 'calendars-notebooks',
    categoryLabel: 'Desktop Calendar',
    viewerType: 'studio-stage',
    viewerBadge: '12-Month Gallery',
    badge: '12 Months',
    description: 'Complete 12-month 2026 desktop calendar designed for Tai Chi Newtech clients, pairing clean spacious daily writing grids with rotating monthly product spotlights and mini prev/next months.',
    highlights: [
      'Full 12-month print-ready calendar deck (Jan–Dec 2026)',
      'Color-coded product highlight sidebar rotated per month',
      'Integrated holiday markers, notes block & species icon badges'
    ],
    imageUrl: '/prints/calendar-2026/p01.jpg',
    gallery: MONTH_LABELS.map((m, i) => ({
      label: `${m} 2026`,
      imageUrl: `/prints/calendar-2026/p${String(i + 1).padStart(2, '0')}.jpg`,
    })),
    tags: ['Calendar', '12 Months', 'Print Production', 'Corporate Gift'],
  },
  {
    id: 'print-calendar-2025',
    title: 'Tai Chi 2025 Deskpad Calendar',
    categoryKey: 'print-displays',
    printSubCategory: 'calendars-notebooks',
    categoryLabel: 'Deskpad Calendar',
    viewerType: 'studio-stage',
    viewerBadge: '12-Month Gallery',
    badge: '12 Months',
    description: 'Oversized 12-month 2025 deskpad calendar featuring spacious monthly planner spreads and rotating product spotlights built for B2B executive desks and year-round brand visibility.',
    highlights: [
      'Full 12-month planner deck (Jan–Dec 2025, blank trailing PDF page omitted)',
      'Large-format landscape grid engineered for deskpad printing',
      'Consistent Tai Chi corporate identity & product highlights'
    ],
    imageUrl: '/prints/calendar-2025/p01.jpg',
    gallery: MONTH_LABELS.map((m, i) => ({
      label: `${m} 2025`,
      imageUrl: `/prints/calendar-2025/p${String(i + 1).padStart(2, '0')}.jpg`,
    })),
    tags: ['Calendar', '12 Months', 'Deskpad', 'Corporate Gift'],
  },
  {
    id: 'print-notebook-taichi',
    title: 'Tai Chi Corporate Notebook',
    categoryKey: 'print-displays',
    printSubCategory: 'calendars-notebooks',
    categoryLabel: 'Corporate Notebook',
    viewerType: 'flipbook-spread',
    viewerBadge: '3D Flipbook',
    badge: '28 Pages',
    description: 'Complete 28-page custom corporate notebook system including front/back covers, mission & vision inside spread, 11 double-sided product insert dividers, and branded lined writing sheets.',
    highlights: [
      '28-page interactive 3D flipbook ordered front-to-back like the printed book',
      'Covers, Mission/Vision, 11 product divider pairs & lined note sheets',
      'Cohesive corporate color palette across print-ready A5 spreads'
    ],
    imageUrl: '/prints/notebook-taichi/p01.jpg',
    flipbookPages: makePrintPages('notebook-taichi', 28),
    pageAspectRatio: 0.706,
    tags: ['Notebook', '28 Pages', 'Stationery System', 'Editorial'],
  },

  // ─── PRINT LAYOUTS & DISPLAYS · CALLING CARDS & ID (5) ─────────────────────
  {
    id: 'print-card-sbl',
    title: 'Solutions Beyond Limits — Calling Card',
    categoryKey: 'print-displays',
    printSubCategory: 'cards-id',
    categoryLabel: 'Calling Card · 2 Sides',
    viewerType: 'flipbook-spread',
    viewerBadge: '3D Flip 2P',
    badge: '2 Sides',
    description: 'Executive dark-mode calling card for Solutions Beyond Limits Corp., pairing crisp emerald-green typography rules with a 3D DNA helix graphic and scannable vCard QR code.',
    highlights: [
      'Hover card on collage to preview back QR side, or click for 3D flip',
      'High-contrast dark matte aesthetic with vibrant lime accent curves',
      'Balanced executive typography & vector contact icon system'
    ],
    imageUrl: '/prints/card-sbl/p01.jpg',
    flipbookPages: makePrintPages('card-sbl', 2),
    pageAspectRatio: 1.75,
    flipBackImageUrl: '/prints/card-sbl/p02.jpg',
    tags: ['Calling Card', 'Double-Sided', 'QR vCard', 'Print Ready'],
  },
  {
    id: 'print-card-taichi',
    title: 'Tai Chi Newtech — Calling Card',
    categoryKey: 'print-displays',
    printSubCategory: 'cards-id',
    categoryLabel: 'Calling Card · 2 Sides',
    viewerType: 'flipbook-spread',
    viewerBadge: '3D Flip 2P',
    badge: '2 Sides',
    description: 'Clean corporate calling card designed for Tai Chi Newtech Inc., organizing contact details inside a crisp cyan pill frame alongside a bold logo lockup and back QR vCard.',
    highlights: [
      'Standard 3.5×2 in landscape print layout with bleed-safe margins',
      'Clean dual-sided front/back hierarchy with scannable contact QR',
      'Part of the unified Tai Chi brand stationery suite'
    ],
    imageUrl: '/prints/card-taichi/p01.jpg',
    flipbookPages: makePrintPages('card-taichi', 2),
    pageAspectRatio: 1.75,
    flipBackImageUrl: '/prints/card-taichi/p02.jpg',
    tags: ['Calling Card', 'Double-Sided', 'Stationery', 'QR vCard'],
  },
  {
    id: 'print-card-ccdi',
    title: 'CCDI — Corporate Calling Card',
    categoryKey: 'print-displays',
    printSubCategory: 'cards-id',
    categoryLabel: 'Calling Card · 2 Sides',
    viewerType: 'flipbook-spread',
    viewerBadge: '3D Flip 2P',
    badge: '2 Sides',
    description: 'Structured navy-and-gold calling card template for Clarkbase Construction Dev\'t Inc., echoing the geometric confidence of the CCDI emblem with a back QR contact card.',
    highlights: [
      'Coordinated corporate identity shared with the CCDI web platform & ID',
      'Sharp ruled footer & bold architectural header strip',
      'Hover to peek back QR side or open in interactive 3D flip mode'
    ],
    imageUrl: '/prints/card-ccdi/p01.jpg',
    flipbookPages: makePrintPages('card-ccdi', 2),
    pageAspectRatio: 1.75,
    flipBackImageUrl: '/prints/card-ccdi/p02.jpg',
    tags: ['Calling Card', 'Construction', 'Stationery', 'QR vCard'],
  },
  {
    id: 'print-card-newtech',
    title: 'Newtech Thailand — Calling Card',
    categoryKey: 'print-displays',
    printSubCategory: 'cards-id',
    categoryLabel: 'Calling Card · 2 Sides',
    viewerType: 'flipbook-spread',
    viewerBadge: '3D Flip 2P',
    badge: '2 Sides',
    description: 'Bilingual Thai/English corporate calling card for Newtech Industrial Solution Co., Ltd. and Tai Chi, unifying co-branded marks, dual-language addresses, and a clean QR contact back.',
    highlights: [
      'Carefully aligned bilingual Thai & English address columns',
      'Co-branded Newtech × Tai Chi lockup with custom geometric accent bar',
      'Print-ready 2-sided layout with interactive 3D flip inspection'
    ],
    imageUrl: '/prints/card-newtech/p01.jpg',
    flipbookPages: makePrintPages('card-newtech', 2),
    pageAspectRatio: 1.75,
    flipBackImageUrl: '/prints/card-newtech/p02.jpg',
    tags: ['Calling Card', 'Bilingual', 'Co-Branded', 'QR vCard'],
  },
  {
    id: 'print-id-ccdi',
    title: 'CCDI Employee ID Badge',
    categoryKey: 'print-displays',
    printSubCategory: 'cards-id',
    categoryLabel: 'Employee ID · 2 Sides',
    viewerType: 'flipbook-spread',
    viewerBadge: '3D Flip 2P',
    badge: '2 Sides',
    description: 'Double-sided corporate employee ID badge layout for Clarkbase Construction Dev\'t Inc., featuring industrial diagonal accents, clean photo frame, emergency info block, and signature box.',
    highlights: [
      'Displayed front & back side-by-side in the print showcase',
      'High-legibility field layout for employee ID no., role & signature',
      'Consistent navy-gold construction identity matching CCDI calling cards'
    ],
    imageUrl: '/prints/id-ccdi/p01.jpg',
    flipbookPages: makePrintPages('id-ccdi', 2),
    pageAspectRatio: 0.637,
    flipBackImageUrl: '/prints/id-ccdi/p02.jpg',
    tags: ['Employee ID', 'Double-Sided', 'Stationery', 'Print Ready'],
  },
];

export const skills = skillCategories.flatMap(c => c.skills);
