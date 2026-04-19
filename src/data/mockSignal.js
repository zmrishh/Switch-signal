export const MOCK_SIGNAL = {
  company: "Acme Corp",
  event: "Hiring HubSpot Admin ($120k)",
  previous_stack: "Salesforce",
  signals: [
    "Job posting for HubSpot Admin",
    "Salesforce Admin marked Open to Work",
  ],
  score: 87,
  label: "Imminent Switch",
  reasoning:
    "Hiring a HubSpot Admin while previously using Salesforce strongly indicates an active migration. Combined with employee churn signals, this suggests a near-term switch.",
  timeline: [
    { day: "Day 1", event: "Hiring HubSpot Admin", icon: "📋" },
    { day: "Day 7", event: "Salesforce Admin Open to Work", icon: "🚪" },
    { day: "Day 14", event: "Migration Likely", icon: "⚡" },
  ],
  email: {
    subject: "Noticed your team is preparing for a HubSpot migration",
    body: `Hi [Name],

We noticed you're hiring HubSpot talent — teams typically do this right before switching from Salesforce.

We help companies migrate 3x faster with zero data loss. Our clients avoid the usual 6-week integration nightmare and go live in under 2 weeks.

Would you be open to a 15-minute call this week?`,
  },
};

// App state machine
export const STATES = {
  LISTENING: "LISTENING",
  SIGNAL_DETECTED: "SIGNAL_DETECTED",
  ANALYSIS: "ANALYSIS",
};
