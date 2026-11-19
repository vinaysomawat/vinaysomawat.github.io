export const bio = [
  "Senior Frontend Engineer with 6 years building TypeScript products in React, Next.js and Angular (with Node.js on the backend) across fintech, logistics and healthtech — platforms used by 300K+ sellers and 100K+ retail agents.",
  "I led a zero-downtime AngularJS → Angular 19 migration, introduced micro-frontends that let 3 teams release independently, and drove a design system that cut UI bugs 35%.",
  "I also ship production AI: a RAG knowledge assistant used by 15K staff, and an LLM-powered CI pipeline that cut release time 80%. When I'm not writing code, I'm crossing mountain passes — including Khardung La at 18,379 ft.",
];

export const skills = [
  "React",
  "Next.js",
  "Angular",
  "Signals",
  "TypeScript",
  "JavaScript",
  "RxJS",
  "NgRx",
  "Tailwind CSS",
  "Micro-frontends",
  "Design Systems",
  "Accessibility",
  "Node.js",
  "Express",
  "GraphQL",
  "WebSockets",
  "SSE",
  "PostgreSQL",
  "Python",
  "Claude API",
  "OpenAI",
  "RAG",
  "LangChain",
  "Vitest",
  "Jest",
  "Playwright",
  "Docker",
  "AWS",
  "GitHub Actions",
];

export const projects = [
  {
    title: "Personal OS",
    description:
      "A full-stack AI personal operating system built on Next.js 15 — six modules (interview prep, job hunt, finance, health, astrology, dashboard) using React Server Components, server actions and Postgres row-level security. An LLM gateway routes ~20 task types by cost and capability, with response caching and cost ceilings, powering 5 multimodal Telegram bots and 7 self-monitored scheduled jobs.",
    tags: ["Next.js 15", "React", "TypeScript", "Supabase (PostgreSQL)", "Claude API"],
    repo: "https://github.com/vinaysomawat/personal-ai-os",
    demo: "https://vinay-ai-os.vercel.app",
    icon: "fa-solid fa-robot",
  },
];

export const experience = [
  {
    title: "SS&C Technologies",
    duration: "August 2025 – September 2026",
    subtitle: "Senior Software Engineer",
    details: [
      "Built an LLM-powered GitHub Actions pipeline — automated code review, PR summaries, release notes, and Dockerized unit/integration/Playwright E2E runs on every PR — cutting release time 80%.",
      "Shipped a RAG knowledge assistant for 15K staff: 2,000+ questions/week via vector search over internal and policy docs, cutting search time 40%; chose SSE over WebSockets for proxy-safe, auto-reconnecting streams.",
      "Designed URL-driven auth switching between two Keycloak (OIDC) providers across 3 entry flows, unblocking a client launch for 2K staff users.",
      "Built the fee-engine and error-correction modules 0→1 with 90% test coverage; cut data-heavy screen load time from 5s to 3.5s (Core Web Vitals) via lazy loading and a 250 KB bundle reduction. Led code reviews for a team of 4.",
    ],
    tags: ["Angular", "React", "TypeScript", "NgRx", "Nx", "Keycloak", "Claude API", "RAG", "GitHub Actions", "Playwright"],
    icon: "sack-dollar",
    logo: "./assets/logos/ssc.svg",
  },
  {
    title: "Shiprocket Limited",
    duration: "September 2023 – June 2025",
    subtitle: "Software Engineer",
    details: [
      "Led the zero-downtime AngularJS → Angular 19 migration of 10+ high-traffic modules (300K+ sellers), rolled out behind feature flags for gradual release and instant rollback; added RBAC and 90%+ test coverage.",
      "Built global search with text/ID classification, contextual action suggestions and dynamic navigation; added keyboard shortcuts and ARIA roles, lifting user efficiency 40% (measured via Google Analytics funnels).",
      "Built an AI-powered courier rule engine (OpenAI SDK, Pydantic) automating shipping rules — dynamic follow-ups, validation, courier prioritization and exclusion logic — cutting manual rule creation 60%.",
      "Drove adoption of a framework-agnostic design system (StencilJS Web Components, Storybook, atomic design), cutting UI bugs 35% and component dev time 40%.",
    ],
    tags: ["Angular 19", "AngularJS", "TypeScript", "NgRx", "StencilJS", "Storybook", "OpenAI"],
    icon: "truck-fast",
    logo: "./assets/logos/shiprocket.png",
  },
  {
    title: "Biofourmis India Pvt. Ltd.",
    duration: "April 2022 – July 2023",
    subtitle: "Software Engineer",
    details: [
      "Introduced micro-frontends (Webpack Module Federation), enabling 3 teams to release independently.",
      "Architected multi-region deployment with dynamic API routing and failover, cutting global latency 10%; received the Bravo Award (Q3 2023).",
      "Built real-time patient monitoring (WebSockets, NGXS) with Countly analytics, enabling 24/7 care-team collaboration.",
      "Built live device switching for Twilio telehealth calls — hot-swapping cameras, headsets and mics mid-call with synced tracks and failure fallbacks; zero interruptions across ~200 daily calls, cutting support tickets 50%.",
    ],
    tags: ["Angular", "TypeScript", "NGXS", "Module Federation", "WebSockets", "Twilio Video"],
    icon: "heart-pulse",
    logo: "./assets/logos/biofourmis.png",
  },
  {
    title: "Trustt (formerly Novopay Solutions)",
    duration: "July 2020 – April 2022",
    subtitle: "Software Engineer",
    details: [
      "Architected an AePS platform routing 50K+ daily transactions via browser loopback APIs for secure biometric RD-device PID capture.",
      "Engineered secure React eKYC pipelines — UIDAI XML parsing, base64 image decoding and client-side data masking.",
      "Built a Node.js/Express API gateway (reverse proxy for the frontend, Java microservices and external banking APIs) with Mongoose/Zod-validated schemas and direct AWS S3-to-CDN uploads.",
      "Designed a QR-code wallet ledger that cut transaction failures 20% and drove a 35% increase in merchant adoption.",
    ],
    tags: ["React", "JavaScript", "Node.js", "Express", "AWS S3"],
    icon: "qrcode",
    logo: "./assets/logos/trustt.png",
  },
];

