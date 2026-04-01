import { createCheckoutForProposal } from "@/lib/stripe";
import { getProposalById, setCheckoutSession } from "@/lib/proposals";

export const runtime = "nodejs";

export async function POST(
  _request: Request,
  ctx: { params: Promise<{ id: string }> },
) {
  const { id } = await ctx.params;
  const proposal = await getProposalById(id);

  if (!proposal) {
    return Response.json({ message: "Proposal not found" }, { status: 404 });
  }

  if (!proposal.signatureData || !proposal.signerEmail || !proposal.signerName) {
    return Response.json(
      { message: "Signature is required before payment." },
      { status: 400 },
    );
  }

  try {
    const checkout = await createCheckoutForProposal(proposal);
    await setCheckoutSession(id, checkout.sessionId);

    return Response.json({
      url: checkout.url,
    });
  } catch (error) {
    return Response.json(
      {
        message:
          error instanceof Error ? error.message : "Could not start checkout",
      },
      { status: 400 },
    );
  }
}
