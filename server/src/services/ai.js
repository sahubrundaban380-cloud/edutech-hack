import { ChatOpenAI } from "@langchain/openai";

// Configure ChatOpenAI to utilize OpenRouter
const chat = new ChatOpenAI({
    openAIApiKey: process.env.OPENAI_API_KEY,
    configuration: {
        baseURL: "https://openrouter.ai/api/v1",
    },
    modelName: "google/gemini-2.0-flash-lite-preview-02-05:free", // Using a large context model suitable for analysis
    temperature: 0.7,
});


export const generateInsights = async (systemPrompt, userPrompt) => {
    try {
        const response = await chat.invoke([
            ["system", systemPrompt],
            ["human", userPrompt]
        ]);
        return response.content;
    } catch (error) {
        console.error("Error generating insights:", error);
        return "Failed to generate insights. Please check your API key or try again later.";
    }
}
