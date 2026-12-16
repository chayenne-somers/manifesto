// All framework content lives here, so the site can be updated in one place.
// Change SITE.name to rename the framework everywhere.

window.SITE = {
  name: "Sync",
  nameNote: "manifesto",
  tagline: "Stay in sync without syncing. A way of working for teams where AI agents build and humans own the result.",
  version: "Draft 0.1 · December 2026"
};

window.THEMES = {
  delivery: { label: "Delivery", color: "var(--t-delivery)" },
  intent:   { label: "Intent",   color: "var(--t-intent)" },
  control:  { label: "Control",  color: "var(--t-control)" },
  system:   { label: "System",   color: "var(--t-system)" },
  people:   { label: "People",   color: "var(--t-people)" }
};

window.PRINCIPLES = [
  { id: 1, theme: "delivery", short: "Delivered, not built",
    title: "Built means nothing. Delivered means everything.",
    meaning: "Built is not a state. A feature counts only when it works in production, everyone affected knows, the system is updated, and it can be measured. Until then it stays in the loop of testing, redoing and fixing.",
    implementation: "The six-step feature lifecycle and the four conditions of 'delivered'." },
  { id: 2, theme: "delivery", short: "Whole features",
    title: "Whole features, never slices or timers.",
    meaning: "The feature is the unit of work. It is delivered the moment it is ready. Finished features in production are the only measure of progress, never activity.",
    implementation: "A preview environment per feature branch; the test 'can one person approve it in one preview?'" },
  { id: 3, theme: "delivery", short: "Features earn their place",
    title: "Every feature earns its place.",
    meaning: "Measurement is built in, every feature gets a review, and what does not earn its place is removed. Building is cheap, so choosing what not to keep is the discipline.",
    implementation: "Success measure and review date in every description; a feature health report; keep, improve, widen or remove." },
  { id: 4, theme: "intent", short: "Intent written once",
    title: "Write intent once, for humans and AI.",
    meaning: "Descriptions, definitions, rules and decisions live in one shared place, in plain, structured language both can read.",
    implementation: "The feature description template and the definitions doc with examples that run as tests." },
  { id: 5, theme: "intent", short: "Nothing undescribed",
    title: "Nothing changes that was not described.",
    meaning: "Every change is checked against its description. Undescribed behaviour changes are either added and approved, or reverted.",
    implementation: "The undescribed-change check: described and done, described but missing, done but not described." },
  { id: 6, theme: "control", short: "Point of no return",
    title: "Agents build freely; humans check before the point of no return.",
    meaning: "Human checks sit right before what cannot be undone, not before the work starts. Every release is quick to undo.",
    implementation: "Review after merge by default; human review before merge for payments, security, data migrations and customer messages." },
  { id: 7, theme: "control", short: "Machines check",
    title: "Machines check everything, every time. Humans decide what is worth checking.",
    meaning: "Specialist agents check every change consistently; a human owns each agent's rules.",
    implementation: "Specialist agents for security, privacy, performance, accessibility, design, cost, analytics and definitions." },
  { id: 8, theme: "control", short: "One human owner",
    title: "Everything has exactly one owner, and that owner is human.",
    meaning: "Every feature, definition, agent and rule set has one named owner with the authority to change it. Agents own nothing.",
    implementation: "Product Engineers own features; Harness Lead, Design Lead and specialists own parts of the machine; every owner has a named backup." },
  { id: 9, theme: "system", short: "Improve the machine",
    title: "Improve the machine, not the output.",
    meaning: "Experts check alongside the work, never in front of it. They fix the system, and every lesson becomes a rule the same day. Nobody becomes a bottleneck.",
    implementation: "Leads turn findings into agent rules, library components and checks; a log of every rule added." },
  { id: 10, theme: "system", short: "Self-sustaining",
    title: "Build a self-sustaining system under human control.",
    meaning: "The system keeps working, fixing and improving at full AI speed. Humans steer direction, not every step.",
    implementation: "The autonomous lane with limits on volume and cost, and a daily digest." },
  { id: 11, theme: "system", short: "No backlog",
    title: "No backlog, only decisions.",
    meaning: "If fixing is cheaper than discussing, fix it now. Only choices wait for a human; nothing waits for 'later'.",
    implementation: "Bugs are fixed, not filed; ideas nobody picks up within a set time are dropped; agents prepare unprioritised features." },
  { id: 12, theme: "system", short: "Interchangeable",
    title: "Humans and AI can take over each other's work.",
    meaning: "Every tool works for both. If AI stops, people continue; if a person leaves, AI and the team continue. The system slows down instead of stopping.",
    implementation: "Open formats, tools with both an API and a human interface, no lock-in to one AI vendor, and the 'if AI stopped tomorrow' test." },
  { id: 13, theme: "people", short: "Side by side",
    title: "Business and Product Engineers work side by side.",
    meaning: "Product Engineers turn business intent directly into delivered features with AI. No handovers: others check the work, nobody takes it over.",
    implementation: "The Product Engineer role, working daily with the business." },
  { id: 14, theme: "control", short: "Control deliberately",
    title: "Control deliberately: every check earns its place.",
    meaning: "Every control is an experiment: state what it should catch, track what it catches, how serious that is and what it costs. Loosen step by step and tighten again when signals worsen. Judge by how often times how bad.",
    implementation: "Start with full review of big features, then sample, then spot audits, then automated only." }
];

