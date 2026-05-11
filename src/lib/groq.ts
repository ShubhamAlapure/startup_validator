import Groq from "groq-sdk";

export const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

export const getAICompletion = async (prompt: string) => {
  try {
    const chatCompletion = await groq.chat.completions.create({
      messages: [{ role: "user", content: prompt }],
      model: "llama-3.3-70b-versatile",
      response_format: { type: "json_object" },
    });

    return JSON.parse(chatCompletion.choices[0].message.content || "{}");
  } catch (error) {
    console.error("Groq AI Error:", error);
    throw new Error("Failed to generate AI response");
  }
};
