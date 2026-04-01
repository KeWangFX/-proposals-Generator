import "server-only";

import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";

import { buildDemoProposal } from "@/lib/constants";
import { features } from "@/lib/env";
import { createSupabaseAdminClient } from "@/lib/supabase/server";
import type {
  AIContent,
  CreateProposalInput,
  Proposal,
  ProposalStatus,
  SignatureInput,
} from "@/lib/types";
import { proposalSchema } from "@/lib/types";

const storePath = path.join(process.cwd(), "data", "proposals.json");

type ProposalRow = {
  id: string;
  user_id: string;
  client_company: string;
  project_title: string;
  brief_description: string;
  signer_name: string | null;
  signer_email: string | null;
  signature_data: string | null;
  signed_at: string | null;
  paid_at: string | null;
  stripe_checkout_session_id: string | null;
  status: ProposalStatus;
  pricing: Proposal["pricing"];
  total_amount: number;
  ai_content: AIContent;
  created_at: string;
  updated_at: string;
};

function rowToProposal(row: ProposalRow): Proposal {
  return proposalSchema.parse({
    id: row.id,
    userId: row.user_id,
    clientCompany: row.client_company,
    projectTitle: row.project_title,
    briefDescription: row.brief_description,
    signerName: row.signer_name,
    signerEmail: row.signer_email,
    signatureData: row.signature_data,
    signedAt: row.signed_at,
    paidAt: row.paid_at,
    stripeCheckoutSessionId: row.stripe_checkout_session_id,
    status: row.status,
    pricing: row.pricing,
    totalAmount: row.total_amount,
    aiContent: row.ai_content,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  });
}

function proposalToRow(proposal: Proposal): ProposalRow {
  return {
    id: proposal.id,
    user_id: proposal.userId,
    client_company: proposal.clientCompany,
    project_title: proposal.projectTitle,
    brief_description: proposal.briefDescription,
    signer_name: proposal.signerName,
    signer_email: proposal.signerEmail,
    signature_data: proposal.signatureData,
    signed_at: proposal.signedAt,
    paid_at: proposal.paidAt,
    stripe_checkout_session_id: proposal.stripeCheckoutSessionId,
    status: proposal.status,
    pricing: proposal.pricing,
    total_amount: proposal.totalAmount,
    ai_content: proposal.aiContent,
    created_at: proposal.createdAt,
    updated_at: proposal.updatedAt,
  };
}

async function ensureFileStore() {
  await mkdir(path.dirname(storePath), { recursive: true });

  try {
    await readFile(storePath, "utf8");
  } catch {
    await writeFile(storePath, JSON.stringify([buildDemoProposal()], null, 2), "utf8");
  }
}

async function readLocalProposals() {
  await ensureFileStore();
  const raw = await readFile(storePath, "utf8");
  return proposalSchema.array().parse(JSON.parse(raw));
}

async function writeLocalProposals(proposals: Proposal[]) {
  await ensureFileStore();
  await writeFile(storePath, JSON.stringify(proposals, null, 2), "utf8");
}

async function listLocalProposals(userId: string) {
  const proposals = await readLocalProposals();
  return proposals.filter((proposal) => proposal.userId === userId);
}

async function getLocalProposal(id: string) {
  const proposals = await readLocalProposals();
  return proposals.find((proposal) => proposal.id === id) ?? null;
}

async function upsertLocalProposal(proposal: Proposal) {
  const proposals = await readLocalProposals();
  const next = proposals.filter((entry) => entry.id !== proposal.id);
  next.unshift(proposal);
  await writeLocalProposals(next);
  return proposal;
}

async function listSupabaseProposals(userId: string) {
  const admin = createSupabaseAdminClient();

  if (!admin) {
    return null;
  }

  const { data, error } = await admin
    .from("proposals")
    .select("*")
    .eq("user_id", userId)
    .order("created_at", { ascending: false });

  if (error || !data) {
    return null;
  }

  return data.map((row) => rowToProposal(row as ProposalRow));
}

