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
  { id: 11, theme: "system", short: "Only decided work waits",
    title: "No wish lists. Only work that will be picked up.",
    meaning: "If fixing is cheaper than discussing, fix it now. The queue holds only work that has been decided and will be picked up, in priority order. Ideas that are not decided do not wait in a list. The goal is a queue so short it barely exists.",
    implementation: "A short queue of decided features in priority order; bugs are fixed, not filed; undecided ideas are dropped after a set time; agents prepare features nobody has prioritised yet." },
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
  { from: 10, to: 11, why: "The system keeps running because only decided work waits, and never for long." },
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

// Comparison with the Agile Manifesto (2001) and common Scrum practice.
// Agile's wording is paraphrased; the original is at agilemanifesto.org.
// status: "keep" | "change" | "scratch"; refs: Sync theses that replace or carry it.
window.AGILE_VALUES = [
  { agile: "People and how they interact matter more than processes and tools.", status: "change",
    short: "Agents only follow what is written down, and the tools decide whether humans and AI can work together at all.",
    sync: "Human decisions and explicit rules over informal habits. Tools must work for humans and AI alike.", refs: [4, 12] },
  { agile: "Software that works matters more than thorough documentation.", status: "change",
    short: "With agents, written intent drives the software. Knowledge that is not written down never reaches them.",
    sync: "Described intent over code alone: the description is the source, and the result is checked against it.", refs: [4, 5] },
  { agile: "Working with the customer matters more than negotiating contracts.", status: "keep",
    short: "Still true. What is missing is measuring whether the result actually helped.",
    sync: "Kept, and sharpened: outcomes for users over features shipped.", refs: [3, 13] },
  { agile: "Responding to change matters more than following a plan.", status: "keep",
    short: "Still true, and change is cheaper than ever. Agile responds to change in the product, not in the system that builds it.",
    sync: "Kept, and extended: improve the system, not only the output.", refs: [9] }
];

window.AGILE_PRINCIPLES = [
  { n: 1, agile: "The top priority is satisfying the customer with early and continuous delivery of valuable software.", status: "change",
    short: "'Early' turned into thin slices and minimum viable products that ship half-finished work.",
    sync: "Satisfy the customer with complete, finished features, delivered the moment they are ready, and kept only if they earn their place.", refs: [1, 2, 3] },
  { n: 2, agile: "Welcome changing requirements, even late in development.", status: "keep",
    short: "Still true. But not every change is equal.",
    sync: "Welcome change at any moment. Changing work is cheap; changing a definition is a decision.", refs: [4] },
  { n: 3, agile: "Deliver working software frequently, on a short and fixed rhythm.", status: "scratch",
    short: "A fixed rhythm makes finished work wait for the next boundary, and splits whole features into slices.",
    sync: "Deliver whole, working features, each the moment it is ready. Never in slices, never on a timer.", refs: [2] },
  { n: 4, agile: "Business people and developers work together every day.", status: "change",
    short: "It keeps two roles with a handover in between: one decides, the other builds.",
    sync: "Business and Product Engineers work side by side; Product Engineers turn business intent directly into features with AI.", refs: [13, 8] },
  { n: 5, agile: "Build projects around motivated people, and trust them to get the job done.", status: "change",
    short: "Trust does not apply to agents, and experts who review every item become bottlenecks.",
    sync: "Trust people with decisions, give agents rules and checks. Experts improve the machine, not each ticket. Every piece has one human owner.", refs: [8, 9, 7] },
  { n: 6, agile: "Face-to-face conversation is the most effective way to share information.", status: "scratch",
    short: "Agents cannot hear conversations. What is only said is lost to half the team.",
    sync: "Write intent once, for humans and AI alike: plain, structured and in one shared place.", refs: [4] },
  { n: 7, agile: "Working software is the main measure of progress.", status: "keep",
    short: "Still true, and more urgent: agents produce activity at scale, and activity looks like progress.",
    sync: "Finished, working features in production are the only measure of progress. A feature is delivered or it is not.", refs: [1, 2] },
  { n: 8, agile: "Keep a sustainable pace that everyone can maintain indefinitely.", status: "change",
    short: "Agents do not tire. The scarce resource is human attention, not human energy.",
    sync: "Build a self-sustaining system that runs at full AI speed, with humans steering direction, not every step.", refs: [10, 11] },
  { n: 9, agile: "Continuous attention to technical excellence and good design.", status: "keep",
    short: "Still true. In practice it depends on individual discipline and good days.",
    sync: "Kept, and made systematic: Leads own excellence through rules, and machines check every change, every time.", refs: [7, 9] },
  { n: 10, agile: "Simplicity, the art of maximising the work not done, is essential.", status: "keep",
    short: "More important than ever. When building is cheap, products fill up with features nobody needs.",
    sync: "Every feature earns its place: measured, reviewed, and removed when it does not.", refs: [3] },
  { n: 11, agile: "The best architectures and designs emerge from self-organising teams.", status: "change",
    short: "Agents cannot self-organise responsibly, and 'the team owns it' often means nobody does.",
    sync: "Agents build freely; humans check before the point of no return. Everything has exactly one human owner.", refs: [6, 8] },
  { n: 12, agile: "At regular intervals, the team reflects and adjusts how it works.", status: "change",
    short: "Lessons wait for the next retrospective, and many are forgotten by then.",
    sync: "Improve continuously: every lesson becomes a rule the same day, and every check is kept or loosened based on evidence.", refs: [9, 14] }
];

