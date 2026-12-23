// Single content source for the DrumR website (FR-044).
// Gates, agents, kits, FAQ entries and the sample run are defined once here.
// Every page, diagram and count reads from this file.

export const SITE_NAME = "DrumR";
// FR-023: the site's single base URL.
export const SITE_URL = "https://drumr.azurdigital.co";
export const SITE_BRAND_LINE = "Evidence, not conviction.";
export const SITE_TAGLINE =
  "Open source Claude Code kits, from idea to Problem-Solution Fit.";
export const SITE_TITLE = "DrumR: test your idea before you build it";
export const SITE_DESCRIPTION =
  "DrumR is a free, open source Claude Code kit that tests your idea before you build it: web research with sources, scores on fixed thresholds and a written decision, Advance, Iterate or Park.";

export const COMPANY = "Perceptron Labs";
export const COMPANY_URL = "https://perceptron-labs.com";
export const CONTACT_EMAIL = "hello@perceptron-labs.com";

// "Last updated" on the legal pages. Set it to the release date (FR-040).
export const LEGAL_LAST_UPDATED = "November 28, 2026";

export const GITHUB_OWNER = "loicricci";
export const repoUrl = (repo: string) =>
  `https://github.com/${GITHUB_OWNER}/${repo}`;
export const repoLabel = (repo: string) =>
  `github.com/${GITHUB_OWNER}/${repo}`;

export type GateId = "idea" | "psf" | "pmf";
export type GroupId = GateId | "governance";

export type Kit = {
  name: string;
  purpose: string;
  /** GitHub repository name. Null until the kit ships (D-020). */
  repo: string | null;
  /** Slash command that runs the kit. Null until the kit ships. */
  command: string | null;
  available: boolean;
};

export type Gate = {
  id: GateId;
  step: number;
  /** Short label used in diagrams and badges. */
  label: string;
  /** Full gate name (FR-036). */
  name: string;
  acronym: string;
  question: string;
  shortQuestion: string;
  intro: string;
  happens: string[];
  condition: string;
  kit: Kit;
};

export const gates: Gate[] = [
  {
    id: "idea",
    step: 1,
    label: "Idea",
    name: "Ideation",
    acronym: "Idea",
    question: "Is this idea worth pursuing?",
    shortQuestion: "Worth pursuing?",
    intro:
      "Before any code or experiment, you need to know an idea earns your time. Ideation turns a one-line prompt and open web research into a ranked shortlist.",
    happens: [
      "Answer a short founder interview about your edge and constraints",
      "Get 10 ideas, each researched on the open web with citations",
      "See every idea scored on desirability, viability and feasibility",
    ],
    condition:
      "An idea scores high enough on desirability, viability and feasibility to justify real validation.",
    kit: {
      name: "Ideation Kit",
      purpose:
        "Turn a one-line prompt into a ranked, evidence-backed shortlist of ideas.",
      repo: "DrumR_Ideation",
      command: "/ideate",
      available: true,
    },
  },
  {
    id: "psf",
    step: 2,
    label: "PSF",
    name: "Problem-Solution Fit",
    acronym: "PSF",
    question: "Is the problem real, and does our solution solve it?",
    shortQuestion: "Is the problem real?",
    intro:
      "A high score is still a bet. Here you test it against reality: a specific audience has the problem, and your solution earns a response.",
    happens: [
      "Profile the personas who feel the problem most",
      "Frame falsifiable hypotheses with clear success criteria",
      "Plan light experiments, interviews and a proof of concept",
    ],
    condition:
      "The evidence shows the problem is real and the solution earns a genuine response.",
    kit: {
      name: "PSF Kit",
      purpose:
        "Prove the problem is real and your solution resonates, before you build.",
      repo: "DrumR_PS_Fit",
      command: "/validate",
      available: true,
    },
  },
  {
    id: "pmf",
    step: 3,
    label: "PMF",
    name: "Product-Market Fit",
    acronym: "PMF",
    question: "Does the market want this enough to come back?",
    shortQuestion: "Does demand repeat?",
    intro:
      "Solving a problem once is not a business. Here you show that demand repeats: a real product, in a real market, with recurring use.",
    happens: [
      "Refine personas and scope a focused MVP",
      "Plan go-to-market experiments across channels",
      "Track KPIs against thresholds until demand repeats",
    ],
    condition: "The data confirms repeatable, growing demand.",
    kit: {
      name: "PMF Kit",
      purpose: "Validate your MVP definition and go to market. In progress.",
      repo: null,
      command: null,
      available: false,
    },
  },
];

