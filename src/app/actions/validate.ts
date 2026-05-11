"use server";

import { getAICompletion } from "@/lib/groq";
import prisma from "@/lib/prisma";
import { auth } from "@clerk/nextjs/server";

export async function validateStartupAction(formData: {
  name: string;
  description: string;
  industry: string;
  targetAudience: string;
}) {
  const { userId } = await auth();
  if (!userId) {
    return { error: "Unauthorized" };
  }

  try {
    const prompt = `
      You are an expert startup consultant. Analyze the following startup idea and provide a detailed validation report in JSON format.
      
      Startup Name: ${formData.name}
      Industry: ${formData.industry}
      Target Audience: ${formData.targetAudience}
      Description: ${formData.description}
      
      Return a JSON object with the following fields:
      - competitionAnalysis: (string) A detailed breakdown of existing competitors and market landscape.
      - revenueModel: (string) Suggested monetization strategies and revenue streams.
      - targetAudienceInsights: (string) Deep dive into user personas and why they need this.
      - marketRisk: (string) Potential challenges, risks, and bottlenecks.
      - similarStartups: (string) Names of real-world startups that are similar.
      - goToMarketStrategy: (string) Step-by-step launch strategy.
      - aiScore: (number 0-100) An overall validation score.
      - growthPotential: (string) A short summary of growth prospects (e.g., "High", "Moderate", "Hyper-scale").
      - monetizationDifficulty: (string) e.g., "Low", "Medium", "High".
      - investorInterest: (string) e.g., "Very High", "Selective".
      
      Only return valid JSON.
    `;

    const analysis = await getAICompletion(prompt);

    // Save to database
    // First ensure user exists in our DB (or handle it via Clerk webhook)
    // For now, we'll upsert the user to ensure relation works
    await prisma.user.upsert({
      where: { id: userId },
      update: {},
      create: { 
        id: userId,
        email: "placeholder@email.com", // In real apps, get this from Clerk user object
      }
    });

    const project = await prisma.startupProject.create({
      data: {
        userId,
        startupName: formData.name,
        ideaDescription: formData.description,
        industry: formData.industry,
        targetAudience: formData.targetAudience,
      },
    });

    await prisma.validationReport.create({
      data: {
        projectId: project.id,
        competitionAnalysis: analysis.competitionAnalysis,
        revenueModel: analysis.revenueModel,
        targetAudienceInsights: analysis.targetAudienceInsights,
        marketRisk: analysis.marketRisk,
        similarStartups: analysis.similarStartups,
        goToMarketStrategy: analysis.goToMarketStrategy,
        aiScore: analysis.aiScore,
      },
    });

    return { data: analysis };
  } catch (error: any) {
    console.error("Validation Action Error:", error);
    return { error: error.message || "Failed to validate startup" };
  }
}
