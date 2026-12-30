/*
 * ============================================================
 *  PORTFOLIO CONTENT  (edit this file to update the site)
 * ============================================================
 *  Every planet's and star's text lives here; nothing is hard-coded in the DOM.
 *
 *  Experience / project fields:
 *    id, theme, planet   planet landscape + map sprite. theme is one of:
 *                        "asoma" | "da" | "basta" | "carter" | "peer" | "justice" | "skript"
 *    role, org, blurb    heading lines on the planet page
 *    location            experience only (projects do not show a location)
 *    status              optional badge, e.g. "Work in Progress"
 *    experience, myRole  overview paragraphs
 *    accomplishments     2 to 3 bullets
 *    accomplishmentsNote optional small note under the bullets heading
 *    techTabs            exactly three { label, items[] } tabs
 *    links               optional [{ label, href }] buttons
 *  Dates are intentionally not shown anywhere.
 *
 *  Achievements (stars in the telescope view) use:
 *    id, title, subtitle (optional second line), category, role, award, location,
 *    status ("complete" | "ongoing" | "research-complete"), statusLabel (short badge text),
 *    statusDetail (optional Status row), star ("gold" | "cyan" | "violet" sprite style),
 *    overview, myRole, accomplishments[], note (optional small note), techTabs[], links[]
 *  Empty optional fields are simply left out of the popup.
 *  Add a new achievement by adding an object; the map and popup render it.
 * ============================================================
 */