export const governance = {
  id: "governance" as const,
  label: "Governance",
  name: "Governance",
  question: "Should we advance, or gather more evidence?",
  description:
    "Judges the evidence at every gate, gives a gate decision and packages each run into a report.",
};

export type AgentIcon =
  | "lightbulb"
  | "radar"
  | "flask"
  | "users"
  | "database"
  | "box"
  | "user-check"
  | "layers"
  | "rocket"
  | "activity"
  | "file-text"
  | "scale";

export type Agent = {
  name: string;
  group: GroupId;
  description: string;
  icon: AgentIcon;
};

// Descriptions follow each kit's README (FR-026, NFR-016).
// The PMF agents describe a kit that has not shipped yet (FR-027).
export const agents: Agent[] = [
  {
    name: "Ideator",
    group: "idea",
    icon: "lightbulb",
    description:
      "Reads your founder profile and generates 10 product ideas grounded in your edge and constraints.",
  },
  {
    name: "Market Intelligence",
    group: "idea",
    icon: "radar",
    description:
      "Researches each idea on the open web: market size, trends, competitors, demand signals and risks, with citations.",
  },
  {
    name: "Hypothesis Builder",
    group: "psf",
    icon: "flask",
    description:
      "Turns the riskiest assumptions into falsifiable hypotheses with success criteria.",
  },
  {
    name: "Persona Profiler",
    group: "psf",
    icon: "users",
    description:
      "Builds one to three deep personas: pains, triggers, channels and the language early users use.",
  },
  {
    name: "Early Data Manager",
    group: "psf",
    icon: "database",
    description:
      "Designs the cheapest experiments and the data plan for each hypothesis.",
  },
  {
    name: "POC Agent",
    group: "psf",
    icon: "box",
    description:
      "Scopes the smallest concept or smoke test of whether the solution resonates.",
  },
  {
    name: "Persona Refiner",
    group: "pmf",
    icon: "user-check",
    description:
      "Updates personas from experiment results as you learn who converts.",
  },
  {
    name: "MVP Architect",
    group: "pmf",
    icon: "layers",
    description:
      "Turns validated learnings into an MVP scope and build priorities.",
  },
  {
    name: "Go-to-Market Agent",
    group: "pmf",
    icon: "rocket",
    description: "Drafts the launch plan: channels, messages and budget split.",
  },
  {
    name: "KPI Analyst",
    group: "pmf",
    icon: "activity",
    description:
      "Sets the KPIs and thresholds that show whether demand repeats.",
  },
  {
    name: "Governance Agent",
    group: "governance",
    icon: "scale",
    description:
      "Scores the evidence at each gate and gives the gate decision, such as Advance, Iterate or Park.",
  },
  {
    name: "Reporter",
    group: "governance",
    icon: "file-text",
    description:
      "Packages a finished run into one print-ready HTML summary you can save as a PDF.",
  },
];

export const agentsIn = (group: GroupId) =>
  agents.filter((agent) => agent.group === group);
export const agentCount = (group: GroupId) => agentsIn(group).length;
export const totalAgents = agents.length;

export const agentGroups: {
  id: GroupId;
  label: string;
  kitLabel: string;
  comingSoon: boolean;
}[] = [
  ...gates.map((gate) => ({
    id: gate.id as GroupId,
    label: gate.label,
    kitLabel: gate.kit.name,
    comingSoon: !gate.kit.available,
  })),
  {
    id: governance.id,
    label: governance.label,
    kitLabel: "All kits",
    comingSoon: false,
  },
];

const ideationKit = gates[0].kit;

export const IDEATION_REPO_URL = repoUrl(ideationKit.repo ?? "");
export const IDEATION_COMMAND = ideationKit.command ?? "";

// Header links on every page (005 FR-019: the kit link replaces "Get the kits").
export const GLOSSARY_LINK = { href: "/glossary", label: "The three gates" };
export const KIT_LINK = { href: IDEATION_REPO_URL, label: "Ideation Kit on GitHub" };