// "from" only works safely because of "to".
window.DEPENDENCIES = [
  { from: 6, to: 5, why: "Agents can build freely because undescribed behaviour changes are caught." },
  { from: 6, to: 7, why: "Review can move after the merge because machines check every change first." },
  { from: 6, to: 8, why: "Someone is accountable for what reaches production." },
  { from: 6, to: 14, why: "How much is checked before the point of no return is decided by evidence." },
  { from: 11, to: 4, why: "A bug is behaviour that differs from its description, so agents can fix without asking." },
  { from: 11, to: 7, why: "Autonomous fixes still pass every check." },
  { from: 10, to: 11, why: "The system keeps running because work never waits in a backlog." },
  { from: 10, to: 9, why: "The system improves itself because every lesson becomes a rule." },
  { from: 10, to: 6, why: "Humans stay in control by guarding the point of no return." },
  { from: 1, to: 4, why: "Delivered means it matches its description." },
  { from: 1, to: 3, why: "Delivered includes being measurable." },
  { from: 2, to: 4, why: "A whole feature needs a complete description." },
  { from: 5, to: 4, why: "You can only check against what was written." },
  { from: 7, to: 9, why: "Checks get better because findings become rules." },
  { from: 9, to: 8, why: "Each part of the machine has an owner who improves it." },
  { from: 12, to: 4, why: "Written knowledge lets a person or an agent pick up the work." },
  { from: 12, to: 8, why: "Every owner has a named backup." },
  { from: 13, to: 4, why: "Business intent is captured once, in a form agents can use." },
  { from: 14, to: 7, why: "You can only loosen a control if you measure what it catches." },
  { from: 3, to: 13, why: "Business and Product Engineers decide whether a feature earns its place." }
];