window.SCRUM = [
  { name: "Sprints", status: "scratch", why: "Finished work waits for the sprint to end.", sync: "Continuous delivery of whole features, each when it is ready." },
  { name: "User stories", status: "scratch", why: "Slices a feature into pieces that are not useful on their own.", sync: "A feature description: what, why, how success is measured, and which definitions it uses and changes." },
  { name: "Story points and velocity", status: "scratch", why: "Measures effort, which is no longer the bottleneck.", sync: "Finished features in production, and whether they reached their goal." },
  { name: "Sprint planning", status: "scratch", why: "Batches decisions into one meeting every few weeks.", sync: "Humans set priority as decisions arise; agents prepare plans and prototypes in advance." },
  { name: "Daily standup", status: "scratch", why: "Status can be reported automatically.", sync: "A daily digest written by agents. People meet only to decide." },
  { name: "Product backlog and grooming", status: "change", why: "Becomes a list of everything anyone might want someday. Grooming it costs more than doing the work, and long lists hide known problems.", sync: "A short queue of decided work that will be picked up, in priority order. Undecided ideas do not wait in it, and fixes skip it entirely." },
  { name: "Scrum Master", status: "scratch", why: "A light, self-running process needs no guardian.", sync: "Leads own parts of the machine and improve it." },
  { name: "Shared dev, test and acceptance stages", status: "scratch", why: "Never quite like production; acceptance becomes a queue.", sync: "A preview environment per feature, checked and approved there." },
  { name: "Sprint review and demo", status: "change", why: "Feedback waits for the end of the sprint.", sync: "Approval in each feature's own preview, the moment it is ready." },
  { name: "Retrospective", status: "change", why: "Improvement happens in batches.", sync: "Every lesson becomes a rule immediately; controls are reviewed on evidence." },
  { name: "Definition of Done", status: "change", why: "'Done' often means merged, not used.", sync: "Delivered: it works, everyone affected knows, the system is updated, and it is measurable." },
  { name: "Product Owner", status: "change", why: "Decides, but hands the building to others.", sync: "Product Engineer: decides and builds with AI, side by side with the business." },
  { name: "Development team", status: "change", why: "Assumes only humans do the work.", sync: "Product Engineers, Leads who own the machine, and agents who own nothing." }
];

