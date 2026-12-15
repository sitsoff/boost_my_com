import { Icons } from "@/utils/Icons";

export const landingPageData = {
  header: {
    logo: "/assets/logo.png",
    nav: [
      { label: "About", href: "/#principle" },
      { label: "Contact", href: "/#contact" },
      { label: "Communication System", href: "/#architecture" },
      { label: "Method", href: "/#method" },
      { label: "AI Sales", href: "/pending" },
      { label: "Solutions", href: "/#expertise" },
      { label: "Case Study", href: "/#results" },
      { label: "Insights", href: "/pending" },
    ],
    cta: { label: "Get Started", href: "/pending" },
  },

  hero: {
    sectionLabel: "Infrastructure / 001",
    titleLines: ["Communication", "Infrastructure", "for Growth."],
    subtitle: "Most companies fail because they don't have a system.",
    description:
      "We build the system behind revenue — the layered infrastructure that turns communication into compounding distribution.",
    ctaPrimary: { label: "Start a Project", href: "/pending" },
    ctaSecondary: { label: "Schedule a Consultation", href: "/pending" },
    watermark: "BOOSTMYCOM",
    flowNodes: ["Visibility", "Acquisition", "Conversion"],
  },

  principle: {
    sectionLabel: "— Principle",
    headingStart: "Visibility alone does not",
    headingHighlight: "convert.",
    subtitle:
      "Structure does. Audience without infrastructure decays. Revenue follows the system, not the noise.",
  },

  architecture: {
    sectionLabel: "01 / Architecture",
    title: "System Architecture.",
    description:
      "Four layers, vertically integrated. Each layer is independent, instrumented, and built to compound the layer above it.",
    flowLabel: "↓ FLOW",
    layers: [
      {
        name: "Revenue Layer",
        description: "Conversion, deals, monetization",
        product: "BoostMyDeal",
      },
      {
        name: "AI Layer",
        description: "Automation and intelligence routing",
        product: "Models / Agents",
      },
      {
        name: "Communication Layer",
        description: "Narrative, content, broadcast",
        product: "Distribution",
      },
      {
        name: "Foundation",
        description: "Telephony, signal, infrastructure",
        product: "VoxSun",
      },
    ],
  },

  method: {
    sectionLabel: "02 / Method",
    title: "Six steps. One system.",
    subtitle: "Linear process / Continuous loop",
    steps: [
      { number: "01", name: "Audit", description: "Map current signal" },
      { number: "02", name: "Architecture", description: "Design the stack" },
      { number: "03", name: "Build", description: "Deploy infrastructure" },
      { number: "04", name: "Distribute", description: "Activate channels" },
      { number: "05", name: "Convert", description: "Route to revenue" },
      { number: "06", name: "Scale", description: "Compound the system" },
    ],
  },

  results: {
    sectionLabel: "03 / Evidence",
    titleLines: ["Real systems.", "Measurable results."],
    featured: {
      category: "Featured / Sport",
      title: "Jean Pascal vs Sergey Kovalev",
      description:
        "Distribution architecture deployed for a global boxing event. Signal owned end-to-end, from broadcast to deal flow.",
      stats: [
        { value: "82M", label: "Reach" },
        { value: "+312%", label: "Revenue" },
        { value: "1.4M", label: "PPV" },
        { value: "47", label: "Channels" },
      ],
      image: "/assets/results-featured.png",
    },
    cases: [
      {
        category: "Telecom",
        client: "VoxSun",
        metric: "+218%",
        label: "Pipeline acceleration",
      },
      {
        category: "Media",
        client: "Pastel Group",
        metric: "9.2M",
        label: "Audience built in 8 mo.",
      },
      {
        category: "Enterprise",
        client: "Confidential",
        metric: "4.1×",
        label: "Conversion uplift",
      },
    ],
  },

  expertise: {
    sectionLabel: "04 / Solutions",
    title: "Strategic Expertise",
    subtitle: "Built for Growth-Focused Organizations",
    categories: [
      "Companies",
      "Entrepreneurs",
      "Public figures",
      "Athletes",
      "Organizations",
    ],
    images: [
      { image: "/assets/expertise-companies.png", label: "Companies" },
      { image: "/assets/expertise-entrepreneurs.png", label: "Entrepreneurs" },
      { image: "/assets/expertise-figures.png", label: "Public figures" },
      { image: "/assets/expertise-athletes.png", label: "Athletes" },
    ],
  },

  systemComponents: {
    sectionLabel: "05 / Components",
    title: "System components.",
    description:
      "Modular by design. Composable by need. Each component operates independently and reports into the same revenue surface.",
    items: [
      { label: "Strategy", description: "Positioning, narrative, market map." },
      {
        label: "Production",
        description: "Editorial, video, broadcast assets.",
      },
      {
        label: "Distribution",
        description: "Owned, earned, paid channels.",
      },
      {
        label: "Conversion",
        description: "Deal flow, pipeline, monetization.",
      },
    ],
  },

  systemOutput: {
    sectionLabel: "06 / Output",
    title: "System output.",
    subtitle: "Last 30 days · sample",
    items: [
      {
        id: "#001",
        duration: "02:14",
        label: "Broadcast",
        image: "/assets/expertise-companies.png",
      },
      {
        id: "#003",
        duration: "03:47",
        label: "Campaign",
        image: "/assets/expertise-entrepreneurs.png",
      },
      {
        id: "#005",
        duration: "01:58",
        label: "Broadcast",
        image: "/assets/expertise-figures.png",
      },
      {
        id: "#007",
        duration: "04:22",
        label: "Distribution",
        image: "/assets/expertise-athletes.png",
      },
    ],
  },

  cta: {
    sectionLabel: "The Bottom Line",
    title: "We build the system behind revenue.",
    ctaLabel: "Start a Project",
    href: "/pending",
  },

  footer: {
    logo: "/assets/white-logo.png",
    tagline:
      "Communication infrastructure for growth-focused organizations.",
    sections: [
      {
        title: "Services",
        links: [
          { label: "Communication System", href: "/#architecture" },
          { label: "Method", href: "/#method" },
          { label: "AI Sales", href: "/pending" },
          { label: "Solutions", href: "/#expertise" },
          { label: "Case Studies", href: "/#results" },
        ],
      },
      {
        title: "Company",
        links: [
          { label: "About", href: "/#principle" },
          { label: "Insights", href: "/pending" },
          { label: "Contact", href: "/#contact" },
        ],
      },
      {
        title: "Legal",
        links: [
          { label: "Privacy Policy", href: "/pending" },
          { label: "Terms of Service", href: "/pending" },
        ],
      },
    ],
    socials: [
      { icon: Icons.instagram, href: "#" },
      { icon: Icons.youtube, href: "#" },
      { icon: Icons.X, href: "#" },
    ],
    copyright: `© ${new Date().getFullYear()} Boostmycom. All rights reserved.`,
  },
};