// The landing page "/". Copy is short on purpose: each section makes one point
// and each fact appears once. Titles that the page styles in parts are arrays.
export const home = {
  hero: {
    title: ["Is it worth building?", "Test your idea before you build it."],
    sub: "A free Claude Code kit. It researches your idea on the web with sources, scores it on fixed thresholds and writes the decision: Advance, Iterate or Park.",
    cta: "Open the Ideation Kit on GitHub",
    note: "Free and open source. One run takes under 30 minutes.",
    steps: [
      {
        label: "Clone the kit",
        // Shown with a line-break opportunity between the two parts.
        parts: ["git clone https://github.com/", `${GITHUB_OWNER}/${ideationKit.repo}.git`],
        text: `git clone ${IDEATION_REPO_URL}.git`,
      },
      {
        label: "Run it in Claude Code",
        parts: [IDEATION_COMMAND],
        text: IDEATION_COMMAND,
      },
    ],
    copy: "Copy",
    copied: "Copied",
    cardLabel: "One idea from a real run",
    pause: "Pause",
    replay: "Replay",
  },
  problem: {
    title: ["Building got cheap.", "Time lost on the wrong idea did not."],
    pains: [
      "You pick on gut feeling.",
      "A chat with an AI agrees with you.",
      "No fixed scale tells you when to stop.",
    ],
    notFor: "Not for you if you want your idea confirmed, not tested.",
  },
  how: {
    title: "Structure first. Four steps, one decision.",
    lead: "Each step writes a file to your repo. The lines shown with each step are from a real run.",
    runLabel: "Run",
    steps: [
      {
        title: "Start from you",
        text: "A founder interview gives 10 ideas. Or bring your own.",
      },
      {
        title: "Research with sources",
        text: "Each idea is checked on the open web. Every claim has a source.",
      },
      {
        title: "Fixed scores",
        text: "Desirability, viability and feasibility, on the same scale every run.",
      },
      {
        title: "A written decision",
        text: "Advance, Iterate or Park, with four files in your repo.",
      },
    ],
    scope: "Next gate: the PSF Kit, with /validate. The PMF Kit is in progress.",
    glossary: "See the three gates",
  },
  proof: {
    title: "It can say no. It did.",
    lead: "A real run checked 10 AI product ideas in one go. None passed, so none cost weeks of building.",
    boardLabel: "The 10 ideas of the run on the fixed scale",
    ideas: "ideas",
    topLabel: "Top idea",
    top: "AgentAudit, 6.65: Iterate",
    quote: '"The evidence does not justify inflation."',
    quoteSource: "From its scorecard.md",
  },
  faq: {
    title: "Nothing hidden.",
    entries: [
      {
        question: "Why not just ask Claude about my idea?",
        answer:
          "You can. But a chat tends to agree with you. The kit turns it into a method: a founder interview, web research with citations, and scores on desirability, viability and feasibility against fixed thresholds. It ends in a decision that can say Park. Everything is written as files in your repo.",
      },
      {
        question: "What does it cost, and can my team use it?",
        answer:
          "Nothing. The Ideation Kit and the PSF Kit are free and open source under the MIT licence, so a team can clear them. You only pay for your own Claude Code usage.",
      },
      {
        question: "How long does a run take?",
        answer:
          "Under 30 minutes for one run. Compare that with the weeks you can lose building the wrong idea.",
      },
      {
        question: "Where does my idea go?",
        answer:
          "The kit runs on your machine, inside Claude Code, and writes its files to your repo. DrumR has no server and this site collects nothing. Your prompts are processed by Claude Code like any other session.",
      },
      {
        question: "Can I bring my own ideas?",
        answer:
          "Yes. The kit scores the ideas you bring, or generates 10 from a founder interview. Ideation to Problem-Solution Fit is ready. The PMF Kit is in progress, with no date yet.",
      },
    ],
  },
  finalCta: {
    title: "Know in under 30 minutes, not after weeks of building.",
    body: "Clone the kit, run /ideate, get your decision.",
    cta: "Open the Ideation Kit on GitHub",
  },
};

export type RunGate = "park" | "iterate" | "advance";