window.NEW_IN_SYNC = [
  { title: "Nothing changes that was not described", text: "Agile assumed people know what they changed. Agents do more than asked, so every change is checked against its description.", ref: 5 },
  { title: "Check before the point of no return", text: "Agile has no idea of where human checks belong. Sync puts them just before what cannot be undone, and nowhere else by default.", ref: 6 },
  { title: "Humans and AI can take over each other's work", text: "Agile assumed a team of humans. Sync designs tools and knowledge so either can continue when the other stops.", ref: 12 },
  { title: "Control deliberately", text: "Every check is an experiment that has to prove its worth, and is loosened or tightened based on evidence.", ref: 14 },
  { title: "Exactly one human owner", text: "Agile shares ownership across the team. Sync gives everything one named person, with the authority to change it.", ref: 8 }
];

// Complete flows for one team, as loops that run in parallel.
// actor: "human" | "ai" | "both"; gate: work in this flow waits here for a person.
// side items: kind "async" (runs alongside, nothing waits) or "exception" (only when something goes wrong).
// change: how a step differs from the team's earlier way of working.
window.FRENEMY = {
  title: "Frenemy Zone",
  context: "Frenemy Zone is a browser card game built by a small team with AI agents. Everyone on the team is a Product Engineer; some also own a harness, the rules the agents work by. There are four: product, design, tech and security. Because the team is small, the tech harness owner also owns security; a larger team would give it its own owner.",
  loops: [
    { id: "ideation", name: "Ideation", who: "People lead, agents support", cadence: "at human pace", main: true, flows: ["input"],
      speedH: 12, speedA: 24, rings: ["product", "design", "security"] },
    { id: "dev", name: "Development", who: "Agents lead, people approve", cadence: "around the clock", main: true, flows: ["dev", "auto"],
      speedH: 28, speedA: 9, rings: ["tech", "design", "security"] },
    { id: "product", name: "Product harness management", who: "Product harness owner", cadence: "after each release", flows: ["product"], speed: 19, targets: ["ideation"] },
    { id: "design", name: "Design harness management", who: "Design harness owner", cadence: "after each merge", flows: ["design"], speed: 23, targets: ["ideation", "dev"] },
    { id: "security", name: "Security harness management", who: "Tech harness owner, combined", cadence: "on every change, reviewed weekly", flows: ["security"], speed: 31, targets: ["ideation", "dev"] },
    { id: "tech", name: "Tech harness management", who: "Tech harness owner", cadence: "sampled, after merges", flows: ["tech"], speed: 27, targets: ["dev"] }
  ],
  flows: {
    input: {
      title: "Ideation", sub: "From an idea to a decided description, and the review after release",
      steps: [
        { id: "request", actor: "human", who: "Any Product Engineer", title: "Brings a request",
          does: "has an idea, a feature or a bug and runs /intake", result: "an intake conversation starts",
          side: [{ kind: "async", actor: "ai", who: "QA reviewer and feature reviews", title: "Suggestions arrive",
            does: "QA notes ideas while testing, and feature reviews propose improvements", result: "suggestions waiting for a decision, never in the queue yet" }] },
        { id: "intake", actor: "ai", who: "Intake agent", title: "Writes the feature description",
          does: "reads the product harness, the design harness and the definitions doc, then asks up to five questions",
          result: "a description with goal, done-when, success measure, definitions used and changed, release note and size",
          change: "Now includes a success measure and the definitions it uses and changes.",
          side: [{ kind: "async", actor: "ai", who: "Prototype agent", title: "Builds a quick prototype",
            does: "makes a rough playable version in a preview when the idea needs testing first", result: "something to react to before deciding",
            change: "New: ideation can use agents too." }] },
        { id: "approve", actor: "human", gate: true, who: "The same Product Engineer", title: "Answers and approves",
          does: "answers the questions, sets the priority and approves the description", result: "decided work",
          side: [{ kind: "async", actor: "human", who: "Any Product Engineer", title: "Decides on suggestions",
            does: "accepts or drops waiting suggestions at /triage", result: "accepted ones go through intake; undecided ones are dropped after a set time" }] },
        { id: "queue", actor: "ai", who: "The queue", title: "Hands it to development",
          does: "holds the ready issue in priority order, next to the few other decided items", result: "a decided description that development will pick up; never a wish list",
          change: "Changed: the queue holds only decided work, and the description is all development needs." },
        { id: "usage", actor: "ai", who: "Analytics agent, 30 days after release", title: "Prepares the numbers",
          does: "collects how often players use the feature and whether its success measure was reached", result: "a short usage report",
          change: "New: every feature is measured." },
        { id: "review", actor: "human", gate: true, who: "The Product Engineer who asked", title: "Reviews the feature",
          does: "reads the usage report and plays the feature", result: "keep, improve, widen or remove; improvements start again as a request",
          change: "New: every feature is reviewed and closed." }
      ]
    },
    dev: {
      title: "Development", sub: "From a decided description to a live feature",
      steps: [
        { id: "start", actor: "ai", who: "Build starter", title: "Picks up the top of the queue",
          does: "claims the highest-priority ready issue when a Product Engineer runs /build, or by itself every hour", result: "one build session for this issue" },
        { id: "build", actor: "ai", who: "Builder", title: "Builds the feature",
          does: "plans, designs missing screens in Paper (marked unverified), writes code and tests, and splits larger features over subagents",
          result: "a pull request with its own preview of the game", change: "New: every pull request gets its own preview." },
        { id: "checks", actor: "ai", who: "Checks and reviewers, at the same time", title: "Checks every change",
          does: "runs the automated checks, the definition examples as tests, the undescribed-change check against the description, and the tech, design and QA reviewers",
          result: "a pass, or findings that go back to the builder, at most three rounds",
          change: "Changed: product rules arrive through the description, so development checks against the description.",
          side: [{ kind: "exception", actor: "human", who: "Owner of that harness", title: "Steps in when still blocked",
            does: "decides when a reviewer still blocks after three rounds", result: "a decision, and usually a new rule so it does not happen again" }] },
        { id: "preview", actor: "human", gate: true, who: "The Product Engineer who asked", title: "Approves in the preview",
          does: "plays the feature in its preview and checks it does what the description says; a functional check, not a code review",
          result: "approved, or back to the builder with what is missing", change: "New: the requester approves the working feature before it goes live." },
        { id: "release", actor: "ai", who: "Builder and release agent", title: "Merges and releases",
          does: "updates with main, merges, and releases this one feature right away", result: "the feature is live for players, and quick to undo",
          change: "Changed: each feature is released when it is done, no longer in batches.",
          side: [{ kind: "async", actor: "human", who: "Design and tech harness owners", title: "Follow up afterwards",
            does: "each look at the new work in their own loop", result: "corrections and new rules, without holding anything up" }] },
        { id: "inform", actor: "ai", who: "Release agent", title: "Informs and updates",
          does: "publishes the release note with a short video, and updates the docs and the definitions doc", result: "players know what changed; the feature goes back to ideation for its review" }
      ]
    },
    auto: {
      title: "Development, around the clock", sub: "What the development agents do without anyone pressing a button",
      steps: [
        { id: "hourly", actor: "ai", who: "Build starter, every hour", title: "Keeps the queue moving",
          does: "starts the next ready issue when there is room", result: "nothing decided waits long" },
        { id: "detect", actor: "ai", who: "QA and checks", title: "Finds broken behaviour",
          does: "notices where the game no longer does what its description says", result: "a bug, with the description it breaks" },
        { id: "fix", actor: "ai", who: "Builder", title: "Fixes it without a ticket",
          does: "fixes the bug, runs every check and merges it like any other change", result: "the described behaviour is restored, quick to undo",
          side: [{ kind: "exception", actor: "human", who: "A Product Engineer", title: "Decides if it is not a bug",
            does: "steps in when fixing would mean deciding what the correct behaviour is", result: "a decision instead of a guess" }] },
        { id: "digest", actor: "ai", who: "/status", title: "Writes the daily digest",
          does: "summarises what was built, merged, released and fixed, and what waits on a person", result: "everyone sees the state without a meeting",
          side: [{ kind: "async", actor: "human", who: "Every Product Engineer", title: "Reads it",
            does: "scans the digest in the morning", result: "steps in only where something waits on them" }] }
      ]
    },
    product: {
      title: "Product harness management", sub: "What is worth building, and what things mean",
      steps: [
        { id: "live", actor: "ai", who: "Release agent", title: "Releases a feature",
          does: "puts a finished feature live for players", result: "something new to play" },
        { id: "play", actor: "human", who: "Product harness owner", title: "Plays it",
          does: "plays the new feature in the live game, and reads the reviews from ideation", result: "a feel for whether it fits the game" },
        { id: "spec", actor: "human", gate: true, who: "Product harness owner", title: "Updates the spec and definitions",
          does: "clarifies the game spec, the product harness and the definitions doc where a feature showed a gap; agents may propose, only the owner merges",
          result: "clear rules for the next idea", change: "New: the definitions doc, with examples that run as tests." },
        { id: "use", actor: "ai", who: "Intake agent", title: "Uses the new rules",
          does: "reads the updated spec and definitions on every intake", result: "better descriptions, so development needs no product rules of its own" }
      ]
    },
    design: {
      title: "Design harness management", sub: "Shared by ideation and development",
      steps: [
        { id: "drawn", actor: "ai", who: "Prototype agent and builder", title: "Draw what is missing",
          does: "sketch flows during ideation and add new screens to the Unverified page in Paper while building", result: "designs that move fast, clearly marked as not yet checked" },
        { id: "look", actor: "human", who: "Design harness owner", title: "Reviews unverified designs",
          does: "looks at what was drawn and released since the last review", result: "a list of what is fine and what is off" },
        { id: "fix", actor: "both", who: "Design harness owner, with an agent", title: "Fixes it directly",
          does: "adjusts the designs in Paper; an agent carries the change into the code", result: "the corrected design, live, without sending work back" },
        { id: "rule", actor: "human", gate: true, who: "Design harness owner", title: "Turns it into a rule",
          does: "adds a recurring correction to the design harness or the component library; agents may propose, only the owner merges", result: "a rule both circles follow from now on" },
        { id: "use", actor: "ai", who: "Intake and prototype agents, builder and design reviewer", title: "Use the new rule",
          does: "read the updated harness in ideation and in development", result: "the same correction is not needed twice" }
      ]
    },
    security: {
      title: "Security harness management", sub: "Combined with tech in this small team; its own owner in a larger one",
      steps: [
        { id: "ask", actor: "ai", who: "Intake agent", title: "Asks about player data",
          does: "follows the security harness when a feature touches accounts, chat or payments, and adds what data it uses to the description", result: "security questions settled before anything is built",
          change: "New: security starts in ideation, not at release." },
        { id: "scan", actor: "ai", who: "Security reviewer", title: "Checks every change",
          does: "looks for secrets, unsafe input, missing permission checks and risky dependencies in each pull request, next to the other reviewers", result: "a pass, or findings that go back to the builder",
          side: [{ kind: "async", actor: "ai", who: "Dependency agent, weekly", title: "Watches the packages",
            does: "checks the game's dependencies for known vulnerabilities", result: "update pull requests that go through the normal flow" }] },
        { id: "review", actor: "human", who: "Security owner (the tech harness owner here)", title: "Reviews the findings",
          does: "reads the week's findings and looks at every change to login, accounts or payments", result: "confidence, or a fix put in the queue as decided work" },
        { id: "rule", actor: "human", gate: true, who: "Security owner", title: "Adds a rule or a hook",
          does: "writes a rule for the reviewer, or a hook that blocks a dangerous action outright when there are no exceptions; agents may propose, only the owner merges", result: "the same risk is caught automatically from now on" },
        { id: "shadow", actor: "ai", who: "New security checks", title: "Run in shadow mode first",
          does: "assess live changes without blocking anything, while the owner compares their verdicts with their own", result: "a check is only switched on once it proves it is right",
          change: "New: a check earns its place before it can block work." }
      ]
    },
    tech: {
      title: "Tech harness management", sub: "Keeping the code healthy, by sampling instead of gating",
      steps: [
        { id: "merged", actor: "ai", who: "Builder", title: "Merges to main",
          does: "lands each finished feature after all checks pass", result: "new code on main, already live" },
        { id: "sample", actor: "human", who: "Tech harness owner", title: "Spot-checks",
          does: "reviews big or risky changes, and a sample of the rest", result: "findings, or confidence that the checks are doing their job" },
        { id: "act", actor: "both", who: "Tech harness owner, with agents", title: "Acts on findings",
          does: "puts refactors in the queue as decided work, or lets development's agents clean up", result: "the codebase improves without stopping feature work" },
        { id: "rule", actor: "human", gate: true, who: "Tech harness owner", title: "Adds a rule or a check",
          does: "writes a lint rule, a structural test or an agent instruction with an error message that teaches the fix", result: "a check that runs on every pull request" },
        { id: "control", actor: "human", who: "Tech harness owner, monthly", title: "Reviews the controls",
          does: "looks at what each check caught, how serious it was and what it cost", result: "loosen, keep or tighten each control, based on evidence",
          change: "New: every control has to earn its place." }
      ]
    }
  },
  rules: [
    ["Never without a person", "The game spec, every harness, the agents themselves, GitHub settings, and anything that removes data. Agents propose; the owner merges."],
    ["The description is the bridge", "Ideation turns product rules into a description; development builds and checks against that description, not against the product harness."],
    ["The queue", "Only decided, ready issues, in priority order. Suggestions are not in it until a Product Engineer accepts them."]
  ]
};

