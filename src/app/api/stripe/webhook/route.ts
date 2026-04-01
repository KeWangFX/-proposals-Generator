import { env, features } from "@/lib/env";
import { markProposalPaid } from "@/lib/proposals";
import { getStripeClient } from "@/lib/stripe";

export const runtime = "nodejs";

export async function POST(request: Request) {
  if (!features.stripe || !env.stripeWebhookSecret) {
    return Response.json({ message: "Stripe webhook is not configured." });
  }

  const stripe = getStripeClient();

  if (!stripe) {
    return Response.json(
      { message: "Stripe client unavailable." },
      { status: 500 },
    );
  }

  const signature = request.headers.get("stripe-signature");

  if (!signature) {
    return Response.json(
      { message: "Missing stripe signature." },
      { status: 400 },
    );
  }

  const rawBody = await request.text();

  try {
    const event = await stripe.webhooks.constructEventAsync(
      rawBody,
      signature,
      env.stripeWebhookSecret,
    );

    if (event.type === "checkout.session.completed") {
      const session = event.data.object;
      const proposalId = session.metadata?.proposalId;

      if (proposalId) {
        await markProposalPaid(proposalId, session.id);
      }
    }

    return Response.json({ received: true });
  } catch (error) {
    return Response.json(
      {
        message:
          error instanceof Error ? error.message : "Invalid webhook event.",
      },
      { status: 400 },
    );
  }
}
