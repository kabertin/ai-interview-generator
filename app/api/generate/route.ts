import { GoogleGenerativeAI } from "@google/generative-ai";
import { NextResponse } from "next/server";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || "");

export async function POST(req: Request) {
  try {
    const { jobTitle } = await req.json();

    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
    const prompt = `Generate 3 thoughtful, behavioral interview questions for a ${jobTitle} position. Return them as a simple list. Do not include introductory text.`;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();

    // Basic cleaning of the response into an array
    const questions = text.split('\n').filter(q => q.trim().length > 0).slice(0, 3);

    return NextResponse.json({ questions });
  } catch (error) {
    return NextResponse.json({ error: "Failed to generate" }, { status: 500 });
  }
}