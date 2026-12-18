export type ProjectVisual = "commerce" | "booking" | "studio";

export type Project = {
  id: string;
  number: string;
  title: string;
  category: string;
  year: string;
  summary: string;
  challenge: string;
  solution: string;
  outcome: string;
  stack: string[];
  deliverables: string[];
  visual: ProjectVisual;
  liveUrl?: string;
};

export const projects: Project[] = [
  {
    id: "fleur-flower-shop",
    number: "01",
    title: "Fleur Flower Shop",
    category: "WordPress · WooCommerce",
    year: "2026",
    summary: "A live flower shop with a custom WordPress theme, focused product discovery and a complete WooCommerce purchase flow.",
    challenge: "Turn a bespoke storefront design into a manageable WordPress website with clear product browsing and an ordering flow for flower delivery.",
    solution: "A custom WooCommerce theme with category, flower and price filters, product sorting, cart and checkout pages, and delivery details built into the order flow.",
    outcome: "A working online store with six demonstration products, real WooCommerce cart and checkout functionality, and content that can be managed through WordPress.",
    stack: ["WordPress", "WooCommerce", "PHP", "MySQL", "JavaScript"],
    deliverables: ["Custom WordPress theme", "Catalog filters and sorting", "WooCommerce cart and checkout", "Responsive storefront"],
    visual: "commerce",
    liveUrl: "https://wordpress-production-d524e3dd.up.railway.app/",
  },
  {
    id: "northline-booking",
    number: "02",
    title: "Northline Booking",
    category: "Laravel · React",
    year: "2026",
    summary: "A booking dashboard that turns complex availability, customer details and payments into one calm operational view.",
    challenge: "Bring several daily workflows into a single interface and keep scheduling data synchronized between the customer-facing app and the operations team.",
    solution: "A Laravel API with a React dashboard, role-aware views, reusable form components and explicit states for loading, errors and empty results.",
    outcome: "A scalable product foundation with clear API contracts and an interface designed for repeated, everyday use.",
    stack: ["Laravel", "React", "REST API", "MySQL", "JavaScript"],
    deliverables: ["API architecture", "React dashboard", "Booking workflows", "Third-party integrations"],
    visual: "booking",
  },
  {
    id: "forma-studio",
    number: "03",
    title: "Forma Studio",
    category: "WordPress · Elementor",
    year: "2026",
    summary: "An editorial portfolio system for an architecture studio, translating a precise Figma design into a flexible CMS.",
    challenge: "Preserve a highly art-directed layout across screen sizes without making routine publishing dependent on a designer or developer.",
    solution: "A structured Elementor build with global design tokens, custom project modules and responsive rules matched closely to the source designs.",
    outcome: "A maintainable publishing system where new case studies automatically inherit the studio's typography, spacing and visual rhythm.",
    stack: ["WordPress", "Elementor", "HTML", "CSS", "Figma"],
    deliverables: ["Pixel-aware Figma implementation", "Reusable page modules", "Responsive styling", "CMS configuration"],
    visual: "studio",
  },
];

export const services = [
  {
    number: "01",
    title: "Web application development",
    description: "Reliable Laravel backends, thoughtful React interfaces and clean API architecture built around your actual workflow.",
    items: ["Laravel & React", "Custom PHP development", "MySQL data modelling"],
  },
  {
    number: "02",
    title: "WordPress & eCommerce",
    description: "Custom themes, plugins and WooCommerce stores that are easy to manage and designed to grow with your business.",
    items: ["Theme & plugin development", "WooCommerce setup", "Elementor builds"],
  },
  {
    number: "03",
    title: "Frontend & integrations",
    description: "Precise layouts from Figma or Photoshop, responsive frontend development and dependable connections between services.",
    items: ["HTML, CSS & JavaScript", "API integrations", "Figma / PSD to code"],
  },
];

export const skillGroups = [
  { label: "Backend", skills: ["PHP", "Laravel", "MySQL", "REST APIs"] },
  { label: "Frontend", skills: ["React", "JavaScript", "HTML5", "CSS3"] },
  { label: "CMS & commerce", skills: ["WordPress", "WooCommerce", "Elementor", "Custom plugins"] },
  { label: "Workflow", skills: ["Figma to code", "PSD to code", "Theme editing", "API connections"] },
];

export const processSteps = [
  { number: "01", title: "Discover", text: "We align on goals, users, scope and the technical constraints before choosing a solution." },
  { number: "02", title: "Design the system", text: "I map the architecture, reusable components and integrations so the build stays coherent." },
  { number: "03", title: "Build & refine", text: "You see working progress, give feedback and get a product tested across key screens and flows." },
  { number: "04", title: "Launch & support", text: "I help with deployment, hand over clear documentation and stay available for the next iteration." },
];

export const faqs = [
  {
    question: "What kind of projects do you take on?",
    answer: "Custom Laravel and React applications, WordPress and WooCommerce websites, theme or plugin development, API integrations and precise frontend implementation from Figma or Photoshop.",
  },
  {
    question: "Can you work with an existing website or codebase?",
    answer: "Yes. I can audit the current setup, identify the safest route forward and then fix, extend or rebuild individual parts without losing what already works.",
  },
  {
    question: "Do you work with designs made in Figma or Photoshop?",
    answer: "Yes. I translate design files into responsive HTML, CSS and JavaScript, paying attention to typography, spacing, reusable components and real content states.",
  },
  {
    question: "Can you connect my site to another service?",
    answer: "Yes. I build API connections for payments, CRMs, booking tools and other third-party services, including error handling and clear data flows.",
  },
];