async function getSupabaseProposal(id: string) {
  const admin = createSupabaseAdminClient();

  if (!admin) {
    return null;
  }

  const { data, error } = await admin
    .from("proposals")
    .select("*")
    .eq("id", id)
    .maybeSingle();

  if (error || !data) {
    return null;
  }

  return rowToProposal(data as ProposalRow);
}

async function upsertSupabaseProposal(proposal: Proposal) {
  const admin = createSupabaseAdminClient();

  if (!admin) {
    return null;
  }

  const { data, error } = await admin
    .from("proposals")
    .upsert(proposalToRow(proposal))
    .select("*")
    .maybeSingle();

  if (error || !data) {
    return null;
  }

  return rowToProposal(data as ProposalRow);
}

export async function listProposalsByUser(userId: string) {
  if (features.supabase) {
    const supabaseProposals = await listSupabaseProposals(userId);

    if (supabaseProposals) {
      return supabaseProposals;
    }
  }

  return listLocalProposals(userId);
}

export async function getProposalById(id: string) {
  if (features.supabase) {
    const supabaseProposal = await getSupabaseProposal(id);

    if (supabaseProposal) {
      return supabaseProposal;
    }
  }

  return getLocalProposal(id);
}

export async function createProposal(
  userId: string,
  input: CreateProposalInput,
  aiContent: AIContent,
) {
  const now = new Date().toISOString();
  const totalAmount = input.pricing.reduce((sum, item) => sum + item.amount, 0);

  const proposal = proposalSchema.parse({
    id: crypto.randomUUID(),
    userId,
    clientCompany: input.clientCompany,
    projectTitle: input.projectTitle,
    briefDescription: input.briefDescription,
    signerName: null,
    signerEmail: null,
    signatureData: null,
    signedAt: null,
    paidAt: null,
    stripeCheckoutSessionId: null,
    status: "sent",
    pricing: input.pricing,
    totalAmount,
    aiContent,
    createdAt: now,
    updatedAt: now,
  });

  const persisted = features.supabase ? await upsertSupabaseProposal(proposal) : null;
  return persisted ?? upsertLocalProposal(proposal);
}

export async function saveSignature(id: string, signature: SignatureInput) {
  const proposal = await getProposalById(id);

  if (!proposal) {
    return null;
  }

  const updated = proposalSchema.parse({
    ...proposal,
    signerName: signature.signerName,
    signerEmail: signature.signerEmail,
    signatureData: signature.signatureData,
    signedAt: new Date().toISOString(),
    status: proposal.status === "paid" ? "paid" : "signed",
    updatedAt: new Date().toISOString(),
  });

  const persisted = features.supabase ? await upsertSupabaseProposal(updated) : null;
  return persisted ?? upsertLocalProposal(updated);
}

export async function markProposalPaid(id: string, sessionId?: string | null) {
  const proposal = await getProposalById(id);

  if (!proposal) {
    return null;
  }

  const updated = proposalSchema.parse({
    ...proposal,
    stripeCheckoutSessionId: sessionId ?? proposal.stripeCheckoutSessionId,
    paidAt: new Date().toISOString(),
    status: "paid",
    updatedAt: new Date().toISOString(),
  });

  const persisted = features.supabase ? await upsertSupabaseProposal(updated) : null;
  return persisted ?? upsertLocalProposal(updated);
}

export async function setCheckoutSession(id: string, sessionId: string) {
  const proposal = await getProposalById(id);

  if (!proposal) {
    return null;
  }

  const updated = proposalSchema.parse({
    ...proposal,
    stripeCheckoutSessionId: sessionId,
    updatedAt: new Date().toISOString(),
  });

  const persisted = features.supabase ? await upsertSupabaseProposal(updated) : null;
  return persisted ?? upsertLocalProposal(updated);
}

export async function getPublicProposal(id: string) {
  const proposal = await getProposalById(id);

  if (!proposal) {
    return null;
  }

  if (
    proposal.id !== "demo-leftclick-proposal" &&
    !["sent", "signed", "paid"].includes(proposal.status)
  ) {
    return null;
  }

  return proposal;
}