window.CASES = [
  {
    id: "definition-clash", title: "Two features change the same definition",
    setup: "Anna is building team invoices; Ben is building project budgets. Both need to change what a 'project' is, in different ways.",
    steps: [
      "Both feature descriptions list 'project' under definitions they change.",
      "When Ben's agent plans, it reads the open branches and sees Anna's change to the same definition.",
      "It alerts both Product Engineers: this is a conflicting decision, not a merge problem.",
      "They agree one meaning, or pull the shared change out and merge it first. The definitions doc is updated as part of that change.",
      "Both features build on the agreed definition. Its examples run as tests, so neither can drift."
    ],
    principles: [4, 5, 8, 13],
    gaps: ["Who decides if Anna and Ben disagree? There is no tie-breaker yet.", "What if one of them did not declare the definition change?"]
  },
  {
    id: "night-bug", title: "A bug is found at 3am",
    setup: "Monitoring shows the export button fails for files larger than 10 MB.",
    steps: [
      "The export's description says files of any size can be exported, so this is behaviour that differs from its description: a bug.",
      "The autonomous lane picks it up. No ticket, no triage.",
      "An agent reproduces it, fixes it, and runs every check in the preview environment.",
      "The fix merges and goes to production; it is quick to undo if needed.",
      "The morning digest tells the Product Engineer what happened. If this kind of bug recurs, the Harness Lead adds a rule."
    ],
    principles: [11, 4, 7, 6, 10, 9],
    gaps: ["What if the description does not mention file size? Then it is a decision, not a fix, and it waits until morning. Is that acceptable?", "Who is woken up if the fix itself fails?"]
  },
  {
    id: "migration", title: "A data migration",
    setup: "A feature needs to split the 'name' field into first and last name for two million existing users.",
    steps: [
      "Changing existing production data cannot easily be undone: this is a point of no return.",
      "The feature is built and checked as usual in its preview, against a copy of anonymised data.",
      "Before the migration runs, a human with the right expertise reviews it. This is the exception to review after merge.",
      "The migration runs in a way that keeps the old data until the new data is confirmed correct.",
      "Definitions and help pages are updated as part of delivery."
    ],
    principles: [6, 14, 8, 1],
    gaps: ["Who exactly reviews migrations: the Harness Lead or a data specialist?", "How large can a migration be before it becomes a programme of several features?"]
  },
  {
    id: "unused-feature", title: "A feature nobody uses",
    setup: "Sixty days after delivery, the 'shared dashboards' feature is used by 2% of customers and causes many support questions.",
    steps: [
      "The review date in the description arrives; the feature health report flags it.",
      "The Product Engineer and business look at usage, the goal signal and the cost.",
      "They decide: improve, or remove. Removing is a human decision because users lose something.",
      "If removed, agents remove the code, update help pages and definitions, and inform the users who used it.",
      "The feature is closed."
    ],
    principles: [3, 13, 1, 8],
    gaps: ["What counts as 'earning its place'? There is no threshold yet.", "How do we treat the 2% who rely on it?"]
  },
  {
    id: "ai-outage", title: "The AI provider is down for a week",
    setup: "Your main AI provider has an outage, or triples its prices overnight.",
    steps: [
      "Rules, descriptions and definitions are in open formats, so they work with another AI provider.",
      "If switching takes time, people pick up the most urgent work by hand, using the same tools and written context.",
      "The autonomous lane pauses; only critical fixes happen, by people.",
      "Work slows down but does not stop."
    ],
    principles: [12, 4, 8],
    gaps: ["Has anyone actually tested switching providers? This needs a deliberate drill.", "Can Product Engineers still deliver without AI, or only Leads?"]
  },
  {
    id: "lead-leaves", title: "The Harness Lead is on leave for a month",
    setup: "The one person who owns the agent rules and code quality is away.",
    steps: [
      "Their named backup takes over ownership.",
      "The rules, the rule log and the reasons behind them are written down, so the backup and agents can continue.",
      "Review after merge continues on a sample; automated checks keep running.",
      "Big structural decisions wait, or go to the backup."
    ],
    principles: [12, 8, 4, 9],
    gaps: ["Does the backup have the skills to change rules, or only to keep things running?", "Are the reasons behind rules written down, or only the rules?"]
  },
  {
    id: "big-feature", title: "A really big feature",
    setup: "The business wants a completely new billing system.",
    steps: [
      "The test: can one person approve it in one preview? No.",
      "So it is a programme, not a feature. It is split into features that each work and are useful on their own, never halves.",
      "Shared foundations, such as a new definition of 'invoice', are agreed and merged first.",
      "Each feature then goes through the normal lifecycle."
    ],
    principles: [2, 4, 8, 13],
    gaps: ["The framework does not yet describe how to run a programme.", "Who owns a programme: one Product Engineer, or several?"]
  },
  {
    id: "silent-change", title: "An agent quietly changes a default",
    setup: "While building a new signup form, an agent also changes the default currency for new accounts from euro to dollar.",
    steps: [
      "The undescribed-change check compares the preview with production and spots the different default.",
      "The PR shows it under 'done but not described'.",
      "It cannot pass as is: the Product Engineer either adds it to the description and approves it, or it is reverted.",
      "The Harness Lead adds a rule so agents do not change defaults outside their scope."
    ],
    principles: [5, 7, 9, 4],
    gaps: ["Would the check catch it if no test or screen shows the currency?"]
  },
  {
    id: "security-merge", title: "A security problem reaches production",
    setup: "A merged feature turns out to expose other customers' data through an API.",
    steps: [
      "This should have been caught: data access is an area with human review before merge.",
      "The release is undone immediately.",
      "The security specialist owns the fix to their agent's rules, so this class of problem is caught next time.",
      "The control is tightened for this area until the evidence shows it can be loosened again."
    ],
    principles: [6, 7, 9, 14, 8],
    gaps: ["Exposure is a point of no return: data that was seen stays seen. Is undo enough?", "Who informs affected customers, and is that part of the framework?"]
  }
];