// The general manifesto: applies to any work between humans and agents, not only software.
// (PRINCIPLES above still feeds the map, the cases and the Agile comparison until they move over.)
window.MANIFESTO = [
  { theme: "delivery", title: "Delivered, not produced.",
    meaning: "Work is done when it is used, not when it is made. A report nobody reads and a feature nobody uses are not finished." },
  { theme: "delivery", title: "Every piece of work has a goal.",
    meaning: "Set the goal before you start, measure before and after, then keep, improve or remove the result." },
  { theme: "delivery", title: "Whole pieces of work, not slices or timeboxes.",
    meaning: "Work moves in complete, meaningful units. The work sets the pace, not the calendar." },
  { theme: "intent", title: "One written truth, with its reasons.",
    meaning: "Humans, agents and tools follow the same written rules and definitions, and every rule says why it exists, not only what to do." },
  { theme: "people", title: "Every quality topic has a human owner.",
    meaning: "Each topic, from design to security, has one person who owns its quality. Agents own nothing, and every owner has a backup." },
  { theme: "control", title: "Control deliberately.",
    meaning: "Checks run alongside the work wherever nothing can break, and sit in the flow only where something is irreversible, risky or insecure. Specialists check async, and work that cannot break does not wait for a person." },
  { theme: "system", title: "Improve the machine, not the output.",
    meaning: "When something goes wrong, fix the rule that allowed it, not only the result, so it does not happen again." },
  { theme: "people", title: "Interchangeable by design.",
    meaning: "No flow is tied to one person or one agent. Humans and agents use the same tools, so either can take over." },
  { theme: "people", title: "Minimise handovers.",
    meaning: "The person who asks for the work also approves the result. Every handover is a place where intent gets lost." },
  { theme: "intent", title: "Information travels with the work.",
    meaning: "Sharing information is a step in the flow, so everyone can see what is happening and who works with whom, without asking." },
  { theme: "system", title: "Build once, share by default.",
    meaning: "Dashboards, skills, templates and agents are shared assets: findable by everyone, reused instead of rebuilt, and each with an owner. What only one person can reach is not part of the machine." }
];
