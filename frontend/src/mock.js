export const logos = [
  { id: 1, name: "Incubator" },
  { id: 2, name: "University" },
  { id: 3, name: "Analyst" },
  { id: 4, name: "VC" },
  { id: 5, name: "Accelerator" },
  { id: 6, name: "Lab" },
];

export const pricingPlans = [
  {
    tier: "Free",
    price: "$0",
    highlight: false,
    features: [
      "Validator (basic)",
      "1 report export",
      "Community support",
    ],
  },
  {
    tier: "Pro",
    price: "$12/mo",
    highlight: true,
    features: [
      "Validator (advanced)",
      "Unlimited exports",
      "Policy checklists",
      "Email support",
    ],
  },
  {
    tier: "Team",
    price: "$99/mo",
    highlight: false,
    features: [
      "All Pro features",
      "Team seats (10)",
      "Evidence Pack",
      "API access",
      "Priority support",
    ],
  },
];

export const faqs = [
  {
    q: "Is this legal advice?",
    a: "No. We provide structured guidance and references to standards. For legal advice, consult a qualified professional.",
  },
  {
    q: "Which regions are supported?",
    a: "We align to EU AI Act, India DPDP, NIST AI RMF, ISO 42001, and add more continuously.",
  },
  {
    q: "Can we add custom rules?",
    a: "Yes. In paid plans, you can add organization-specific policies and controls.",
  },
  {
    q: "Do you have an API?",
    a: "Yes. Pro and Team plans include a Policy API and export endpoints.",
  },
];