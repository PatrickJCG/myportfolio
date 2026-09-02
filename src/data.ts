import { Project, PersonalInfo, CodingProject, WorkExperience, SkillCategory } from './types';
import taichiBrochureMockupImg from './assets/images/taichi_brochure_mockup.png';
import taichiBrochurePage1Img from './assets/images/taichi_exact_brochure_page1.png';
import clarkbaseImg from './assets/images/clarkbase_mockup_1782533533579.jpg';
import petwellImg from './assets/images/petwell_mockup_1782533549720.jpg';
import agproImg from './assets/images/agpro_mockup_1782533568135.jpg';
import boothImg from './assets/images/booth_mockup_1782533597252.jpg';
import tshirtPickleballTogetherImg from './assets/images/tshirt_pickleball_together.png';
import tshirtPickleballOutImg from './assets/images/tshirt_pickleball_out.png';
import tshirtGrumpySingerImg from './assets/images/tshirt_grumpy_singer.png';
import tshirtGrumpyHammerImg from './assets/images/tshirt_grumpy_hammer.png';
import tshirtShushCoachImg from './assets/images/tshirt_shush_coach.png';
import tshirtMockupTogetherImg from './assets/images/tshirt_mockup_pickleball_together.png';
import tshirtMockupOutImg from './assets/images/tshirt_mockup_pickleball_out.png';
import tshirtMockupSingerImg from './assets/images/tshirt_mockup_grumpy_singer.png';
import tshirtMockupHammerImg from './assets/images/tshirt_mockup_grumpy_hammer.png';
import tshirtMockupCoachImg from './assets/images/tshirt_mockup_shush_coach.png';
import animalmdLogoImg from './assets/images/animalmd_logo_branding.png';
import animalmdMockupImg from './assets/images/animalmd_mockup.png';
import animalmdExactLogoImg from './assets/images/animalmd_exact_logo.png';
import animalmdExactBrandSheetImg from './assets/images/animalmd_exact_brand_sheet.png';
import adrianAutoLogoImg from './assets/images/adrian_auto_logo.png';
import adrianAutoBrandSheetImg from './assets/images/adrian_auto_brand_sheet.png';
import agproHorizontalLogoImg from './assets/images/agpro_horizontal_logo.png';
import agproVerticalLogoImg from './assets/images/agpro_vertical_logo.png';
import agproBrandSheetImg from './assets/images/agpro_brand_sheet.png';
import ccdiExactBrandSheetImg from './assets/images/ccdi_exact_brand_sheet.png';
import ccdiWebsiteHeroImg from './assets/images/ccdi_website_hero.png';
import ccdiWebsiteMockupImg from './assets/images/ccdi_website_mockup.png';
import taichiWebsiteMockupImg from './assets/images/taichi_website_mockup.png';
import petwellExactBrandSheetImg from './assets/images/petwell_exact_brand_sheet.png';
import boothExactMockupImg from './assets/images/booth_exact_mockup.png';

// New Outputs Imports
import betaineBrochureImg from './assets/images/New outputs/betaine brochure.jfif';
import bottleImg from './assets/images/New outputs/bottle.jfif';
import brochureBifoldImg from './assets/images/New outputs/brochure bifold.jfif';
import brochureCspImg from './assets/images/New outputs/brochure csp.jfif';
import brochureSphemixImg from './assets/images/New outputs/brochure sphemix.jfif';
import calendarCoverImg from './assets/images/New outputs/calendar cover.jfif';
import callingCard2Img from './assets/images/New outputs/calling card 2.jfif';
import callingCardImg from './assets/images/New outputs/calling card.jfif';
import callingCard1Img from './assets/images/New outputs/calling card1.jfif';
import magazinePageImg from './assets/images/New outputs/magazine page.jfif';
import sackPackagingImg from './assets/images/New outputs/sack packaging.jfif';
import tarpImg from './assets/images/New outputs/tarp.jfif';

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
      "Engineered robust state management utilizing React Hooks and the Context API, integrating with browser localStorage for persistent bookmarking and cross-session data synchronization.",
      "Architected dynamic client-side routing using React Router 7, including parameterized detail pages and custom graceful error handling for asynchronous data fetching.",
      "Designed a lightweight, highly responsive UI system using Vanilla CSS variables, Grid, and Flexbox, featuring animated skeleton loaders and optimized SVG assets."
    ],
    tag: "REST API Web Application",
    githubUrl: "https://github.com/PatrickJCG/rick-and-morty-explorer.git"
  }
];

