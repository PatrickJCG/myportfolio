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

export const personalInfo: PersonalInfo = {
  name: "Patrick John Galang",
  titles: ["Digital / Web Designer", "Entry-Level Junior Developer", "IT Staff"],
  location: "Dau, Mabalacat City, Pampanga, Philippines",
  emails: ["patrickgalang.2024@gmail.com"],
  phones: ["(+63) 949 302 3155", "(+63) 992 108 8936"],
  summary: "Digital & Web Designer with 7+ years of experience crafting modern web interfaces, digital marketing assets, brand identities, and 3D product visual mockups, complemented by front-end React web development and IT administration capabilities as secondary roles.",
  designBio: "As a Digital & Web Designer with 7+ years of experience at Tai Chi Newtech Inc. alongside successful client projects, I specialize in crafting clean, high-impact web layouts, brand identity systems, digital marketing assets, and 3D product mockups. I merge design aesthetics with technical precision to build visually compelling digital experiences.",
  devBio: "As an Entry-Level Junior Developer (Secondary Role), I build clean, fast, and responsive web applications with React, TypeScript, and Vite. My background in software administration and graphic design gives me a unique edge in structuring user-centric interfaces, Atomic Design component architecture, and smooth user flows."
};

export const codingProjects: CodingProject[] = [
  {
    id: "3d-ideation",
    title: "3D Ideation Web App",
    subtitle: "React | Vite | JavaScript",
    techStack: ["React", "Vite", "JavaScript", "Atomic Design", "React Hooks", "API Integration"],
    description: "Built a custom React application that manages different AI agents to help generate product designs.",
    highlights: [
      "Built a custom React application that manages different AI agents to help generate product designs.",
      "Organized the project files using Atomic Design principles so the code is easy to read, scale, and reuse.",
      "Used React hooks to smoothly manage complex data and keep the application running fast."
    ],
    tag: "Featured AI Web App",
    githubUrl: "https://github.com/PatrickJCG/3D-Ideation.git"
  },
  {
    id: "ccdi-website",
    title: "Clarkbase Construction Dev't Inc. (CCDI) Website Initial Design",
    subtitle: "React | TypeScript | Tailwind CSS | Vite",
    techStack: ["React", "TypeScript", "Tailwind CSS", "Vite", "Atomic Design", "Responsive Layout"],
    description: "Designed and prototyped the initial corporate web platform for Clarkbase Construction Dev't Inc., featuring structured project portfolios, construction service breakdowns, and modern interactive UI components.",
    highlights: [
      "Architected clean component layout using Atomic Design structure (atoms, molecules, organisms) for modularity.",
      "Built interactive project portfolio showcases and service breakdown components tailored for construction clients.",
      "Implemented responsive UI with Tailwind CSS and TypeScript for robust type safety and smooth user experience."
    ],
    tag: "Corporate Web Design",
    imageUrl: ccdiWebsiteMockupImg,
    demoUrl: "https://ccdi-website.vercel.app/",
    githubUrl: "https://github.com/patrickgalang/ccdi-website"
  },
  {
    id: "taichi-website",
    title: "Tai Chi Newtech Inc. Showcase Website Initial Design",
    subtitle: "React | TypeScript | Tailwind CSS | Vite",
    techStack: ["React", "TypeScript", "Tailwind CSS", "Vite", "Atomic Design", "Product Showcase"],
    description: "Created the initial digital web platform design for Tai Chi Newtech Inc., featuring specialized agricultural product catalogs, animal feed additive specifications, and corporate branding assets.",
    highlights: [
      "Designed an intuitive product catalog and interactive showcase for agricultural & feed additive product lines.",
      "Seamlessly integrated Tai Chi's brand identity, B2B marketing assets, and technical product specifications.",
      "Structured with scalable React & TypeScript components built with Atomic Design architecture."
    ],
    tag: "Product & Corporate Web Design",
    imageUrl: taichiWebsiteMockupImg,
    demoUrl: "https://taichi-website-l6kx.vercel.app/",
    githubUrl: "https://github.com/patrickgalang/taichi-newtech-showcase"
  }
];

