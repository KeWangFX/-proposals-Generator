import { getCurrentUser } from "@/lib/auth";
import { generateAIContent } from "@/lib/ai";
import { createProposal } from "@/lib/proposals";
import { createProposalInputSchema } from "@/lib/types";

export const runtime = "nodejs";

export async function POST(request: Request) {
  const user = await getCurrentUser();

  if (!user) {
    return Response.json({ message: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await request.json();
    const input = createProposalInputSchema.parse(body);
    const aiContent = await generateAIContent(input);
    const proposal = await createProposal(user.id, input, aiContent);

    return Response.json({
      proposalId: proposal.id,
    });
  } catch (error) {
    return Response.json(
      {
        message:
          error instanceof Error ? error.message : "Could not create proposal",
      },
      { status: 400 },
    );
  }
}
