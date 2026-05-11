"use server";

import { getAICompletion } from "@/lib/groq";
import { auth } from "@clerk/nextjs/server";

export async function generateLandingCopyAction(data: {
  startupName: string;
  usp: string;
}) {
  const { userId } = await auth();
  if (!userId) {
    return { error: "Unauthorized" };
  }

  try {
    const prompt = `
      You are a world-class conversion copywriter. Create landing page copy for a new startup in JSON format.
      
      Startup Name: ${data.startupName}
      Unique Selling Proposition: ${data.usp}
      
      Return a JSON object with the following fields:
      - startupName: (string)
      - heroHeadline: (string) A punchy, value-driven headline.
      - heroSubheadline: (string) A supportive subheadline that explains how it works.
      - ctaText: (string) A high-converting call to action.
      - features: (array of objects) Each object should have 'title' and 'description'. Provide 4 features.
      - pricingTitle: (string) e.g., "Simple, Transparent Pricing".
      - pricingDesc: (string) e.g., "Start for free, upgrade as you grow."
      - pricingCTA: (string) e.g., "Get Started Now".
      
      Only return valid JSON.
    `;

    const copy = await getAICompletion(prompt);
    return { data: copy };
  } catch (error: any) {
    console.error("Landing Copy Error:", error);
    return { error: error.message || "Failed to generate copy" };
  }
}
