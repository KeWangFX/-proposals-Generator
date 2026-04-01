import { z } from "zod";

export const proposalStatusSchema = z.enum(["draft", "sent", "signed", "paid"]);

export const numberedStatementSchema = z.object({
  number: z.number().int().positive(),
  title: z.string().min(3).max(80),
  description: z.string().min(12).max(220),
});

export const scopeStepSchema = z.object({
  step: z.number().int().positive(),
  title: z.string().min(3).max(80),
  whatHappens: z.string().min(12).max(220),
  whyItMatters: z.string().min(12).max(220),
});

export const pricingItemSchema = z.object({
  label: z.string().min(2).max(80),
  amount: z.number().int().nonnegative(),
});

export const aiContentSchema = z.object({
  problemIntro: z.string().min(40).max(420),
  solutionIntro: z.string().min(40).max(420),
  pricingIntro: z.string().min(20).max(220),
  whyUsBridge: z.string().min(20).max(220),
  coverFooter: z.string().min(3).max(80),
  problems: z.array(numberedStatementSchema).length(4),
  solutions: z.array(numberedStatementSchema).length(4),
  scopeSteps: z.array(scopeStepSchema).length(6),
});

export const proposalSchema = z.object({
  id: z.string(),
  userId: z.string(),
  clientCompany: z.string().min(2).max(120),
  projectTitle: z.string().min(3).max(140),
  briefDescription: z.string().min(20).max(2000),
  signerName: z.string().nullable(),
  signerEmail: z.string().email().nullable(),
  signatureData: z.string().nullable(),
  signedAt: z.string().nullable(),
  paidAt: z.string().nullable(),
  stripeCheckoutSessionId: z.string().nullable(),
  status: proposalStatusSchema,
  pricing: z.array(pricingItemSchema).length(3),
  totalAmount: z.number().int().nonnegative(),
  aiContent: aiContentSchema,
  createdAt: z.string(),
  updatedAt: z.string(),
});

export const createProposalInputSchema = z.object({
  clientCompany: z.string().min(2, "Client company is required").max(120),
  projectTitle: z.string().min(3, "Project title is required").max(140),
  briefDescription: z
    .string()
    .min(20, "Add at least a short 1-2 paragraph brief")
    .max(2000),
  pricing: z
    .array(pricingItemSchema)
    .length(3, "Exactly three pricing rows are required"),
});

export const authInputSchema = z.object({
  email: z.email("Enter a valid email address"),
  password: z.string().min(8, "Password must be at least 8 characters"),
  fullName: z.string().min(2).max(100).optional(),
});

export const signatureInputSchema = z.object({
  signerName: z.string().min(2).max(100),
  signerEmail: z.email(),
  signatureData: z.string().min(50),
});

export type ProposalStatus = z.infer<typeof proposalStatusSchema>;
export type NumberedStatement = z.infer<typeof numberedStatementSchema>;
export type ScopeStep = z.infer<typeof scopeStepSchema>;
export type PricingItem = z.infer<typeof pricingItemSchema>;
export type AIContent = z.infer<typeof aiContentSchema>;
export type Proposal = z.infer<typeof proposalSchema>;
export type CreateProposalInput = z.infer<typeof createProposalInputSchema>;
export type AuthInput = z.infer<typeof authInputSchema>;
export type SignatureInput = z.infer<typeof signatureInputSchema>;