// One real Ideation Kit run on AI product ideas (run 2026-12-07-0701).
// Source: specs/004-landing/sample-run/. The run folder is not public, so the page
// shows its values and never links to it (D-138).
// Values and quoted lines are copied from the run's files, with the Markdown marks
// removed. Do not edit them by hand. Each quoted line keeps the source the file
// gives for that line, never another one.
export const sampleRun = {
  id: "2026-12-07-0701",
  /** The four files the run writes, in run order. */
  files: ["founder-profile.md", "ideas.md", "market-research.md", "scorecard.md"],
  /** The part of the 0 to 10 scale the page shows. */
  scale: { min: 4, max: 8.5, ticks: [4, 5, 6, 7, 7.5, 8] },
  /** The fixed gates, low to high. `from` is where each zone starts on the scale. */
  zones: [
    { id: "park", name: "Park", range: "< 6.0", from: 4 },
    { id: "iterate", name: "Iterate", range: "6.0–7.4", from: 6 },
    { id: "advance", name: "Advance", range: "≥ 7.5", from: 7.5 },
  ] as { id: RunGate; name: string; range: string; from: number }[],
  /** scorecard.md, ranked summary. */
  ideas: [
    { id: "IDEA-10", name: "AgentAudit", composite: 6.65, gate: "iterate" },
    { id: "IDEA-03", name: "MeterKit", composite: 6.4, gate: "iterate" },
    { id: "IDEA-04", name: "Boomerang", composite: 6.1, gate: "iterate" },
    { id: "IDEA-07", name: "LaunchDay", composite: 6.05, gate: "iterate" },
    { id: "IDEA-01", name: "LaunchPad", composite: 5.9, gate: "park" },
    { id: "IDEA-02", name: "RegressionGuard", composite: 5.75, gate: "park" },
    { id: "IDEA-08", name: "ReelBot", composite: 5.65, gate: "park" },
    { id: "IDEA-09", name: "FirstHundred", composite: 5.65, gate: "park" },
    { id: "IDEA-05", name: "ShipLog", composite: 5.55, gate: "park" },
    { id: "IDEA-06", name: "PageForge", composite: 4.9, gate: "park" },
  ] as { id: string; name: string; composite: number; gate: RunGate }[],
  /** scorecard.md, the card of the rank-1 idea. Its title in the file is "AgentAudit (productized agent-design critique)". */
  top: {
    id: "IDEA-10",
    name: "AgentAudit",
    kind: "productized agent-design critique",
    rank: "Rank 1 of 10",
    gate: "Gate: Iterate",
    composite: "6.65",
    compositeLabel: "Composite",
    sum: "0.40×7 + 0.35×6 + 0.25×7",
    scores: [
      { label: "Desirability", value: 7, weight: "× 0.40" },
      { label: "Viability", value: 6, weight: "× 0.35" },
      { label: "Feasibility", value: 7, weight: "× 0.25" },
    ],
  },
  /** What each of the four steps wrote in this run: one line per step, word for word. */
  lines: [
    {
      file: "founder-profile.md",
      rows: [{ key: "Target buyer:", value: "Agent / LLM builders" }],
    },
    {
      // market-research.md, IDEA-10, point 2 (demand signals) and the two sources the file lists for it.
      file: "market-research.md",
      quote:
        "People already pay for the security slice: Contra prompt-injection audit from $349 (2 weeks); Fiverr retainers from $700/mo; a fixed ~$1,000 async pre-launch agent/MCP audit.",
      sourcesLabel: "Sources:",
      sources: ["Contra prompt-injection audit", "Agent/MCP Audit Sprint ($1k)"],
    },
    {
      // scorecard.md, header.
      file: "scorecard.md",
      rows: [
        {
          key: "Composite =",
          value: "0.40 × Desirability + 0.35 × Viability + 0.25 × Feasibility.",
        },
        {
          key: "Gates:",
          value: "Advance ≥ 7.5, Iterate 6.0–7.4, Park < 6.0. Thresholds not lowered.",
        },
      ],
    },
    {
      // scorecard.md, the card of IDEA-10: the decision as the run wrote it.
      file: "scorecard.md",
      rows: [
        { key: "Gate decision:", value: "Iterate" },
        {
          key: "Biggest unknown:",
          value:
            "Will builders pay for an automated critique, or does the empty self-serve space mean they trust only a human for a pre-launch audit?",
        },
      ],
    },
  ] as {
    file: string;
    rows?: { key: string; value: string }[];
    quote?: string;
    sourcesLabel?: string;
    sources?: string[];
  }[],
};
