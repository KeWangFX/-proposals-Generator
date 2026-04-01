import "server-only";

import Anthropic from "@anthropic-ai/sdk";

import { buildFallbackAIContent } from "@/lib/constants";
import { env, features } from "@/lib/env";
import type { AIContent, CreateProposalInput } from "@/lib/types";
import { aiContentSchema } from "@/lib/types";

function extractJsonCandidate(value: string) {
  const trimmed = value.trim();
  const fencedMatch = trimmed.match(/```json\s*([\s\S]*?)```/i);

  if (fencedMatch) {
    return fencedMatch[1]!.trim();
  }

  const firstBrace = trimmed.indexOf("{");
  const lastBrace = trimmed.lastIndexOf("}");

  if (firstBrace >= 0 && lastBrace > firstBrace) {
    return trimmed.slice(firstBrace, lastBrace + 1);
  }

  return trimmed;
}

export async function generateAIContent(
  input: CreateProposalInput,
): Promise<AIContent> {
  if (!features.anthropic) {
    return buildFallbackAIContent(
      input.clientCompany,
      input.projectTitle,
      input.briefDescription,
    );
  }

  try {
    const client = new Anthropic({
      apiKey: env.anthropicApiKey,
    });

    const response = await client.messages.create({
      model: "claude-3-5-sonnet-latest",
      max_tokens: 2200,
      temperature: 0.5,
      system:
        "You generate premium client proposal content as strict JSON. Keep the tone confident, concise, operator-led, and premium. Do not include markdown or commentary.",
      messages: [
        {
          role: "user",
          content: `
Generate proposal content for the following client brief.

Client company: ${input.clientCompany}
Project title: ${input.projectTitle}
Brief description: ${input.briefDescription}

Return JSON with exactly this shape:
{
  "problemIntro": "string",
  "solutionIntro": "string",
  "pricingIntro": "string",
  "whyUsBridge": "string",
  "coverFooter": "string",
  "problems": [
    { "number": 1, "title": "string", "description": "string" },
    { "number": 2, "title": "string", "description": "string" },
    { "number": 3, "title": "string", "description": "string" },
    { "number": 4, "title": "string", "description": "string" }
  ],
  "solutions": [
    { "number": 1, "title": "string", "description": "string" },
    { "number": 2, "title": "string", "description": "string" },
    { "number": 3, "title": "string", "description": "string" },
    { "number": 4, "title": "string", "description": "string" }
  ],
  "scopeSteps": [
    { "step": 1, "title": "string", "whatHappens": "string", "whyItMatters": "string" },
    { "step": 2, "title": "string", "whatHappens": "string", "whyItMatters": "string" },
    { "step": 3, "title": "string", "whatHappens": "string", "whyItMatters": "string" },
    { "step": 4, "title": "string", "whatHappens": "string", "whyItMatters": "string" },
    { "step": 5, "title": "string", "whatHappens": "string", "whyItMatters": "string" },
    { "step": 6, "title": "string", "whatHappens": "string", "whyItMatters": "string" }
  ]
}
          `,
        },
      ],
    });

    const text = response.content
      .map((block) => ("text" in block ? block.text : ""))
      .join("\n");

    const parsed = JSON.parse(extractJsonCandidate(text));
    return aiContentSchema.parse(parsed);
  } catch {
    return buildFallbackAIContent(
      input.clientCompany,
      input.projectTitle,
      input.briefDescription,
    );
  }
}
