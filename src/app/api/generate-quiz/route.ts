import { NextResponse } from "next/server";
import OpenAI from "openai";

const client = new OpenAI({
  apiKey: process.env.OPENROUTER_API_KEY!,
  baseURL: "https://openrouter.ai/api/v1",
});

interface Quiz {
  questions: {
    question: string;
    options: string[];
    answer: string;
  }[];
}

export async function POST(req: Request) {
  try {
    const { topic }: { topic: string } = await req.json();

    const completion = await client.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        {
          role: "system",
          content:
            "You are a quiz generator. Return ONLY valid JSON. No explanations, no markdown, no extra text.",
        },
        {
          role: "user",
          content: `Generate a quiz on ${topic}. Format strictly as:
          {
            "questions": [
              { "question": "string", "options": ["string","string","string","string"], "answer": "string" }
            ]
          }`,
        },
      ],
    });

    const message = completion.choices[0].message?.content || "{}";
    const quiz: Quiz = JSON.parse(message);

    return NextResponse.json(quiz);
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to generate quiz" },
      { status: 500 }
    );
  }
}