export const workExperiences: WorkExperience[] = [
  {
    company: "Tai Chi Newtech Inc.",
    role: "UI/UX Designer & Technical Operations",
    period: "Dec 2018 - Feb 2026",
    location: "Philippines",
    itResponsibilities: [
      "Workflow Automation & Integrations: Designed and deployed automated internal forms (Travel, Leave, IT Equipment, Department Expenses) integrating directly with DingTalk, mapping complex approval hierarchies from initiator to final approver.",
      "Internal Tooling & Business Logic: Architected custom spreadsheet tools leveraging functional logic to automate inventory tracking, calculate marketing service fees, and generate client service invoices.",
      "Infrastructure & Security Management: Managed domain hosting setups, web deployments, and essential IT security protocols to ensure stable business operations."
    ],
    designResponsibilities: [
      {
        title: "Visual Layouts & Reusable Templates",
        description: "Designed structured layouts and professional B2B visual assets. Built organized, modular design templates to ensure visual consistency across deliverables."
      },
      {
        title: "Layout Optimization & Asset Management",
        description: "Processed, compressed, and rigorously organized vector assets and typography to maintain strict brand standards across diverse media formats."
      },
      {
        title: "Spatial UX & Structural Modeling",
        description: "Prototyped physical structural designs and compliant mechanisms, applying functional usability principles to digital and physical product mockups."
      }
    ],
    generalResponsibilities: [
      "Strategic Operations & Branding: Formulate brand strategy and digital guidelines for cohesive commercial execution across web and print.",
      "Workflow & Project Management: Coordinate cross-department projects, streamline asset delivery pipelines, and manage timelines using Trello.",
      "Pre-Press & Digital Asset Production: Produce high-resolution production-ready print collateral and optimized web graphics.",
      "Cross-Functional Team Collaboration: Partner with engineering, sales, and technical teams to design B2B product collateral and event media."
    ]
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

export const projects: Project[] = [
  {
    id: 'taichi-website',
    title: 'Tai Chi Newtech Inc. Showcase Website Initial Design',
    categoryKey: 'web',
    categoryLabel: 'Web & Digital Platform',
    badge: 'Web Prototype',
    description: 'Created the initial digital web platform design for Tai Chi Newtech Inc., featuring specialized agricultural product catalogs, animal feed additive specifications, and corporate branding assets.',
    highlights: [
      'Designed interactive product catalog for agricultural feed additives',
      'Integrated Tai Chi brand identity & technical specifications',
      'Built with scalable Atomic Design architecture in React & TypeScript'
    ],
    imageUrl: taichiWebsiteMockupImg,
    span: 'col-span-1 md:col-span-2',
    tags: ['React', 'TypeScript', 'Tailwind CSS', 'Vite', 'Atomic Design'],
    demoUrl: 'https://taichi-website-l6kx.vercel.app/',
    githubUrl: 'https://github.com/patrickgalang/taichi-newtech-showcase'
  },
  {
    id: 'ccdi-website',
    title: 'Clarkbase Construction Dev\'t Inc. (CCDI) Website Initial Design',
    categoryKey: 'web',
    categoryLabel: 'Web & Digital Platform',
    badge: 'Web Prototype',
    description: 'Designed and prototyped the initial corporate web platform for Clarkbase Construction Dev\'t Inc., featuring structured project portfolios, construction service breakdowns, and modern interactive UI components.',
    highlights: [
      'Architected clean component layout using Atomic Design structure',
      'Built interactive project showcases for heavy construction services',
      'Implemented responsive UI with Tailwind CSS and TypeScript'
    ],
    imageUrl: ccdiWebsiteMockupImg,
    span: 'col-span-1 md:col-span-2',
    tags: ['React', 'TypeScript', 'Tailwind CSS', 'Vite', 'Atomic Design'],
    demoUrl: 'https://ccdi-website.vercel.app/',
    githubUrl: 'https://github.com/patrickgalang/ccdi-website'
  },
  {
    id: 'tai-chi',
    title: 'Tai Chi Newtech Inc. Corporate Brochure & Brand System',
    categoryKey: 'branding',
    categoryLabel: 'Brand Identity & Print Layout',
    badge: 'Corporate Brochure',
    description: 'Designed the complete corporate brochure and visual identity for Tai Chi Newtech Inc., featuring Functional & Nutritional Feed Additive catalogs, company mandate (We Explore, We Research, We Sustain), Balance of Nature theme, and official vector logo mark.',
    highlights: [
      'Designed corporate product portfolio pages for Functional & Nutritional Feed Additives',
      'Created vector logo emblem (Explore | Research | Sustain) and Balance of Nature motif',
      'Formatted B2B sales collateral, ISO/FDA/GMP+ certification badges, and Clark Freeport layout'
    ],
    imageUrl: taichiBrochureMockupImg,
    span: 'col-span-1 md:col-span-2',
    tags: ['Corporate Brochure', 'Vector Logo', 'B2B Sales Collateral', 'Brand Guidelines']
  },
  {
    id: 'clarkbase',
    title: 'Clarkbase Construction Dev\'t Inc. (CCDI)',
    categoryKey: 'branding',
    deliverableType: 'brand-identity',
    categoryLabel: 'Brand Identity & Visual System',
    badge: 'Brand Identity',
    description: 'Designed the complete visual identity for Clarkbase Construction Dev\'t Inc. (CCDI), featuring an architectural roof emblem with yellow CCDI pillars & navy banner, letterhead stationery, employee ID cards, and leather box business cards mockup.',
    highlights: [
      'Designed architectural roof logo mark with yellow CCDI pillars & dark navy banner',
      'Created corporate letterhead, staff ID cards & business cards mockup',
      'Formulated brand guidelines for heavy construction business collateral'
    ],
    imageUrl: ccdiExactBrandSheetImg,
    span: 'col-span-1 md:col-span-2',
    tags: ['Logo Design', 'Brand Guidelines', 'Stationery', 'ID Cards']
  },
  {
    id: 'petwell',
    title: 'Petwell Animal Clinic',
    categoryKey: 'branding',
    deliverableType: 'brand-identity',
    categoryLabel: 'Brand Identity & Marketing',
    badge: 'Brand Identity',
    description: 'Designed the brand identity and marketing collateral for Petwell Animal Clinic, featuring a pet paw silhouette emblem with dog & cat silhouettes, Facebook opening banner, veterinary staff ID cards, and business cards.',
    highlights: [
      'Crafted pet paw silhouette logo featuring dog & cat silhouettes',
      'Designed Facebook opening banner, veterinary staff ID cards & business cards',
      'Created clinic tagline slogan: "Pet wellness is our passion"'
    ],
    imageUrl: petwellExactBrandSheetImg,
    span: 'col-span-1 md:col-span-2',
    tags: ['Logo Design', 'Brand Identity', 'Social Banner', 'Stationery']
  },
  {
    id: 'animalmd-vet-center',
    title: 'ANIMALMD VET. CENTER',
    categoryKey: 'branding',
    deliverableType: 'brand-identity',
    categoryLabel: 'Brand Identity & Visual System',
    badge: 'Brand Identity',
    description: 'Designed the complete visual identity for AnimalMD Vet. Center, incorporating a trustworthy, secure, and professional brand personality. Features vertical & horizontal logo lockups, stethoscope silhouette icon, outdoor signage, letterhead, and business cards.',
    highlights: [
      'Brand Personality: Trustworthy / Secure / Professional',
      'Vertical & horizontal logo lockup variations',
      'Outdoor clinic signage, letterhead stationery & business card mockups'
    ],
    imageUrl: animalmdExactBrandSheetImg,
    span: 'col-span-1 md:col-span-2',
    tags: ['Logo Design', 'Brand Guidelines', 'Stationery', 'Signage']
  },
  {
    id: 'adrian-auto-solutions',
    title: 'ADRIAN AUTO SOLUTIONS',
    categoryKey: 'branding',
    deliverableType: 'brand-identity',
    categoryLabel: 'Brand Identity & Visual System',
    badge: 'Brand Identity',
    description: 'Designed the complete brand identity and visual system for Adrian Auto Solutions, featuring custom metallic wrench & gear emblem, chrome gradient typography, outdoor hanging store signage mockup, letterhead stationery, and business cards.',
    highlights: [
      'Crafted custom metallic wrench & gear vector emblem with chrome gradient typography',
      'Designed corporate identity applications including outdoor store signage & stationeries',
      'Created pre-press print files and digital branding assets'
    ],
    imageUrl: adrianAutoBrandSheetImg,
    span: 'col-span-1 md:col-span-2',
    tags: ['Logo Design', 'Automotive Branding', 'Signage', 'Stationery']
  },
  {
    id: 'agpro',
    title: 'AGPRO AGRIVET SUPPLY Logo Design',
    categoryKey: 'branding',
    deliverableType: 'brand-identity',
    categoryLabel: 'Logo Design & Brand Identity',
    badge: 'Logo Design',
    description: 'Designed the official vector logo mark and brand identity for AGPRO Agrivet Supply, featuring a vibrant leaf sprout and sun-hand crescent emblem with bold yellow & green typography.',
    highlights: [
      'Designed organic leaf sprout & sun-hand crescent vector emblem',
      'Created horizontal & vertical logo lockup variations for signage & print',
      'Formatted high-resolution vector assets for packaging, banners & digital media'
    ],
    imageUrl: agproBrandSheetImg,
    span: 'col-span-1 md:col-span-2',
    tags: ['Logo Design', 'Vector Art', 'Agrivet Branding', 'Identity System']
  },
  {
    id: 'tshirt-pickleball-together',
    title: 'It Always Comes Together (Pickleball Graphic Tee)',
    categoryKey: '3d-print',
    categoryLabel: 'Merchandise & Graphic Tee',
    badge: 'T-Shirt Mockup',
    description: 'Custom graphic tee design featuring interlocking puzzle-piece typography, vibrant colors, and pickleball paddle graphics presented on a realistic apparel mockup.',
    highlights: [
      'Custom puzzle-piece lettering & paddle illustration',
      'Vector layout rendered on realistic crewneck T-shirt mockup'
    ],
    imageUrl: tshirtMockupTogetherImg,
    span: 'col-span-1',
    tags: ['T-Shirt Mockup', 'Vector Art', 'Pickleball', 'Apparel']
  },
  {
    id: 'tshirt-pickleball-out',
    title: 'Out? You Sure? (Pickleball Humor Tee)',
    categoryKey: '3d-print',
    categoryLabel: 'Merchandise & Graphic Tee',
    badge: 'T-Shirt Mockup',
    description: 'Playful sports humor graphic design with sparkling pickleball paddles, detailed ball illustration, and badge banner typography on a studio apparel mockup.',
    highlights: [
      'Vibrant sports illustration & typography banner',
      'Rendered on high-quality dark cotton T-shirt product mockup'
    ],
    imageUrl: tshirtMockupOutImg,
    span: 'col-span-1',
    tags: ['T-Shirt Mockup', 'Sports Apparel', 'Graphic Tee']
  },
  {
    id: 'tshirt-grumpy-singer',
    title: 'Grumpy Old Man (Rockstar Edition Tee)',
    categoryKey: '3d-print',
    categoryLabel: 'Merchandise & Graphic Tee',
    badge: 'T-Shirt Mockup',
    description: 'Retro cartoon illustration featuring a passionate rockstar character with bold arched typography on a dark heather grey T-shirt mockup.',
    highlights: [
      'Retro character illustration with Peace/Love tattoos',
      'Rendered on heather grey graphic T-shirt mockup'
    ],
    imageUrl: tshirtMockupSingerImg,
    span: 'col-span-1',
    tags: ['T-Shirt Mockup', 'Character Design', 'Vintage Tee']
  },
  {
    id: 'tshirt-grumpy-hammer',
    title: 'Grumpy Old Man (Sledgehammer High Striker Tee)',
    categoryKey: '3d-print',
    categoryLabel: 'Merchandise & Graphic Tee',
    badge: 'T-Shirt Mockup',
    description: 'Humorous strength-test cartoon illustration with a sledgehammer, bell strike effect, and bold impact typography on a red cotton T-shirt mockup.',
    highlights: [
      'Humorous high-striker carnival strength concept',
      'Rendered on crimson red apparel product mockup'
    ],
    imageUrl: tshirtMockupHammerImg,
    span: 'col-span-1',
    tags: ['T-Shirt Mockup', 'Illustration', 'Apparel Merchandise']
  },
  {
    id: 'tshirt-shush-coach',
    title: 'SHUSH! I Have a Coach! (Pop Art Sports Tee)',
    categoryKey: '3d-print',
    categoryLabel: 'Merchandise & Graphic Tee',
    badge: 'T-Shirt Mockup',
    description: 'Comic book pop-art graphic featuring an explosive megaphone sound effect, 3D typography, and pickleball icons on a crisp white T-shirt mockup.',
    highlights: [
      'Pop-art comic style megaphone & lightning accents',
      'Rendered on white studio cotton T-shirt mockup'
    ],
    imageUrl: tshirtMockupCoachImg,
    span: 'col-span-1',
    tags: ['T-Shirt Mockup', 'Pop Art', 'Comic Style', 'Apparel']
  },
  {
    id: 'booth',
    title: 'Ei Farming / Tai Chi Trade Show Exhibition Booths',
    categoryKey: '3d-print',
    categoryLabel: '3D Modeling & Spatial Design',
    badge: '3D Booth Render',
    description: 'Designed 3D visual concepts and spatial layouts for Ei Farming & Tai Chi Newtech trade show exhibition booths, featuring blue & white LED illuminated display structures, overhead hanging banners, Auto Harvest Cage displays, interactive TV panels, and reception counters.',
    highlights: [
      'Modeled 3D trade show exhibition booth concepts in Blender 3D',
      'Created blue & white LED illuminated structures and overhead hanging banners',
      'Designed spatial layouts for equipment displays, reception counters & interactive media'
    ],
    imageUrl: boothExactMockupImg,
    span: 'col-span-1 md:col-span-2',
    tags: ['Blender 3D', 'Spatial Design', 'Trade Show Booth', 'Exhibition Design']
  },
  {
    id: 'sunpro-bifold-brochure',
    title: 'SunPro Broad Spectrum Protease Bi-Fold Brochure',
    categoryKey: 'branding',
    categoryLabel: 'Brand Identity & Print Layout',
    badge: 'Bi-Fold Brochure',
    description: 'Multi-page bi-fold corporate sales brochure designed for SunPro enzyme feed additives (SunHY / Tai Chi Newtech), featuring weight gain & growth rate research charts, protein digestibility trial graphs, and global market reach map.',
    highlights: [
      'Designed corporate product sales brochure for SunPro broad spectrum protease enzyme',
      'Visualized research trial data & growth rate charts (Tilapia, Broiler, Swine)',
      'Formatted international certification badges and global export map'
    ],
    imageUrl: brochureBifoldImg,
    span: 'col-span-1 md:col-span-2',
    tags: ['Bi-Fold Brochure', 'Data Visualization', 'Sales Collateral', 'Print Layout']
  },
  {
    id: 'taichi-betaine-hcl-flyer',
    title: 'Tai Chi Betaine HCL Technical Product Flyer',
    categoryKey: 'branding',
    categoryLabel: 'Brand Identity & Print Layout',
    badge: 'Product Sheet',
    description: 'Technical product flyer and specification brochure designed for Tai Chi Betaine HCL (>98% content), highlighting osmotic pressure protection, meat drip loss prevention, swine/poultry dosage guidelines, and FDA/HACCP/GMP+ quality certifications.',
    highlights: [
      'Designed technical product flyer for Betaine HCL (>98% purity grade)',
      'Structured species-specific dosage recommendations for Poultry, Aqua & Swine',
      'Created water splash & livestock composite graphics with clean ISO/HACCP badges'
    ],
    imageUrl: betaineBrochureImg,
    span: 'col-span-1 md:col-span-2',
    tags: ['Product Sheet', 'Print Layout', 'B2B Marketing', 'Agricultural Additives']
  },
  {
    id: 'taichi-csp-brochure',
    title: 'Copper Sulfate Pentahydrate (CSP) Technical Spec Brochure',
    categoryKey: 'branding',
    categoryLabel: 'Brand Identity & Print Layout',
    badge: 'Spec Sheet',
    description: 'Technical product brochure for Tai Chi Copper Sulfate Pentahydrate (>=25% Cu), featuring chemical specifications, swine/poultry/aqua usage charts, and international ISO / HACCP / FAMI-QS quality assurance certifications.',
    highlights: [
      'Formatted technical spec sheet detailing Cu element breakdown (>=25.0%)',
      'Designed species dosage guide and storage requirement layout',
      'Integrated international quality assurance certification seals'
    ],
    imageUrl: brochureCspImg,
    span: 'col-span-1 md:col-span-2',
    tags: ['Product Brochure', 'Technical Spec Sheet', 'Quality Certification', 'Print Layout']
  },
  {
    id: 'sphemix-mineral-blends-flyer',
    title: 'SPHEMIX P & S Inorganic Mineral Blends Spec Sheet',
    categoryKey: 'branding',
    categoryLabel: 'Brand Identity & Print Layout',
    badge: 'Product Spec Sheet',
    description: 'Dual-side corporate product brochure for SPHEMIX P (Poultry) and SPHEMIX S (Swine) inorganic mineral blends, detailing copper/iron/zinc/manganese mineral content, dosage instructions, and Clark Freeport office contact details.',
    highlights: [
      'Designed dual product specification layouts for SPHEMIX Poultry & Swine lines',
      'Structured key inorganic mineral content tables (Cu, Fe, Zn, Mn)',
      'Created clean B2B layout with Clark Freeport Zone corporate header'
    ],
    imageUrl: brochureSphemixImg,
    span: 'col-span-1 md:col-span-2',
    tags: ['Product Flyer', 'Agricultural Product', 'Technical Spec Sheet', 'Branding']
  },
  {
    id: 'taichi-balance-of-nature-ad',
    title: 'Tai Chi "Balance of Nature" Print Magazine Advertisement',
    categoryKey: 'branding',
    categoryLabel: 'Brand Identity & Print Advertising',
    badge: 'Magazine Ad',
    description: 'Full-page magazine print advertisement design featuring Tai Chi Newtech corporate slogan "Together We Can Nourish Tomorrow and Sustain Today", futuristic balance scale visual graphics, glass sphere icons, and emerald gradient background.',
    highlights: [
      'Created full-page commercial magazine ad for industrial feed additive publications',
      'Designed 3D balance scale concept symbolizing environmental and agricultural harmony',
      'Emphasized brand identity tagline: "Together We Can Nourish Tomorrow and Sustain Today"'
    ],
    imageUrl: magazinePageImg,
    span: 'col-span-1 md:col-span-2',
    tags: ['Magazine Ad', 'Print Advertising', 'Brand Slogan', 'Editorial Layout']
  },
  {
    id: 'taichi-rollup-standee-tarp',
    title: 'Tai Chi Corporate Exhibition Roll-Up Standee Banner',
    categoryKey: 'branding',
    categoryLabel: 'Brand Identity & Spatial Design',
    badge: 'Roll-Up Banner',
    description: '7-foot corporate exhibition roll-up banner stand display for Tai Chi Newtech, featuring global reach world map, full feed additive product catalog hierarchy (Antimicrobial Peptides, Enzymes, Organic Minerals), product bag lineup, and trade show graphics.',
    highlights: [
      'Designed large-format 7ft roll-up exhibition banner for international trade expos',
      'Organized comprehensive product breakdown across Functional, Nutritional & Commodity feed lines',
      'Structured global distribution map and FDA/FAMI-QS quality badges'
    ],
    imageUrl: tarpImg,
    span: 'col-span-1 md:col-span-2',
    tags: ['Roll-Up Banner', 'Exhibition Graphic', 'Trade Show Banner', 'Product Lineup']
  },
  {
    id: 'taichi-2025-calendar',
    title: 'Tai Chi Newtech 2025 Corporate Desk Calendar',
    categoryKey: 'branding',
    categoryLabel: 'Brand Identity & Print Collateral',
    badge: 'Corporate Calendar',
    description: 'Corporate spiral-bound desktop calendar cover design for Tai Chi Newtech Inc. 2025, featuring the "Balance of Nature" research concept, grain hand icon, DNA double helix motif, and Clark Freeport company contact header.',
    highlights: [
      'Designed corporate executive calendar cover for 2025 client giveaways',
      'Integrated DNA helix and grain sprout composite graphics',
      'Maintained strict corporate brand guidelines across print media'
    ],
    imageUrl: calendarCoverImg,
    span: 'col-span-1 md:col-span-2',
    tags: ['Corporate Calendar', 'Print Collateral', 'Desk Accessory', 'Brand Identity']
  },
  {
    id: 'taichi-executive-business-card',
    title: 'Tai Chi Newtech Senior Executive Business Card',
    categoryKey: 'branding',
    categoryLabel: 'Brand Identity & Visual System',
    badge: 'Business Card',
    description: 'Modern corporate executive business card design mockup featuring Tai Chi Newtech vector logo emblem, custom QR code link to company website, cyan wave graphic accent, and clean typographic layout on premium paper stock.',
    highlights: [
      'Designed front & back executive business card layout with custom QR code integration',
      'Implemented brand color palette (cyan & dark slate) with modern geometric borders',
      'Prepared print-ready vector files with bleed and margin specifications'
    ],
    imageUrl: callingCard2Img,
    span: 'col-span-1',
    tags: ['Business Card', 'QR Code Integration', 'Corporate Stationery', 'Logo Lockup']
  },
  {
    id: 'ccdi-executive-business-card',
    title: 'Clarkbase Construction (CCDI) Executive Business Card',
    categoryKey: 'branding',
    categoryLabel: 'Brand Identity & Visual System',
    badge: 'Business Card',
    description: 'Corporate executive business card mockup for Clarkbase Construction Dev\'t Inc., featuring the CCDI architectural roof pillar logo, dark navy & gold color scheme, contact QR code, and structured sales rep layout on heavy matte cardstock.',
    highlights: [
      'Designed double-sided business card with CCDI architectural roof pillar logo mark',
      'Integrated digital vCard / website QR code on reverse face',
      'Applied gold & navy color scheme for heavy civil engineering brand identity'
    ],
    imageUrl: callingCardImg,
    span: 'col-span-1',
    tags: ['Business Card', 'CCDI Branding', 'Stationery Mockup', 'QR Code Integration']
  },
  {
    id: 'newtech-taichi-dual-business-card',
    title: 'Newtech Industrial & Tai Chi Dual Logo Business Card',
    categoryKey: 'branding',
    categoryLabel: 'Brand Identity & Visual System',
    badge: 'Business Card',
    description: 'Bilingual joint venture business card mockup for Newtech Industrial Solution Co., Ltd. (Thailand) & Tai Chi Newtech Inc., featuring dual vector emblem lockups, angular blue accent bar, and dual English/Thai address typography.',
    highlights: [
      'Designed joint venture corporate business card featuring dual logo lockups',
      'Structured bilingual address typography (Thai & English) for international office handoff',
      'Crafted minimalist layout with high contrast blue structural rule'
    ],
    imageUrl: callingCard1Img,
    span: 'col-span-1',
    tags: ['Business Card', 'Dual Logo Lockup', 'Bilingual Layout', 'Corporate Stationery']
  },
  {
    id: 'biotric-l-bottle-mockup',
    title: 'Biotric-L Liquid Acidifier Container Mockup',
    categoryKey: '3d-print',
    categoryLabel: '3D Product Design & Packaging',
    badge: '3D Product Mockup',
    description: '3D studio product mockup and container label layout for Biotric-L Liquid Acidifier (Tai Chi Newtech), featuring clean industrial product typography, technical dosage specifications, and liquid feed additive container modeling.',
    highlights: [
      'Created 3D studio product render for liquid feed additive HDPE bottle container',
      'Designed product label architecture with active ingredient breakdown and safety warnings',
      'Rendered soft shadows and realistic lighting on stone podium pedestal'
    ],
    imageUrl: bottleImg,
    span: 'col-span-1 md:col-span-2',
    tags: ['3D Product Render', 'Container Label', 'Packaging Design', 'Industrial Branding']
  },
  {
    id: 'everwell-sack-packaging-mockup',
    title: 'Everwell Life Science Commercial Feed Sack Packaging',
    categoryKey: '3d-print',
    categoryLabel: '3D Product Design & Packaging',
    badge: '3D Packaging Mockup',
    description: '3D product mockup and industrial bag packaging design for Everwell Life Science Co., Ltd., featuring clean wave emblem branding, teal accent base, window area, and heavy-duty agricultural feed bag structure.',
    highlights: [
      'Modeled 3D industrial paper/woven bag packaging for agricultural feed products',
      'Designed wave vector logo emblem and structured graphic grid layout',
      'Created realistic studio rendering with custom shadow mapping'
    ],
    imageUrl: sackPackagingImg,
    span: 'col-span-1 md:col-span-2',
    tags: ['Packaging Design', 'Industrial Sack', '3D Packaging Render', 'Brand System']
  },
];

export const skills = skillCategories.flatMap(c => c.skills);
