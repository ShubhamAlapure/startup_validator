"use server";

import { groq } from "@/lib/groq";
import { auth } from "@clerk/nextjs/server";

export async function generatePitchAction(data: {
  startupName: string;
  problem: string;
  solution: string;
}) {
  const { userId } = await auth();
  if (!userId) {
    return { error: "Unauthorized" };
  }

  try {
    const chatCompletion = await groq.chat.completions.create({
      messages: [
        { 
          role: "system", 
          content: "You are a professional pitch deck consultant. Create a high-impact, persuasive investor pitch based on the provided details. Use clear headings, bullet points, and compelling language. Format the output in Markdown." 
        },
        { 
          role: "user", 
          content: `Startup Name: ${data.startupName}\nProblem: ${data.problem}\nSolution: ${data.solution}` 
        }
      ],
      model: "llama-3.3-70b-versatile",
    });

    const response = chatCompletion.choices[0].message.content;
    return { data: response };
  } catch (error: any) {
    console.error("Pitch Generation Error:", error);
    return { error: error.message || "Failed to generate pitch" };
  }
}
