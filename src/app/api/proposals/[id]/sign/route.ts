import { getProposalById, saveSignature } from "@/lib/proposals";
import { signatureInputSchema } from "@/lib/types";

export const runtime = "nodejs";

export async function POST(
  request: Request,
  ctx: { params: Promise<{ id: string }> },
) {
  const { id } = await ctx.params;

  const proposal = await getProposalById(id);

  if (!proposal) {
    return Response.json({ message: "Proposal not found" }, { status: 404 });
  }

  try {
    const body = await request.json();
    const input = signatureInputSchema.parse(body);
    const updated = await saveSignature(id, input);

    if (!updated) {
      return Response.json(
        { message: "Could not save signature" },
        { status: 500 },
      );
    }

    return Response.json({ ok: true });
  } catch (error) {
    return Response.json(
      {
        message:
          error instanceof Error ? error.message : "Could not save signature",
      },
      { status: 400 },
    );
  }
}