export const education = [
  {
    title: "B.Tech. in Computer Science and Engineering",
    duration: "2016 – 2020",
    subtitle: "National Institute of Technology, Warangal",
    details: [],
    tags: [],
    icon: "graduation-cap",
    logo: "./assets/logos/nitw.png",
  },
];

export const adventures = [
  {
    title: "Treks Completed",
    icon: "fa-solid fa-person-hiking",
    accent: "green",
    items: [
      {
        name: "Chandrashila Trek",
        coords: [30.489, 79.217],
        state: "Uttarakhand",
        height: "13,123 ft",
        duration: "3 Days",
        level: "Moderate",
      },
      {
        name: "Kedarkantha Trek",
        coords: [31.0222, 78.1717],
        state: "Uttarakhand",
        height: "12,500 ft",
        duration: "6 Days",
        level: "Moderate",
      },
      {
        name: "Kheerganga Trek",
        coords: [31.997, 77.511],
        state: "Himachal Pradesh",
        height: "9,711 ft",
        duration: "2 Days",
        level: "Moderate",
      },
      {
        name: "Jalori Pass Trek",
        coords: [31.537, 77.374],
        state: "Himachal Pradesh",
        height: "10,800 ft",
        duration: "1 Day",
        level: "Easy",
      },
      {
        name: "Triund Trek",
        coords: [32.26, 76.348],
        state: "Himachal Pradesh",
        height: "9,350 ft",
        duration: "2 Days",
        level: "Easy",
      },
      {
        name: "Shri Mata Vaishno Devi Trek",
        coords: [33.03, 74.949],
        state: "Jammu & Kashmir",
        height: "5,200 ft",
        duration: "2 Days",
        level: "Easy",
      },
    ],
  },
  {
    title: "Mountain Passes Explored",
    icon: "fa-solid fa-road",
    accent: "gold",
    items: [
      {
        name: "Khardung La Pass",
        coords: [34.2785, 77.604],
        state: "Ladakh",
        height: "18,379 ft",
      },
      {
        name: "Chang La Pass",
        coords: [34.047, 77.929],
        state: "Ladakh",
        height: "17,590 ft",
      },
      {
        name: "Tanglang La Pass",
        coords: [33.507, 77.769],
        state: "Ladakh",
        height: "17,480 ft",
      },
      {
        name: "Lachung La Pass",
        coords: [33.08, 77.6],
        state: "Ladakh",
        height: "16,616 ft",
      },
      {
        name: "Baralacha La Pass",
        coords: [32.759, 77.421],
        state: "Himachal Pradesh",
        height: "16,040 ft",
      },
      {
        name: "Nakeela Pass",
        coords: [32.945, 77.69],
        state: "Himachal Pradesh",
        height: "15,547 ft",
      },
      {
        name: "Kunzum Pass",
        coords: [32.3967, 77.6383],
        state: "Himachal Pradesh",
        height: "14,931 ft",
      },
      {
        name: "ZojiLa Pass",
        coords: [34.28, 75.472],
        state: "Jammu & Kashmir",
        height: "11,575 ft",
      },
    ],
  },
];

