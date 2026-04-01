import "server-only";

import Stripe from "stripe";

import { env, features } from "@/lib/env";
import type { Proposal } from "@/lib/types";
import { formatCurrency } from "@/lib/utils";

let stripeClient: Stripe | null = null;

export function getStripeClient() {
  if (!features.stripe) {
    return null;
  }

  if (!stripeClient) {
    stripeClient = new Stripe(env.stripeSecretKey!);
  }

  return stripeClient;
}

export async function createCheckoutForProposal(proposal: Proposal) {
  const successUrl = `${env.appUrl}/p/${proposal.id}/success`;

  if (!features.stripe) {
    return {
      url: `${successUrl}?demo=1`,
      sessionId: `demo_session_${proposal.id}`,
      mode: "demo" as const,
    };
  }

  const stripe = getStripeClient();

  if (!stripe) {
    return {
      url: `${successUrl}?demo=1`,
      sessionId: `demo_session_${proposal.id}`,
      mode: "demo" as const,
    };
  }

  const session = await stripe.checkout.sessions.create({
    mode: "payment",
    success_url: `${successUrl}?session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: `${env.appUrl}/p/${proposal.id}`,
    customer_email: proposal.signerEmail ?? undefined,
    metadata: {
      proposalId: proposal.id,
    },
    line_items: [
      {
        quantity: 1,
        price_data: {
          currency: "usd",
          unit_amount: proposal.totalAmount,
          product_data: {
            name: `${proposal.projectTitle} for ${proposal.clientCompany}`,
            description: `Total proposal investment ${formatCurrency(
              proposal.totalAmount,
            )}`,
          },
        },
      },
    ],
  });

  return {
    url: session.url ?? successUrl,
    sessionId: session.id,
    mode: "stripe" as const,
  };
}