export const workExperiences: WorkExperience[] = [
  {
    company: "Tai Chi Newtech Inc.",
    role: "Graphic Designer & Marketing Specialist",
    period: "Dec 2018 - Feb 2026",
    location: "Philippines",
    itResponsibilities: [
      "Evaluated and tested various software solutions to determine if they were a good technical and operational fit for the company's needs.",
      "Successfully implemented and rolled out DingTalk across the organization to centralize team communication and management.",
      "Improved company-wide daily workflows by setting up and managing tools like Trello for project tracking and ChatGPT for team productivity.",
      "Managed essential IT infrastructure, including domain hosting setup via Bluehost and deploying company-wide antivirus software to secure business data."
    ],
    designResponsibilities: [
      {
        title: "Vector & Logo Design",
        description: "Created custom logos and vector assets using Illustrator and Adobe Fresco."
      },
      {
        title: "Photo Manipulation & AI",
        description: "Retouched images, blended photos, and generated marketing assets using Photoshop and Adobe Firefly."
      },
      {
        title: "Presentation & Layout Design",
        description: "Built professional B2B pitch decks for agricultural clients and designed digital layouts using MS PowerPoint and Canva."
      },
      {
        title: "3D Modeling & Product Design",
        description: "Modeled product mock-ups using Blender 3D."
      }
    ],
    generalResponsibilities: [
      "Strategic Marketing & Branding: Boost brand visibility and customer engagement through marketing plans. Enhance company identity with effective branding strategies.",
      "Project Management & Coordination: Lead projects to completion, collaborate across teams to improve efficiency, and manage timelines using Trello.",
      "Design & Print Production: Produce design materials (brochures, posters, ID cards, etc.) and ensure high-quality pre-press printing.",
      "Sales & Event Support: Create engaging marketing materials with sales and technical teams, support event marketing, and manage booths."
    ]
  }
];

export const skillCategories: SkillCategory[] = [
  {
    category: "Digital & Web Design (Primary Role)",
    skills: [
      { name: "Figma", badge: "UI/UX & Web" },
      { name: "Photoshop", badge: "Digital Graphics" },
      { name: "Illustrator", badge: "Vector & Logos" },
      { name: "Blender 3D", badge: "3D Visuals & Mockups" },
      { name: "Fresco", badge: "Digital Drawing" },
      { name: "Adobe Firefly", badge: "Generative AI" },
      { name: "Canva", badge: "Digital Layouts" },
      { name: "MS PowerPoint", badge: "B2B Pitch Decks" },
      { name: "Adobe XD", badge: "UI Prototyping" },
      { name: "Adobe Express", badge: "Social Media Assets" },
      { name: "CapCut", badge: "Video Editing" }
    ]
  },
  {
    category: "Front-End Web Development (Secondary Role)",
    skills: [
      { name: "JavaScript", badge: "Language" },
      { name: "React", badge: "Framework" },
      { name: "TypeScript", badge: "Typed JS" },
      { name: "HTML5", badge: "Semantic Web" },
      { name: "CSS3 & Tailwind", badge: "Styling" },
      { name: "Vite", badge: "Build Tool" },
      { name: "Git", badge: "VCS" },
      { name: "npm", badge: "Package Manager" },
      { name: "Atomic Design Structure", badge: "Architecture" },
      { name: "React Hooks (useContext)", badge: "State" },
      { name: "API Connections", badge: "Integration" }
    ]
  },
  {
    category: "IT Administration & Infrastructure (Secondary Role)",
    skills: [
      { name: "Software Evaluation", badge: "IT Admin" },
      { name: "Cloud Hosting (Bluehost)", badge: "Infrastructure" },
      { name: "Workspace Automation", badge: "Workflows" },
      { name: "IT Security Basics", badge: "Security" },
      { name: "DingTalk Rollout", badge: "Team Ops" },
      { name: "Trello Management", badge: "Project Ops" }
    ]
  },
  {
    category: "AI & Productivity",
    skills: [
      { name: "Gemini", badge: "AI Agent" },
      { name: "ChatGPT", badge: "AI Productivity" },
      { name: "Adobe Firefly", badge: "Creative AI" }
    ]
  },
  {
    category: "Soft Skills & Languages",
    skills: [
      { name: "Creative Vision" },
      { name: "Proactive Problem Solving" },
      { name: "Versatile" },
      { name: "Strong Work Ethics" },
      { name: "Multi-tasking" },
      { name: "English (Fluent)", badge: "Language" },
      { name: "Filipino (Native)", badge: "Language" }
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
];

export const skills = skillCategories.flatMap(c => c.skills);
