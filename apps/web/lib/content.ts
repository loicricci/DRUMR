// Single content source for the DrumR website (FR-044).
// Gates, agents, kits, FAQ entries and the sample run are defined once here.
// Every page, diagram and count reads from this file.

export const SITE_NAME = "DrumR";
export const SITE_URL = "https://drumr.ai";
export const SITE_TAGLINE =
  "Open source Claude Code kits, from idea to product-market fit.";
export const SITE_DESCRIPTION =
  "DrumR is three free, open source Claude Code kits that take founders, product teams and innovation leads from Ideation to Problem-Solution Fit to Product-Market Fit, one gate at a time.";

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

// The two steps shown in the hero (FR-014, D-025).
export const startSteps: { label: string; text: string }[] = [
  {
    label: "Clone the Ideation Kit",
    text: `git clone ${repoUrl(ideationKit.repo ?? "")}.git`,
  },
  { label: "Run it in Claude Code", text: ideationKit.command ?? "" },
];

export const methodParagraph =
  "DrumR does not invent a framework. It runs three that already work. Design Thinking starts from the people with the problem. Lean turns each belief into a cheap experiment. Agile keeps the loop short, so you iterate, pivot or advance on evidence.";

export const homeSections = [
  { id: "how-it-works", label: "How it works" },
  { id: "what-you-get", label: "What you get" },
  { id: "agents", label: "Agents" },
  { id: "kits", label: "Get started" },
  { id: "faq", label: "FAQ" },
] as const;

export type FaqEntry = {
  question: string;
  answer: string;
  link?: { href: string; label: string };
};

export const faq: FaqEntry[] = [
  {
    question: "What do I need to run the kits?",
    answer:
      "Claude Code and a terminal. Each kit is a GitHub repo that you clone and open in Claude Code.",
  },
  {
    question: "What does it cost?",
    answer:
      "The kits are free and open source. Each kit's licence is in its repo. You only pay for your own Claude Code usage.",
  },
  {
    question: "Where does my data go?",
    answer:
      "The kits run on your machine, inside Claude Code, and write their output to a folder in the repo you cloned. DrumR has no server and this site collects nothing. Your prompts are processed by Claude Code like any other session.",
  },
  {
    question: "What do PSF and PMF mean?",
    answer:
      "PSF is Problem-Solution Fit: the problem is real and your solution earns a response. PMF is Product-Market Fit: the market wants the product enough to come back.",
    link: { href: "/glossary", label: "Learn the three gates" },
  },
  {
    question: "When does the PMF Kit ship?",
    answer:
      "There is no date yet. The PMF Kit is in progress. This page will link to it when it ships.",
  },
];

// One real Ideation Kit run (FR-021 to FR-024, D-017).
// Source: output/2026-11-09-1957/ in github.com/loicricci/DrumR_Ideation.
// Values are copied from that run's scorecard.md. Do not edit them by hand.
export const sampleRun = {
  id: "2026-11-09-1957",
  command: "/ideate",
  folder: "output/2026-11-09-1957/",
  steps: [
    {
      agent: "Founder interview",
      does: "5 rounds on background, edge and constraints",
      output: "founder-profile.md",
    },
    {
      agent: "Ideator",
      does: "10 ideas generated",
      output: "ideas.md",
    },
    {
      agent: "Market Intelligence",
      does: "each idea researched on the open web",
      output: "market-research.md",
    },
    {
      agent: "Governance",
      does: "10 ideas scored and ranked",
      output: "scorecard.md",
    },
  ],
  result: "0 Advance · 5 Iterate · 5 Park",
  thresholds: "Advance at 7.5 or more. Iterate from 6.0 to 7.4. Park below 6.0.",
  top: {
    id: "IDEA-04",
    title: "Coach Mode (audience-coached improv)",
    rank: "Rank 1 of 10",
    gate: "Iterate",
    composite: 6.9,
    summary:
      "Best-evidenced demand mechanic in the set, gated by whether abuse moderation can be automated and whether concurrent-stream economics survive $5 per season.",
    scores: [
      { label: "Desirability", value: 8, scale: 10 },
      { label: "Viability", value: 7, scale: 10 },
      { label: "Feasibility", value: 5, scale: 10 },
    ],
  },
  headline:
    "No idea cleared the Advance bar in this run. That is the honest read of the evidence.",
};
