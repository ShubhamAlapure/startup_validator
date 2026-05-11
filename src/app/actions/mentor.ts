"use server";

import { groq } from "@/lib/groq";
import { auth } from "@clerk/nextjs/server";

export async function chatWithMentorAction(message: string, history: { role: string; content: string }[]) {
  const { userId } = await auth();
  if (!userId) {
    return { error: "Unauthorized" };
  }

  try {
    const chatCompletion = await groq.chat.completions.create({
      messages: [
        { 
          role: "system", 
          content: "You are a world-class startup mentor with experience in scaling SaaS companies. You give practical, actionable, and encouraging advice. Keep responses concise but high-value." 
        },
        ...history.map(m => ({ role: m.role as any, content: m.content })),
        { role: "user", content: message }
      ],
      model: "llama-3.3-70b-versatile",
    });

    const response = chatCompletion.choices[0].message.content;
    return { data: response };
  } catch (error: any) {
    console.error("Mentor Chat Error:", error);
    return { error: error.message || "Failed to chat with mentor" };
  }
}