// Multi-day road circuits, shown as cards in the Adventures section (stops listed in driving order).
// `type: "pass"` marks a mountain pass (shown as a chip with its height);
// `keyStop: true` lists a stop among the "key stops" chips.
export const circuits = [
  {
    name: "Ladakh Circuit",
    route: "Delhi → Manali → Leh → Srinagar → Delhi",
    region: "Delhi · Himachal Pradesh · Ladakh · Jammu & Kashmir",
    distance: "~2,700 km",
    highest: { name: "Khardung La", height: "18,379 ft" },
    stops: [
      { name: "Delhi", coords: [28.6139, 77.209], keyStop: true },
      { name: "Manali", coords: [32.2432, 77.1892], keyStop: true },
      { name: "Baralacha La", coords: [32.759, 77.421], type: "pass", height: "16,040 ft" },
      { name: "Sarchu", coords: [32.9087, 77.5705] },
      { name: "Nakee La", coords: [32.945, 77.69], type: "pass", height: "15,547 ft" },
      { name: "Lachung La", coords: [33.08, 77.6], type: "pass", height: "16,616 ft" },
      { name: "Tanglang La", coords: [33.507, 77.769], type: "pass", height: "17,480 ft" },
      { name: "Leh", coords: [34.1526, 77.5771], keyStop: true },
      { name: "Chang La", coords: [34.047, 77.929], type: "pass", height: "17,590 ft" },
      { name: "Pangong Tso", coords: [33.9194, 78.4482], keyStop: true },
      { name: "Nubra", coords: [34.5513, 77.5626], keyStop: true },
      { name: "Khardung La", coords: [34.2785, 77.604], type: "pass", height: "18,379 ft" },
      { name: "Leh", coords: [34.1526, 77.5771] },
      { name: "Kargil", coords: [34.5539, 76.1349], keyStop: true },
      { name: "Zoji La", coords: [34.28, 75.472], type: "pass", height: "11,575 ft" },
      { name: "Srinagar", coords: [34.0837, 74.7973], keyStop: true },
      { name: "Jammu", coords: [32.7266, 74.857], keyStop: true },
      { name: "Delhi", coords: [28.6139, 77.209] },
    ],
  },
  {
    name: "Spiti Circuit",
    route: "Jaipur → Shimla → Kaza → Manali → Jaipur",
    region: "Rajasthan · Kinnaur · Spiti · Lahaul, Himachal Pradesh",
    distance: "~2,000 km",
    highest: { name: "Kunzum La", height: "14,931 ft" },
    stops: [
      { name: "Jaipur", coords: [26.9124, 75.7873], keyStop: true },
      { name: "Shimla", coords: [31.1048, 77.1734], keyStop: true },
      { name: "Kalpa", coords: [31.5377, 78.2547], keyStop: true },
      { name: "Nako", coords: [31.8807, 78.6271], keyStop: true },
      { name: "Tabo", coords: [32.0937, 78.3829], keyStop: true },
      { name: "Dhankar", coords: [32.0846, 78.2178] },
      { name: "Kaza", coords: [32.2276, 78.0711], keyStop: true },
      { name: "Losar", coords: [32.4367, 77.7519] },
      { name: "Kunzum La", coords: [32.3967, 77.6383], type: "pass", height: "14,931 ft" },
      { name: "Chandratal", coords: [32.4753, 77.6169], keyStop: true },
      { name: "Batal", coords: [32.3633, 77.6236] },
      { name: "Manali", coords: [32.2432, 77.1892], keyStop: true },
      { name: "Jaipur", coords: [26.9124, 75.7873] },
    ],
  },
];

export const contact = [
  {
    label: "vinaysomawat40@gmail.com",
    link: "mailto:vinaysomawat40@gmail.com",
    icon: "fa-solid fa-envelope",
  },
  {
    label: "LinkedIn",
    link: "https://www.linkedin.com/in/vinaysomawat/",
    icon: "fa-brands fa-linkedin",
  },
  {
    label: "GitHub",
    link: "https://github.com/vinaysomawat",
    icon: "fa-brands fa-github",
  },
  {
    label: "Medium",
    link: "https://vinaysomawat.medium.com/",
    icon: "fa-brands fa-medium",
  },
];

export const footer = [
  {
    label: "copyright-text",
    data: ["Vinay Somawat · Senior Frontend Engineer"],
  },
];