window.PORTFOLIO = {
  experience: [
    {
      id: "asoma",
      theme: "asoma",
      planet: "Calmara",
      role: "Software Engineer",
      org: "Asoma digital",
      blurb: "ADHD productivity startup app",
      location: "Atlanta, GA",
      experience: "Improved the reliability of a mobile productivity app by investigating notification delivery failures, improving debugging visibility, and fixing build issues that blocked device testing.",
      myRole: "Investigated notification behavior and app state, added structured logging and unit tests, worked with Apple notification integrations in Xcode, and resolved platform-specific build and lifecycle issues.",
      accomplishments: [
        "Traced a notification failure to a missing provider entitlement using controlled tests across three devices.",
        "Added structured diagnostic logging across two notification code paths, backed by 34 passing unit tests.",
        "Resolved three build-toolchain failures, including an OS lifecycle migration, restoring on-device feature verification."
      ],
      techTabs: [
        { label: "Languages", items: ["TypeScript", "JavaScript", "SQL", "CSS"] },
        { label: "Frameworks & SDKs", items: ["Apple platform SDKs", "Apple Notifications"] },
        { label: "Tools & Practices", items: ["Xcode", "Mobile debugging", "Unit testing", "Structured logging", "Device testing"] }
      ],
      links: []
    },
    {
      id: "dekalb-da",
      theme: "da",
      planet: "Lex Aurelia",
      role: "Software Engineer Intern",
      org: "Office of the DeKalb County District Attorney",
      blurb: "Legal data engineering and analytics",
      location: "Atlanta, GA",
      experience: "Prepared legacy case, gun, and crime data for investigative analysis, turning inconsistent records into datasets for crime intelligence and policy visualizations.",
      myRole: "Built reusable preprocessing workflows in Python, Pandas, and NumPy, supported secure cloud database access, and created visualizations for legal professionals.",
      accomplishments: [
        "Built reusable Python pipelines to clean and structure legacy investigative data, sampling discarded records at each stage to verify filtering.",
        "Helped organize and analyze records for temporal, geographic, and network-based crime patterns.",
        "Presented dashboards and statistical findings to DA's Office leadership to inform prosecution and community policy discussions."
      ],
      techTabs: [
        { label: "Languages", items: ["Python", "SQL"] },
        { label: "Libraries & Methods", items: ["Pandas", "NumPy", "Exploratory data analysis", "Statistical visualization"] },
        { label: "Tools & Data", items: ["Cloud-hosted relational databases", "Excel", "CSV", "JSON", "XML"] }
      ],
      links: []
    },
    {
      id: "basta-google",
      theme: "basta",
      planet: "Chroma-9",
      role: "Software Engineer Apprentice",
      org: "Google x BASTA",
      blurb: "Software Engineering Apprenticeship",
      location: "Remote",
      experience: "A selective ten-week apprenticeship with experienced Google engineers, focused on algorithmic problem-solving, debugging, and communicating technical tradeoffs.",
      myRole: "Solved data structures and algorithms problems, analyzed time and space complexity, debugged edge cases, and discussed correctness and alternatives with engineering mentors.",
      accomplishments: [
        "Selected from thousands of applicants for a 10-week software engineering apprenticeship.",
        "Refined algorithmic solutions by testing edge cases and weighing runtime and memory tradeoffs.",
        "Practiced explaining and defending implementation choices through mentor feedback and collaborative discussion."
      ],
      techTabs: [
        { label: "Data Structures", items: ["Hash tables", "Stacks", "Queues", "Algorithmic problem-solving"] },
        { label: "Algorithms & Analysis", items: ["Complexity analysis", "Edge-case testing", "Solution optimization"] },
        { label: "Engineering Practices", items: ["Debugging", "Technical communication", "Iterative feedback"] }
      ],
      links: []
    },
    {
      id: "carter-center",
      theme: "carter",
      planet: "Verdana",
      role: "Data Engineer",
      org: "The Carter Center",
      blurb: "AI Research Lab",
      location: "Atlanta, GA",
      experience: "Supported election-related social media research by turning a large unstructured corpus into structured, annotated data for machine-learning analysis.",
      myRole: "Built NLP preprocessing and metadata workflows, helped filter political content, prepared data for model training, and took part in annotation and disagreement validation.",
      accomplishments: [
        "Processed 77,000+ social media posts into about 19,000 election-relevant records through filtering and preprocessing.",
        "Assisted with human annotation across 12 political-stance labels, including disagreement and consistency review.",
        "Built text and metadata transformations that kept source, time, and engagement data for downstream RoBERTa model development and evaluation."
      ],
      techTabs: [
        { label: "Languages", items: ["Python"] },
        { label: "ML & NLP", items: ["NLP", "RoBERTa", "Topic modeling", "Text preprocessing"] },
        { label: "Data Methods", items: ["Metadata extraction", "Annotation workflows", "Data validation"] }
      ],
      links: []
    }
  ],

  projects: [
    {
      id: "peer",
      theme: "peer",
      planet: "Synapse",
      role: "Full-Stack Software Engineer",
      org: "Peer",
      blurb: "Financial market intelligence platform",
      experience: "A financial market intelligence platform with watchlists, interactive charts, historical quotes, AI summaries, price alerts, and subscriptions that make market data easier to explore.",
      myRole: "Architected full-stack features in Next.js and Supabase: symbol-keyed quote caching, backend sync jobs, alerts, auth, and financial-data, AI, and billing integrations.",
      accomplishments: [
        "Designed a shared, symbol-keyed quote cache estimated to cut upstream requests by about 90% in a modeled overlapping-watchlist scenario (estimate, not measured production impact).",
        "Cut response time for cached AI summaries by about 94% (4.6s to 0.27s) in reported testing.",
        "Built scheduled quote and history updates, a price-alert worker polling every 20 seconds, and Stripe webhook and reconciliation flows for subscriptions."
      ],
      techTabs: [
        { label: "Languages", items: ["TypeScript", "JavaScript", "SQL", "HTML", "CSS"] },
        { label: "Frameworks & Libraries", items: ["Next.js", "React", "Tailwind CSS", "Node.js"] },
        { label: "Tools & Services", items: ["Supabase", "PostgreSQL", "Railway", "Vercel", "Stripe", "Yahoo Finance", "Finnhub", "Google Gemini"] }
      ],
      links: [{ label: "View live project", href: "https://peer-topaz.vercel.app" }]
    },
    {
      id: "justice-ai",
      theme: "justice",
      planet: "Themis Prime",
      role: "Full-Stack / AI Software Engineer",
      org: "Justice AI",
      blurb: "Privacy-first legal research assistant",
      experience: "A local-first desktop legal research assistant that analyzes sensitive documents without external AI APIs, using document-grounded retrieval and citations.",
      myRole: "Worked on frontend and backend integration and the local RAG pipeline, connecting React, Vite, Tauri, Rust, document ingestion, hybrid search, and on-device Qwen3-8B inference.",
      accomplishments: [
        "Built local retrieval combining BM25, embedding cosine similarity, Reciprocal Rank Fusion, and MMR reranking to select source passages.",
        "Added document extraction and OCR for 16 file types, with file and page citations and citation assertion checks.",
        "Validated the app with 267 automated tests and a 77-case evaluation harness."
      ],
      techTabs: [
        { label: "Languages", items: ["Rust", "TypeScript", "JavaScript"] },
        { label: "Frameworks & AI", items: ["Tauri 2", "React", "Vite", "Qwen3-8B", "RAG", "BM25", "BGE-small-en-v1.5"] },
        { label: "Tools & Services", items: ["llama-cpp-2", "fastembed", "GGUF", "OCR", "Local vector storage", "Tailwind CSS"] }
      ],
      links: [{ label: "View on GitHub", href: "https://github.com/lastbaa/JusticeAI" }]
    },
    {
      id: "skript",
      theme: "skript",
      planet: "Scaffold-7",
      role: "Application Architect / Full-Stack Developer",
      org: "Skript",
      blurb: "Hybrid form-filling platform",
      status: "Work in Progress",
      experience: "Designing a hybrid local and cloud form system to standardize filling, saving, and securely managing documents that now need repetitive manual entry.",
      myRole: "Leading design and prototyping: system architecture, field mapping and template workflows, role-based authorization, offline sync strategy, and staged test-driven milestones.",
      accomplishmentsNote: "Design milestones, not shipped features.",
      accomplishments: [
        "Created a hybrid architecture separating local form interaction from cloud-hosted management and storage.",
        "Defined administrator and member permissions, including limits on members downloading completed forms.",
        "Developed a phased implementation plan with tests and validation checks for major form-processing features."
      ],
      techTabs: [
        { label: "Architecture", items: ["Local/cloud hybrid", "Offline-first design", "Role-based access control"] },
        { label: "Planned Application", items: ["Form-field mapping", "Template ingestion", "Synchronization workflows"] },
        { label: "Planned Infrastructure", items: ["Relational storage", "Secure document storage", "Encrypted local state"] }
      ],
      links: []
    }
  ],

  /* Achievement stars (telescope view). Separate from window.STARS below. */
  achievements: [
    {
      id: "belmont-fisk-hackathon",
      title: "Belmont-Fisk Social Justice Hackathon",
      category: "Hackathon / Award",
      role: "Team Lead",
      award: "1st Place",
      location: "Nashville, TN",
      status: "complete",
      statusLabel: "Completed",
      star: "gold",
      overview: "Led a team building a graph-theory approach to improving underserved Nashville transit routes, focused on community access and practical policy recommendations.",
      myRole: "Coordinated the team's solution and presented its data-driven transportation recommendations to local policymakers and community representatives.",
      accomplishments: [
        "Earned first place among dozens of competing teams.",
        "Applied graph theory to identify ways to improve neglected public transit routes.",
        "Presented findings and proposed improvements to Nashville policymakers and community board members."
      ],
      techTabs: [
        { label: "Concepts", items: ["Graph theory", "Transportation networks"] },
        { label: "Approach", items: ["Route optimization", "Data-driven analysis"] },
        { label: "Collaboration", items: ["Team leadership", "Technical presentation", "Policy communication"] }
      ],
      links: []
    },
    {
      id: "systematic-literature-review",
      title: "Systematic Literature Review",
      subtitle: "Conversational AI for Learning",
      category: "Research Involvement / Human-Computer Interaction",
      role: "Undergraduate Research Assistant",
      status: "ongoing",
      statusLabel: "Ongoing research",
      statusDetail: "Screening complete. Full-text review and AI-assisted replication are future work.",
      star: "cyan",
      overview: "A systematic review of how conversational AI supports learning, especially for multilingual users across sociocultural and educational contexts. The team searched the ACM Digital Library and applied explicit inclusion and exclusion criteria to find empirical studies.",
      myRole: "Refined the abstract-screening codebook, screened abstracts against the inclusion criteria, helped resolve screening disagreements, and authored the report's Code Book Disagreements section.",
      accomplishments: [
        "Part of a team screening effort that narrowed 634 title-query results to 218 abstracts retained for full-text review.",
        "Helped refine and apply four screening codes (USES_AI, IS_CONVO, FOR_EDU, WITH_PPL) while resolving ambiguous abstracts.",
        "Authored the Code Book Disagreements discussion on how ambiguity and incomplete abstracts affected reliability, and how the team tightened its criteria."
      ],
      note: "Listed coauthor of the semester report with Taylor Jackson and Claire Schwartz. Not a peer-reviewed publication.",
      techTabs: [
        { label: "Research Methods", items: ["Systematic literature review", "Abstract screening", "Inclusion and exclusion criteria"] },
        { label: "Analysis & Reliability", items: ["Codebook refinement", "Inter-rater disagreement resolution", "Qualitative review"] },
        { label: "Research Domain", items: ["Conversational AI", "Human-computer interaction", "Educational AI", "Multilingual learning"] }
      ],
      links: []
    },
    {
      id: "embodied-ai-research",
      title: "Embodied AI Research",
      subtitle: "Emergence: Active Querying",
      category: "Research Involvement / Embodied AI",
      role: "Undergraduate Researcher / Software Engineer",
      status: "research-complete",
      statusLabel: "Research complete",
      star: "violet",
      overview: "Studied how LLM-powered embodied agents navigate when access to environmental information is asymmetric. AI2-THOR simulations compare a fully informed leader, a perception-limited follower, and collaborative navigation with active queries.",
      myRole: "Developed agent policies and prompts, configured AI2-THOR simulations, generated navigation task sets, ran a configurable experiment harness, wrote task reproduction scripts, helped develop the methodology, analyzed results, and helped write the research paper.",
      accomplishments: [
        "Developed agent policies, prompt strategies, and simulation configurations for reproducible navigation and collaboration experiments.",
        "Generated repeatable navigation tasks and ran a configurable harness across conditions for systematic comparison of agent performance.",
        "Analyzed results and coauthored the write-up. The research repo reports 35% leader, 9% follower, and 17% collaborative success over 100 tasks per condition."
      ],
      techTabs: [
        { label: "Languages & Coding", items: ["Python", "Agent policy development", "Task-generation scripts"] },
        { label: "AI & Simulation", items: ["AI2-THOR", "Google Gemini", "LLM prompt engineering", "Embodied agents"] },
        { label: "Experimentation", items: ["Configurable experiment harness", "Reproducibility", "Simulation evaluation", "Results analysis"] }
      ],
      links: [{ label: "GitHub repo", href: "https://github.com/shaunbaek/emergence-active-querying" }]
    }
  ],

  /* Contact links shown on the landing page */
  links: [
    { label: "GitHub", href: "https://github.com/JustJokan" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/joseph-imeikanukpong/" },
    { label: "Resume", href: "assets/ResumeAug26.pdf" },
    { label: "Email", href: "mailto:imeikan.ukpong@emory.edu" },
    { label: "Classic site", href: "classic/" }
  ]
};

/*
 * Star catalogue for the Mission Control screen (cycles every 20 s).
 * Values are approximate, taken from each star's English Wikipedia
 * article infobox (retrieved Nov 2026). R☉ = solar radii, L☉ = solar
 * luminosities. Where estimates disagree a range is shown.
 */
window.STARS = [
  { name: "The Sun", cls: "G2V · yellow dwarf", tempK: 5772, temp: "5,772 K", radiusSol: 1, radius: "1 R☉ (696,000 km)", lum: "1 L☉", dist: "8.3 light-minutes (1 AU)",
    fate: "About 4.6 billion years into a ~10 billion-year main-sequence life. In ~5 billion years it swells into a red giant, then ends as a white dwarf." },
  { name: "Sirius A", cls: "A1V · white main-sequence", tempK: 9845, temp: "9,845 K", radiusSol: 1.71, radius: "1.71 R☉", lum: "24.7 L☉", dist: "8.6 light-years",
    fate: "~240 million years old, with a main-sequence life of about 1 billion years. Will become a red giant, then a white dwarf like its companion Sirius B." },
  { name: "Betelgeuse", cls: "M1–M2 Ia-ab · red supergiant", tempK: 3779, temp: "~3,780 K", radiusSol: 764, radius: "~640–764 R☉", lum: "~65,000–87,100 L☉", dist: "~548 light-years (estimates 408–548)",
    fate: "A young (~10–14 million years) massive star expected to explode as a core-collapse supernova within roughly the next 100,000 years, likely leaving a neutron star." },
  { name: "Rigel", cls: "B8 Ia · blue supergiant", tempK: 12100, temp: "12,100 K", radiusSol: 74.1, radius: "~74 R☉", lum: "~120,000 L☉", dist: "~848 light-years",
    fate: "About 8 million years old and ~21 solar masses. Expected to end its life in a core-collapse supernova." },
  { name: "Vega", cls: "A0V · white main-sequence", tempK: 9500, temp: "~8,900 K (equator) – 10,100 K (pole)", radiusSol: 2.7, radius: "2.4–2.7 R☉ (fast-spinning, oblate)", lum: "~47 L☉", dist: "25 light-years",
    fate: "~700 million years old, well into a main-sequence life of about 1 billion years. Will become a red giant, then a white dwarf." },
  { name: "Polaris", cls: "F7Ib · Cepheid supergiant", tempK: 6015, temp: "6,015 K", radiusSol: 46.3, radius: "~46 R☉", lum: "~1,260 L☉", dist: "~447 light-years",
    fate: "A pulsating yellow supergiant of ~5 solar masses, only tens of millions of years old. Too light to go supernova; expected to end as a white dwarf." },
  { name: "Proxima Centauri", cls: "M5.5Ve · red dwarf", tempK: 2900, temp: "~2,830–3,040 K", radiusSol: 0.162, radius: "0.16 R☉", lum: "0.0016 L☉", dist: "4.25 light-years (closest star to the Sun)",
    fate: "A ~4.85 billion-year-old flare star. Red dwarfs this small burn for roughly 4 trillion years, far longer than the universe has existed, before fading to a white dwarf." },
  { name: "Antares", cls: "M1.5Iab · red supergiant", tempK: 3660, temp: "3,660 K", radiusSol: 680, radius: "~680 R☉", lum: "~75,900 L☉", dist: "~550 light-years",
    fate: "About 15 million years old and 12–16 solar masses. Expected to explode as a supernova." },
  { name: "Arcturus", cls: "K1.5III · red giant", tempK: 4286, temp: "4,286 K", radiusSol: 25.4, radius: "25.4 R☉", lum: "~170 L☉", dist: "36.7 light-years",
    fate: "An old (~7 billion years) star of about 1.1 solar masses that has left the main sequence. Will shed its outer layers as a planetary nebula and end as a white dwarf." },
  { name: "Alpha Centauri A", cls: "G2V · yellow dwarf", tempK: 5750, temp: "~5,750 K", radiusSol: 1.22, radius: "1.22 R☉", lum: "1.51 L☉", dist: "4.34 light-years",
    fate: "A Sun-like star roughly 5–6 billion years old. Will become a red giant, then a white dwarf." }
];