window.CHECKLIST = [
  "Who is the one human owner here?",
  "Is the intent written down: a description, and the definitions it uses and changes?",
  "Where is the point of no return, and what human check sits right before it?",
  "Which machine checks run, and would any of them catch a problem here?",
  "Is this a fix (the autonomous lane) or a decision (a human chooses)?",
  "What does 'delivered' mean here: who must be told, and what gets measured?",
  "If AI stopped tomorrow, could a person do this? If the owner were away, could someone else?",
  "Which control here is earning its place, and how would you know?",
  "What did the framework not answer?"
];

window.LANDSCAPE = [
  { name: "AWS AI-Driven Development Lifecycle (AI-DLC)", kind: "Complete method",
    human: "In front of every step: humans approve AI's plan before it builds, in team sessions.",
    overlap: "Intent as starting point; flow instead of sprints; fewer handoffs.",
    differs: "Approval up front instead of before the point of no return; tied to AWS tooling." },
  { name: "Spec-driven development (GitHub Spec Kit)", kind: "Practice and toolkit",
    human: "At each checkpoint between spec, plan, tasks and code.",
    overlap: "The spec as source of truth; close to 'write intent once' and 'nothing undescribed'.",
    differs: "Covers idea to code only: no roles, ownership, delivery or what happens after." },
  { name: "Harness engineering (OpenAI)", kind: "Engineering discipline",
    human: "Around the system, designing the rules and checks agents work within.",
    overlap: "Very close to the Harness Lead and 'every lesson becomes a rule'.",
    differs: "Engineering only: no product ownership, delivery to the business or team model." },
  { name: "AI-native manifesto for large-scale agile", kind: "Academic manifesto",
    human: "'Human in control' instead of 'human in the loop'.",
    overlap: "Human in control; specs agents can read; specialist agents.",
    differs: "Aimed at scaling Agile across many teams; no implementation." },
  { name: "The Agentic Manifesto / Intent-Driven Development", kind: "Blog manifestos",
    human: "Humans own intent; agents own execution.",
    overlap: "Flow, intent, specs as the contract.",
    differs: "Opinion pieces without an implementation or proof." },
  { name: "AI-native SDLC (Anthropic Applied AI)", kind: "Lifecycle model",
    human: "Reviewing and judging, once agents write and revise code faster than humans can review it.",
    overlap: "The bottleneck has moved from writing code to reviewing it.",
    differs: "Describes the development lifecycle; not a full team model with ownership and delivery to the business." },
  { name: "Human–AI Integration Framework (HAIF)", kind: "Academic framework",
    human: "Delegation decisions with tiered autonomy and measurable criteria for moving between tiers.",
    overlap: "Close to 'control deliberately': autonomy grows when evidence allows. Tool-agnostic.",
    differs: "Generic for hybrid teams, not specific to product development; not yet validated in practice." },
  { name: "Agile evolving (Thoughtworks, Scrum.org, SAFe)", kind: "The Agile camp",
    human: "Humans judge and validate; Agile adapts.",
    overlap: "The bottleneck moved to deciding and validating.",
    differs: "Keeps Agile's frame; warns that fast teams can lose alignment." }
];
