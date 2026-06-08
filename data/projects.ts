export type Project = {
  slug: string;
  title: string;
  category: string;
  tags: string[];
  description: string;
  longDescription: string;
  cover: string;
  images: {
    src: string;
    alt: string;
    caption?: string;
  }[];
  whatWeDid: string[];
  client: string;
  year: string;
  services: string;
  feedback: {
    quote: string;
    author: string;
    position: string;
  };
};

export const projects: Project[] = [
  {
    slug: "brand-identity-lumina",
    title: "Lumina Brand Identity",
    category: "Branding",
    tags: ["Branding", "Design"],
    description: "A complete visual identity system for a luxury lighting brand entering the global market.",
    longDescription: `
      <p>Lumina came to us with a clear vision — to become the most recognized luxury lighting brand in the European market within three years. The challenge was translating that ambition into a visual language that felt both timeless and contemporary.</p>
      <p>We developed a comprehensive identity system rooted in the interplay of light and shadow. Every element — from the logomark to the packaging system — was designed to evoke the physical sensation of light moving through space.</p>
      <p>The result is a brand that feels confident, refined, and unmistakably premium across every touchpoint.</p>
    `,
    cover: "/images/projects/1.jpg",
    images: [
      { src: "/images/projects/case1.jpg", alt: "Lumina brand guidelines", caption: "Brand guidelines and color system" },
      { src: "/images/projects/case2.jpg", alt: "Lumina packaging", caption: "Premium packaging design" },
    ],
    whatWeDid: [
      "Logo design and logomark system",
      "Typography selection and type hierarchy",
      "Color palette and usage guidelines",
      "Brand voice and messaging framework",
      "Packaging design across 12 product lines",
      "Digital asset library and brand manual",
    ],
    client: "Lumina Lighting Co.",
    year: "2025",
    services: "Brand Identity, Packaging",
    feedback: {
      quote: "The team delivered far beyond our expectations. Our brand now commands the premium presence we always knew it deserved.",
      author: "Clara Voss",
      position: "CEO, Lumina Lighting Co.",
    },
  },
  {
    slug: "ecommerce-platform-merch",
    title: "Merch E-Commerce Platform",
    category: "Web Development",
    tags: ["Development", "UI/UX"],
    description: "A high-performance e-commerce platform built for a fashion-forward merchandise brand.",
    longDescription: `
      <p>Merch needed a digital storefront that matched the energy of their physical retail experience — fast, visually bold, and effortless to navigate. Their existing platform was losing customers at checkout and struggling under seasonal traffic spikes.</p>
      <p>We rebuilt their entire front-end from scratch using Next.js and a headless commerce architecture. The result was a 340ms average page load time and a checkout flow reduced from seven steps to three.</p>
      <p>Conversion rates improved by 38% in the first quarter following launch.</p>
    `,
    cover: "/images/projects/2.jpg",
    images: [
      { src: "/images/projects/case1.jpg", alt: "Merch homepage design", caption: "Homepage with dynamic product showcases" },
      { src: "/images/projects/case2.jpg", alt: "Merch checkout flow", caption: "Streamlined 3-step checkout" },
    ],
    whatWeDid: [
      "Full front-end rebuild in Next.js 16",
      "Headless commerce integration with Shopify",
      "Custom product filtering and search",
      "Optimized checkout flow redesign",
      "Performance optimization to sub-400ms loads",
      "Analytics and conversion tracking setup",
    ],
    client: "Merch Brand Studio",
    year: "2025",
    services: "Web Development, UI/UX",
    feedback: {
      quote: "Our conversion rate jumped 38% after launch. The team understood both the technical and commercial sides of what we needed.",
      author: "James Okafor",
      position: "Founder, Merch Brand Studio",
    },
  },
  {
    slug: "mobile-app-verdant",
    title: "Verdant Wellness App",
    category: "UI/UX",
    tags: ["UI/UX", "Mobile"],
    description: "End-to-end UX design for a wellness and mindfulness mobile application with 50k+ users.",
    longDescription: `
      <p>Verdant approached us after their MVP received strong traction but poor retention. Users were downloading the app but dropping off within the first week. The core product was solid — the experience around it was not.</p>
      <p>We conducted a full UX audit, ran user interviews across three demographics, and redesigned the onboarding flow, daily habit tracking, and content discovery systems from the ground up.</p>
      <p>Within two months of the redesign launch, day-30 retention improved from 12% to 41%.</p>
    `,
    cover: "/images/projects/3.jpg",
    images: [
      { src: "/images/projects/case1.jpg", alt: "Verdant onboarding screens", caption: "Redesigned onboarding flow" },
      { src: "/images/projects/case2.jpg", alt: "Verdant dashboard", caption: "Daily habit tracking dashboard" },
    ],
    whatWeDid: [
      "Full UX audit and heuristic evaluation",
      "User research and interview sessions",
      "Information architecture redesign",
      "Onboarding flow optimization",
      "Habit tracking UI system",
      "Prototype testing and iteration",
    ],
    client: "Verdant Health Inc.",
    year: "2026",
    services: "UI/UX, Mobile Design",
    feedback: {
      quote: "They diagnosed problems we didn't even know we had. The retention improvement speaks for itself.",
      author: "Priya Nair",
      position: "Product Lead, Verdant Health",
    },
  },
  {
    slug: "campaign-solaris",
    title: "Solaris Campaign",
    category: "Marketing",
    tags: ["Marketing", "Branding"],
    description: "An integrated digital marketing campaign for a solar energy company targeting homeowners.",
    longDescription: `
      <p>Solaris needed a campaign that could cut through the noise in an increasingly crowded clean energy market. The challenge was making solar panels emotionally compelling rather than purely functional.</p>
      <p>We built the campaign around a single insight — people don't buy solar panels, they buy energy independence. Every creative execution flowed from that idea, from the hero video to the landing page copy.</p>
      <p>The campaign generated 12,000 qualified leads in 90 days at a 62% lower cost per acquisition than their previous efforts.</p>
    `,
    cover: "/images/projects/4.jpg",
    images: [
      { src: "/images/projects/case1.jpg", alt: "Solaris campaign visuals", caption: "Hero campaign creative" },
      { src: "/images/projects/case2.jpg", alt: "Solaris landing page", caption: "High-converting landing page" },
    ],
    whatWeDid: [
      "Campaign strategy and concept development",
      "Hero video production and direction",
      "Landing page design and copywriting",
      "Paid social and search campaign setup",
      "A/B testing across 24 ad variants",
      "Lead nurture email sequence",
    ],
    client: "Solaris Energy Group",
    year: "2025",
    services: "Marketing, Strategy",
    feedback: {
      quote: "12,000 leads in 90 days. The creative team truly understood our audience and what drives them to act.",
      author: "David Marsh",
      position: "CMO, Solaris Energy Group",
    },
  },
  {
    slug: "web-design-haven",
    title: "Haven Interior Studio",
    category: "Web Design",
    tags: ["Design", "Development"],
    description: "A portfolio and booking website for a high-end interior design studio in London.",
    longDescription: `
      <p>Haven is one of London's most respected interior design studios, but their digital presence had not kept pace with the quality of their physical work. Their site was slow, hard to navigate, and failed to communicate the craftsmanship behind their projects.</p>
      <p>We designed a site that leads with imagery — full-bleed project photography, subtle scroll animations, and a typographic system that breathes luxury without shouting it.</p>
      <p>The studio reported a 55% increase in consultation requests in the first two months after launch.</p>
    `,
    cover: "/images/projects/5.jpg",
    images: [
      { src: "/images/projects/case1.jpg", alt: "Haven homepage", caption: "Full-bleed editorial homepage" },
      { src: "/images/projects/case2.jpg", alt: "Haven project gallery", caption: "Project gallery with filtering" },
    ],
    whatWeDid: [
      "Art direction and visual strategy",
      "Full website design in Figma",
      "Next.js development with GSAP animations",
      "CMS integration for project management",
      "Booking and inquiry flow design",
      "SEO and performance optimization",
    ],
    client: "Haven Interior Studio",
    year: "2026",
    services: "Web Design, Development",
    feedback: {
      quote: "Our website finally looks like the work we produce. Consultation requests are up 55% — the investment paid for itself in weeks.",
      author: "Sophie Hartwell",
      position: "Creative Director, Haven Studio",
    },
  },
  {
    slug: "dashboard-fintrack",
    title: "FinTrack Analytics Dashboard",
    category: "UI/UX",
    tags: ["UI/UX", "Development"],
    description: "A complex financial analytics dashboard redesign for a B2B fintech platform.",
    longDescription: `
      <p>FinTrack's existing dashboard was built by engineers for engineers. As the platform expanded into mid-market enterprise, they needed an interface that non-technical finance teams could use confidently without sacrificing analytical depth.</p>
      <p>We spent three weeks embedded with their customer success team, observing real user sessions and cataloguing pain points. The redesign reduced the average time to generate a report from 14 minutes to under 3.</p>
      <p>Post-launch NPS scores for the dashboard feature jumped from 24 to 67 within the first quarter.</p>
    `,
    cover: "/images/projects/6.jpg",
    images: [
      { src: "/images/projects/case1.jpg", alt: "FinTrack overview screen", caption: "Redesigned analytics overview" },
      { src: "/images/projects/case2.jpg", alt: "FinTrack report builder", caption: "Simplified report builder" },
    ],
    whatWeDid: [
      "Embedded user research and session analysis",
      "Information architecture overhaul",
      "Component library design in Figma",
      "Interactive prototype and usability testing",
      "Front-end implementation in React",
      "Design system documentation",
    ],
    client: "FinTrack Technologies",
    year: "2026",
    services: "UI/UX, Development",
    feedback: {
      quote: "Our NPS jumped from 24 to 67. The team transformed the most complained-about part of our product into our biggest selling point.",
      author: "Rachel Kim",
      position: "Head of Product, FinTrack",
    },
  },
];