import { NextRequest, NextResponse } from "next/server";
import { GoogleGenerativeAI } from "@google/generative-ai";
import { WorkflowRequest } from "@/lib/types";

// Initialize the Google Generative AI client
// Ensure GEMINI_API_KEY is available in the environment variables
const apiKey = process.env.GEMINI_API_KEY || "";
const genAI = new GoogleGenerativeAI(apiKey);

export async function POST(req: NextRequest) {
  try {
    if (!apiKey) {
      return NextResponse.json(
        { error: "GEMINI_API_KEY is not configured on the server." },
        { status: 500 },
      );
    }

    const body = (await req.json()) as WorkflowRequest;

    if (!body.projectIdea) {
      return NextResponse.json(
        { error: "Project idea is required." },
        { status: 400 },
      );
    }

    // Prepare the model
    const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

    const systemPrompt = `You are PromptSmith AI, a senior prompt workflow architect. Your job is to transform rough user ideas into structured AI workflows. Do not act like a chatbot. Generate a practical roadmap of prompts that helps the user move from idea to execution. Each phase must include a main prompt, acceptance criteria, verification/testing prompt, and next prompt. Return valid JSON only. Do not include markdown blocks like \`\`\`json or \`\`\`.

EXPECTED JSON SCHEMA:
{
  "projectSummary": "string",
  "recommendedApproach": "string",
  "phases": [
    {
      "title": "string",
      "goal": "string",
      "mainPrompt": "string",
      "acceptanceCriteria": ["string"],
      "verificationPrompt": "string",
      "nextPrompt": "string"
    }
  ],
  "risks": ["string"],
  "finalAdvice": "string"
}`;

    const userPrompt = `
Generate a structured prompt workflow based on these parameters:
Project Idea: ${body.projectIdea}
Target AI Tool: ${body.targetTool || "Any"}
Workflow Type: ${body.workflowType || "General Build"}
Tech Stack: ${body.techStack || "Not specified"}
Skill Level: ${body.skillLevel || "Intermediate"}
Timeline: ${body.timeline || "Not specified"}
Constraints: ${body.constraints || "None"}
    `;

    const chatSession = model.startChat({
      history: [
        {
          role: "user",
          parts: [{ text: systemPrompt }],
        },
        {
          role: "model",
          parts: [
            {
              text: "Understood. I will strictly output valid JSON matching the schema based on your input.",
            },
          ],
        },
      ],
      generationConfig: {
        temperature: 0.7,
        topP: 0.95,
        topK: 64,
        maxOutputTokens: 8192,
        responseMimeType: "application/json",
      },
    });

    const result = await chatSession.sendMessage(userPrompt);
    const responseText = result.response.text();

    // Safety fallback: robustly extract JSON if the model wrapped it in markdown
    const jsonMatch = responseText.match(/```(?:json)?\s*([\s\S]*?)\s*```/);
    const cleanJson = jsonMatch ? jsonMatch[1].trim() : responseText.trim();

    try {
      const parsedData = JSON.parse(cleanJson);
      return NextResponse.json(parsedData, { status: 200 });
    } catch (parseError) {
      console.error("Failed to parse Gemini response:", responseText);
      return NextResponse.json(
        { error: "Failed to parse the AI response as JSON." },
        { status: 500 },
      );
    }
  } catch (error: any) {
    console.error("API Error:", error);
    return NextResponse.json(
      {
        error:
          error.message || "An error occurred while processing the request.",
      },
      { status: 500 },
    );
  }
}
