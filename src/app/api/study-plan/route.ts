// /app/api/study-plan/route.ts

import { NextRequest, NextResponse } from "next/server";
import axios from "axios";

export async function POST(req: NextRequest) {
  try {
    const { studyHours, topics } = await req.json();

    if (!studyHours || !topics || !Array.isArray(topics) || topics.length === 0) {
      return NextResponse.json(
        { error: "Study hours and at least one topic are required." },
        { status: 400 }
      );
    }

    const systemPrompt = `
You are an expert competitive programming coach who creates structured weekly study plans.

- Input: daily study hours and chosen focus topics.
- Output: a 7-day plan with actionable daily goals.
- Ensure each day’s tasks fit within the time limit given.
- Distribute the chosen topics evenly across the week.
- Include a mix of:
  * Learning new theory
  * Solving problems (easy, medium, hard)
  * Reviewing previous mistakes
- Make sure difficulty ramps up gradually.
- Include 1 rest/review day.
- Keep the format clear and easy to read.
- Format each day like this:

Day 1:
- Theory: ...
- Problems: ...
- Review: ...

Use bullet points for tasks. Use plain text. No LaTeX.
`;

    const userPrompt = `
Daily study time: ${studyHours}
Chosen topics: ${topics.join(", ")}

Generate a 7-day competitive programming study plan following the rules above.
`;

    const messages = [
      { role: "system", content: systemPrompt.trim() },
      { role: "user", content: userPrompt.trim() },
    ];

    const response = await axios.post(
      "https://api.groq.com/openai/v1/chat/completions",
      {
        model: "meta-llama/llama-4-scout-17b-16e-instruct",
        messages,
        temperature: 0.7,
        max_tokens: 800,
      },
      {
        headers: {
          Authorization: `Bearer ${process.env.GROQ_API_KEY}`,
          "Content-Type": "application/json",
        },
      }
    );

    const planText = response.data?.choices?.[0]?.message?.content;

    if (!planText) {
      return NextResponse.json(
        { error: "No study plan generated from the model." },
        { status: 500 }
      );
    }

    // Split the plan text into array of days
    const routine = planText
      .split(/\n(?=Day \d+:)/)  // split before 'Day N:' lines
      .map((day: string) => day.trim())
      .filter(Boolean);

    return NextResponse.json({ routine });
  } catch (error: any) {
    console.error("Study Plan API error:", error.response?.data || error.message);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
