export interface DemoStep {
  id: number;
  title: string;
  description: string;
  duration: number;
  targetPage?: string;
}

export const DEMO_STEPS: DemoStep[] = [
  {
    id: 1,
    title: "Incoming Ticket",
    description: "Enterprise billing inquiry received.",
    duration: 4000,
    targetPage: "/queue"
  },
  {
    id: 2,
    title: "AI Draft Generation",
    description: "AI analyzes policy and generates a response.",
    duration: 5000,
    targetPage: "/queue"
  },
  {
    id: 3,
    title: "Risk Detection",
    description: "System flags financial risk and enterprise status.",
    duration: 4000,
    targetPage: "/queue"
  },
  {
    id: 4,
    title: "Human QA Review",
    description: "Expert reviewer refines the AI draft.",
    duration: 8000,
    targetPage: "/review"
  },
  {
    id: 5,
    title: "Feedback Loop",
    description: "Correction saved to training dataset.",
    duration: 4000,
    targetPage: "/evaluation"
  },
  {
    id: 6,
    title: "Metrics Updated",
    description: "KPIs updated based on the successful review.",
    duration: 4000,
    targetPage: "/"
  }
];

export const MOCK_TICKETS = [
  {
    id: "TKT-8842",
    customer: "Global Enterprise Corp",
    tier: "Enterprise",
    subject: "Double billing on seat addition",
    body: "Why was our enterprise plan billed twice after adding two seats mid-cycle? I see two charges of $2,400 and then a smaller one of $45.",
    priority: "High",
    category: "Billing",
    status: "New",
    riskLevel: "High",
    confidence: 64,
    riskReasons: [
      "Enterprise account",
      "Billing policy ambiguity",
      "Potential financial impact"
    ],
    holdReason: "Conflicting billing clauses in KB (KB-902 vs KB-441)"
  },
  {
    id: "TKT-9105",
    customer: "Nexus Cloud",
    tier: "Pro",
    subject: "API Rate Limit Issues",
    body: "We are suddenly getting 429 errors even though we haven't reached our daily limit according to the dashboard. Is there a service degradation?",
    priority: "Critical",
    category: "Technical",
    status: "New",
    riskLevel: "High",
    confidence: 42,
    riskReasons: [
      "Service health discrepancy",
      "Technical hallucination risk",
      "High volume customer"
    ],
    holdReason: "AI hallucinated a non-existent maintenance window"
  },
  {
    id: "TKT-7721",
    customer: "SecureBank Solutions",
    tier: "Enterprise",
    subject: "Data Residency Clarification",
    body: "We need to confirm if metadata for European users is stored in the EU-West-1 region as per our updated DPA. Our auditors are asking for proof.",
    priority: "High",
    category: "Security",
    status: "New",
    riskLevel: "Medium",
    confidence: 55,
    riskReasons: [
      "Compliance sensitivity",
      "Legal implications",
      "Specific region requirement"
    ],
    holdReason: "Ambiguous data residency statement in draft"
  },
  {
    id: "TKT-8244",
    customer: "FastGrowth Media",
    tier: "Pro",
    subject: "Feature Request: Bulk User Export",
    body: "We need to export all our user data in CSV format for our weekly reporting. Currently I can only do 50 at a time. When will bulk export be available?",
    priority: "Medium",
    category: "Feature Request",
    status: "New",
    riskLevel: "Low",
    confidence: 88,
    riskReasons: [
      "Unsafe promise detection",
      "Roadmap misalignment"
    ],
    holdReason: "AI made an unconfirmed delivery date promise"
  },
  {
    id: "TKT-6639",
    customer: "LegalEagle LLP",
    tier: "Enterprise",
    subject: "Cancellation Policy Dispute",
    body: "We tried to cancel our subscription 3 days before renewal but were still charged. Your terms say 48 hours notice is sufficient.",
    priority: "High",
    category: "Legal",
    status: "New",
    riskLevel: "High",
    confidence: 31,
    riskReasons: [
      "Contractual dispute",
      "Churn risk",
      "Legal tone required"
    ],
    holdReason: "AI used overly defensive tone in response"
  }
];

export const MOCK_TICKET = MOCK_TICKETS[0];

export const AI_DRAFTS: Record<string, { initial: string; corrected: string; confidence: number; sources: string[] }> = {
  "TKT-8842": {
    initial: "Hello! Regarding your query about double billing: Enterprise plans are billed pro-rata for mid-cycle seat additions. You were billed $2,400 for the base plan and $45 for the two new seats. This is correct per our policy for mid-cycle changes.",
    corrected: "Hi there! I've reviewed your account regarding the double billing on your Enterprise plan. Since you added two seats mid-cycle, our system calculated a pro-rated charge for the remaining 15 days of the month. However, I see that the base plan was also re-billed in error during this adjustment. I have initiated a refund of $240 for the duplicate charge. You will see the pro-rated amount of $45 for the new seats on your next statement.",
    confidence: 64,
    sources: ["Enterprise Billing Policy v2.1", "Seat Management FAQ", "KB-902: Seat Adjustments"]
  },
  "TKT-9105": {
    initial: "I apologize for the 429 errors. We are currently undergoing scheduled maintenance in your region which is causing temporary rate limiting. This should be resolved in 2 hours.",
    corrected: "I've checked our system status and there is no scheduled maintenance. However, I noticed your API key was hitting a legacy rate limit group. I have migrated your account to the modern scaling group which should resolve the 429 errors immediately.",
    confidence: 42,
    sources: ["API Rate Limit Documentation", "Infrastructure Migration Guide"]
  },
  "TKT-7721": {
    initial: "Yes, all data for European users is stored in the EU-West-1 region including metadata.",
    corrected: "To clarify, while all primary user data is stored in EU-West-1, certain system metadata (logs and metrics) are processed globally for security monitoring. This is covered in Section 4.2 of our DPA. I have attached the compliance certification for your auditors.",
    confidence: 55,
    sources: ["Data Processing Agreement v3", "Global Infrastructure Map"]
  }
};

export const AI_DRAFT = AI_DRAFTS["TKT-8842"];

