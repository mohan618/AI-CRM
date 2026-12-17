// Groq AI Service

const GROQ_API_URL =
    "https://api.groq.com/openai/v1/chat/completions";

const AI_MODEL = "openai/gpt-oss-120b";

// Generate structured AI response
export const generateAIResponse = async (
    systemPrompt,
    userPrompt
) => {
    const apiKey = process.env.GROQ_API_KEY;

    if (!apiKey) {
        throw new Error("Groq API key is missing");
    }

    const response = await fetch(GROQ_API_URL, {
        method: "POST",

        headers: {
            Authorization: `Bearer ${apiKey}`,
            "Content-Type": "application/json",
        },

        body: JSON.stringify({
            model: AI_MODEL,

            messages: [
                {
                    role: "system",
                    content: systemPrompt +
                        "\nReturn only valid JSON.",
                },
                {
                    role: "user",
                    content: userPrompt,
                },
            ],

            response_format: {
                type: "json_object",
            },

            temperature: 0.3,
        }),

        signal: AbortSignal.timeout(30000),
    });

    if (!response.ok) {
        console.error("Groq API Error:", response.status);

        throw new Error("AI request failed");
    }

    const data = await response.json();

    const content =
        data.choices?.[0]?.message?.content;

    if (!content) {
        throw new Error("Empty AI response");
    }

    try {
        const result = JSON.parse(content);

        if (
            !result ||
            typeof result !== "object" ||
            Array.isArray(result)
        ) {
            throw new Error("Invalid response");
        }

        return result;

    } catch {
        throw new Error("Invalid AI response format");
    }
};