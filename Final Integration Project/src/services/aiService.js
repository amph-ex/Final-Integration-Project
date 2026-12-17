
import dotenv from "dotenv";
import { GoogleGenAI } from "@google/genai";

dotenv.config({ path: new URL("../../.env", import.meta.url) });

const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY
});

export async function askAi(prompt) {
    const response = await ai.models.generateContent({
        model: "gemini-3.5-flash-lite",
        contents: prompt
    });

    return response.text;
}
