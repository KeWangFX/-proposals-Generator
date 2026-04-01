import type { AIContent, PricingItem, Proposal } from "@/lib/types";

export const appName = "LeftClick Proposal Platform";
export const appTagline =
  "Generate premium proposals, publish client-ready pages, and collect signatures and payment.";

export const trustCards = [
  {
    title: "Operator-led systems consulting",
    body: "We design practical revenue and delivery systems that can be implemented by lean teams without adding operational chaos.",
  },
  {
    title: "Built across private and public companies",
    body: "The same framework works across founder-led teams, portfolio-backed businesses, and enterprise go-to-market functions.",
  },
  {
    title: "Execution-first engagement model",
    body: "Every engagement is structured around clear milestones, decision visibility, and assets your team can keep using after launch.",
  },
  {
    title: "Production-grade delivery",
    body: "The work product is meant to ship, not just look strategic. We optimize for operational clarity, trust, and fast iteration.",
  },
];

export const whyThatMattersPoints = [
  "Clear ownership across every phase of the project.",
  "Less hand-off friction and faster internal decision-making.",
  "A proposal that is persuasive to stakeholders and easy to approve.",
];

export const teamMembers = [
  {
    name: "Nick Saraev",
    role: "Founder / Systems Strategist",
    bio: "Nick leads strategy, client architecture, and operational design across revenue, automation, and delivery systems.",
  },
  {
    name: "Noah Edis",
    role: "Founder / Execution Lead",
    bio: "Noah turns strategy into implementation plans, workflows, and shipping systems that teams can adopt quickly.",
  },
];

export const contractClauses = [
  "This proposal is entered into between LeftClick and {clientCompany}.",
  "Work begins after signature and first payment, and is delivered according to the milestones outlined in this proposal.",
  "Either party may request a scope review if priorities, deliverables, or commercial assumptions materially change.",
  "All work product created specifically for this engagement transfers to the client upon full payment unless otherwise stated in writing.",
];

export function buildFallbackAIContent(
  clientCompany: string,
  projectTitle: string,
  briefDescription: string,
): AIContent {
  const conciseBrief = briefDescription.trim().replace(/\s+/g, " ");

  return {
    problemIntro: `${clientCompany} already has strong leverage points, but the current workflow leaves too much value locked behind manual coordination, fragmented execution, and unclear ownership. Based on the brief for ${projectTitle}, the most important issues are consistency, speed, visibility, and conversion quality. ${conciseBrief.slice(0, 110)}.`,
    solutionIntro: `The right response is not more complexity. It is a cleaner operating system for the engagement: clearer process, lighter automation, and decision-ready assets that help ${clientCompany} move faster without sacrificing quality.`,
    pricingIntro:
      "The investment below is structured to keep scope clear, protect delivery quality, and make internal approval straightforward.",
    whyUsBridge: `${clientCompany} needs a partner who can turn strategy into a practical system quickly, while keeping the work polished enough to support both buyer confidence and internal alignment.`,
    coverFooter: "Prepared by LeftClick",
    problems: [
      {
        number: 1,
        title: "Inconsistent proposal quality",
        description:
          "Proposal output varies too much from opportunity to opportunity, which makes internal review slower and reduces buyer confidence.",
      },
      {
        number: 2,
        title: "Manual production overhead",
        description:
          "Too much proposal work depends on assembling repeated material by hand, which slows the team and creates avoidable mistakes.",
      },
      {
        number: 3,
        title: "Weak narrative structure",
        description:
          "Important value points are present, but they are not always organized into a persuasive client-facing story that supports approval.",
      },
      {
        number: 4,
        title: "Slow closeout process",
        description:
          "The final mile from proposal review to signature and payment is more fragmented than it should be, which adds friction at the point of decision.",
      },
    ],
    solutions: [
      {
        number: 1,
        title: "Structured proposal generation",
        description:
          "Generate proposals into a fixed high-quality template so every document starts from a reliable and premium baseline.",
      },
      {
        number: 2,
        title: "Personalized messaging at scale",
        description:
          "Use the client brief to tailor pain points, solutions, and implementation language without rebuilding the full proposal from scratch.",
      },
      {
        number: 3,
        title: "Single public client URL",
        description:
          "Publish each proposal as a polished web page that is simple to share, review, sign, and route for approval.",
      },
      {
        number: 4,
        title: "Integrated close workflow",
        description:
          "Combine the document, signature, and payment flow in one place to reduce friction and shorten time-to-close.",
      },
    ],
    scopeSteps: [
      {
        step: 1,
        title: "Discovery",
        whatHappens: `We translate the current brief into a proposal-ready structure and identify the commercial narrative that matters most for ${clientCompany}.`,
        whyItMatters:
          "The proposal becomes sharper when the core business context is distilled before any formatting or AI generation happens.",
      },
      {
        step: 2,
        title: "Content shaping",
        whatHappens:
          "We turn the brief into a structured set of problems, outcomes, and delivery steps that fit the chosen template.",
        whyItMatters:
          "This ensures the output remains persuasive, on-brand, and far easier to validate than freeform long-form text.",
      },
      {
        step: 3,
        title: "Design rendering",
        whatHappens:
          "The proposal is rendered into a client-facing page that follows the editorial rhythm of the provided reference document.",
        whyItMatters:
          "Presentation quality directly affects trust, readability, and stakeholder confidence during review.",
      },
      {
        step: 4,
        title: "Commercial framing",
        whatHappens:
          "Pricing rows, assumptions, and contract language are inserted with the right client-specific substitutions.",
        whyItMatters:
          "A clean commercial section reduces back-and-forth and makes approval easier for both operators and finance stakeholders.",
      },
      {
        step: 5,
        title: "Signature collection",
        whatHappens:
          "The client signs directly on the proposal page and their signer details are stored with the proposal record.",
        whyItMatters:
          "This removes the need to export or re-route a separate signature document at the point of commitment.",
      },
      {
        step: 6,
        title: "Payment handoff",
        whatHappens:
          "Once signed, the client is taken into a focused checkout flow to complete payment and confirm the engagement.",
        whyItMatters:
          "Reducing the gap between agreement and payment improves conversion and makes closeout much more predictable.",
      },
    ],
  };
}

export function buildDemoProposal(): Proposal {
  const pricing: PricingItem[] = [
    { label: "Strategy and systems architecture", amount: 450000 },
    { label: "Proposal production workflow", amount: 250000 },
    { label: "Launch support and optimization", amount: 150000 },
  ];

  const now = new Date().toISOString();

  return {
    id: "demo-leftclick-proposal",
    userId: "demo-user",
    clientCompany: "Client.Company",
    projectTitle: "Proposal Generation Platform",
    briefDescription:
      "Build a premium proposal platform that helps the team create structured, high-quality client proposals, publish them as beautiful web pages, and close engagements through signature and payment.",
    signerName: null,
    signerEmail: null,
    signatureData: null,
    signedAt: null,
    paidAt: null,
    stripeCheckoutSessionId: null,
    status: "draft",
    pricing,
    totalAmount: pricing.reduce((sum, item) => sum + item.amount, 0),
    aiContent: buildFallbackAIContent(
      "Client.Company",
      "Proposal Generation Platform",
      "Build a premium proposal platform with signature and payment.",
    ),
    createdAt: now,
    updatedAt: now,
  };
}
