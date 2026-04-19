export const INITIAL_KPIS = {
  pipelineDiscovered: "$1.4M",
  activeTransitions: 14,
  playbooksFired: 1204
};

export const INITIAL_ACCOUNTS = [
  {
    id: "a1",
    companyName: "Acme Corp",
    incumbentTech: "Salesforce",
    targetTech: "HubSpot",
    probabilityScore: 95,
    pipelineValue: "$120k",
    status: "High Intent",
    timelineEvents: [
      { date: "Oct 12", event: "Admin changed LinkedIn to Open to Work" },
      { date: "Oct 15", event: "Active job posting: 'HubSpot Migration Specialist'" },
      { date: "Oct 16", event: "Renewal window opens in 90 days" }
    ],
    rationale: "Detected simultaneous departure of legacy Salesforce Admin and a new active job posting for a HubSpot Migration Specialist. This strongly indicates an upcoming evaluation."
  },
  {
    id: "a2",
    companyName: "Stripe",
    incumbentTech: "NetSuite",
    targetTech: "Workday",
    probabilityScore: 82,
    pipelineValue: "$450k",
    status: "High Intent",
    timelineEvents: [
      { date: "Oct 10", event: "VP Finance departed" },
      { date: "Oct 14", event: "Hiring: 'Workday Implementation Lead'" }
    ],
    rationale: "Strategic shift in finance leadership combined with explicit hiring for Workday implies an active ERP evaluation."
  },
  {
    id: "a3",
    companyName: "Notion",
    incumbentTech: "Zendesk",
    targetTech: "Intercom",
    probabilityScore: 68,
    pipelineValue: "$85k",
    status: "Monitoring",
    timelineEvents: [
      { date: "Oct 05", event: "Support team size reduced by 10%" },
      { date: "Oct 18", event: "Reviewing AI automation tools" }
    ],
    rationale: "Support team reduction and exploration of AI tooling suggests they are looking to consolidate Support/Success platforms."
  },
  {
    id: "a4",
    companyName: "Brex",
    incumbentTech: "SAP",
    targetTech: "Oracle",
    probabilityScore: 45,
    pipelineValue: "$800k",
    status: "Low Intent",
    timelineEvents: [
      { date: "Sep 20", event: "Contract renewed" }
    ],
    rationale: "Contract recently renewed. Keep monitoring for technical debt indicators."
  },
  {
    id: "a5",
    companyName: "Vercel",
    incumbentTech: "Marketo",
    targetTech: "HubSpot",
    probabilityScore: 74,
    pipelineValue: "$150k",
    status: "Monitoring",
    timelineEvents: [
      { date: "Oct 11", event: "CMO announced departure" },
      { date: "Oct 17", event: "Marketing Operations evaluating new stack" }
    ],
    rationale: "CMO transition often triggers marketing stack audits. MoPs team is actively evaluating alternatives."
  }
];

export const INITIAL_ACTION_QUEUE = [
  {
    id: "q1",
    accountId: "a1",
    companyName: "Acme Corp",
    subject: "Accelerating your HubSpot transition",
    draft: "Hi [Name],\n\nI noticed your lead CRM admin recently moved on, and your team is actively hiring a HubSpot Migration Specialist.\n\nIf Acme Corp is evaluating a migration away from Salesforce right now, I'd love to show you how our platform accelerates that data transfer by 80% with zero downtime.\n\nAre you open to a brief chat next Tuesday?\n\nBest,\nYour Name",
    rationale: "Simultaneous Salesforce Admin departure and HubSpot hiring posting.",
    status: "pending"
  },
  {
    id: "q2",
    accountId: "a2",
    companyName: "Stripe",
    subject: "Workday Implementation Infrastructure",
    draft: "Hi [Name],\n\nSaw that your VP of Finance recently transitioned out and you're bringing on a Workday Implementation Lead.\n\nTeams going through NetSuite -> Workday migrations rely on us to ensure historical financial data is ported flawlessly.\n\nWorth a 10 min discussion?",
    rationale: "VP Finance departure and Workday implementation hiring.",
    status: "pending"
  }
];

export const RECENT_GLOBAL_SIGNALS = [
  { company: "OpenAI", event: "Hired 4 NetSuite Developers", time: "10m ago" },
  { company: "Figma", event: "Salesforce Admin turned 'Open to Work'", time: "45m ago" },
  { company: "Airbnb", event: "Job Post: Snowflake Architect", time: "2h ago" },
  { company: "Dropbox", event: "VP Sales departed", time: "5h ago" },
  { company: "Rippling", event: "Evaluating Zendesk Alternatives", time: "1d ago" }
];
