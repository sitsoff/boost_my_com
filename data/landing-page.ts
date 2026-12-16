// Tous les textes, liens et images de la page d'accueil.
// Source du design : Figma « BOOSTMYSPORT » → page « boostmycom » → frame « Boostmycom ».

export const landingPageData = {
  header: {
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
    sectionLabel: "02 / Architecture",
    titleLines: ["System", "Architecture."],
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
        name: "Infrastructure",
        description: "Telephony, signal, foundation",
        product: "VoxSun",
      },
    ],
  },

  method: {
    sectionLabel: "03 / Method",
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
    sectionLabel: "04 / Evidence",
    titleLines: ["Real systems.", "Measurable results."],
    featured: {
      category: "Featured / Sport",
      titleMain: "Jean Pascal",
      titleSecondary: "vs Sergey Kovalev",
      description:
        "Distribution architecture deployed for a global boxing event. Signal owned end-to-end, from broadcast to deal flow.",
      stats: [
        { value: "82M", label: "Reach" },
        { value: "+312%", label: "Revenue" },
        { value: "1.4M", label: "PPV" },
        { value: "47", label: "Channels" },
      ],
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
    sectionLabel: "05 / Solutions",
    title: "Strategic Expertise",
    subtitle: "Built for Growth-Focused Organizations",
    // `position` = cadrage de la photo (object-position), repris du Figma.
    items: [
      { label: "Companies", image: "/assets/expertise-companies.png", position: "50% 50%" },
      { label: "Entrepreneurs", image: "/assets/expertise-entrepreneurs.png", position: "50% 25%" },
      { label: "Public figures", image: "/assets/expertise-figures.png", position: "50% 21%" },
      { label: "Athletes", image: "/assets/expertise-athletes.png", position: "50% 35%" },
      { label: "Organizations", image: "/assets/expertise-companies.png", position: "50% 50%" },
    ],
  },

  systemComponents: {
    sectionLabel: "06 / Components",
    title: "System components.",
    description:
      "Modular by design. Composable by need. Each component operates independently and reports into the same revenue surface.",
    items: [
      { label: "Strategy", description: "Positioning, narrative, market map." },
      { label: "Production", description: "Editorial, video, broadcast assets." },
      { label: "Distribution", description: "Owned, earned, paid channels." },
      { label: "Conversion", description: "Deal flow, pipeline, monetization." },
    ],
  },

  systemOutput: {
    sectionLabel: "07 / Output",
    title: "System output.",
    subtitle: "Last 30 days · sample",
    // Ajouter `video: "https://..."` à un élément pour rendre sa vignette cliquable.
    items: [
      { id: "#001", duration: "02:14", label: "Broadcast", image: "/assets/expertise-entrepreneurs.png" },
      { id: "#002", duration: "03:47", label: "Broadcast", image: "/assets/expertise-figures.png" },
      { id: "#003", duration: "01:58", label: "Broadcast", image: "/assets/expertise-athletes.png" },
      { id: "#004", duration: "04:22", label: "Broadcast", image: "/assets/expertise-entrepreneurs.png" },
      { id: "#005", duration: "02:36", label: "Broadcast", image: "/assets/expertise-figures.png" },
      { id: "#006", duration: "03:05", label: "Broadcast", image: "/assets/expertise-athletes.png" },
    ] as { id: string; duration: string; label: string; image: string; video?: string }[],
  },

  conclusion: {
    sectionLabel: "— Conclusion",
    titleStart: "We build the system behind",
    titleHighlight: "revenue.",
    cta: { label: "Start a Project", href: "/pending" },
  },

  footer: {
    tagline: "Communication infrastructure for companies that intend to grow.",
    columns: [
      {
        title: "System",
        links: [
          { label: "Architecture", href: "/#architecture" },
          { label: "Method", href: "/#method" },
          { label: "Components", href: "/#components" },
        ],
      },
      {
        title: "Stack",
        // Ajouter un `href` quand les URLs des produits sont connues.
        links: [
          { label: "BoostMyDeal" },
          { label: "VoxSun" },
          { label: "BoostMySport" },
        ],
      },
    ] as { title: string; links: { label: string; href?: string }[] }[],
    contact: {
      title: "Contact",
      email: "hello@boostmycom.com",
      location: "Montréal · Paris",
    },
    copyright: `© ${new Date().getFullYear()} BoostMyCom. All systems operational.`,
    watermark: "BOOSTMYCOM",
  },
};
