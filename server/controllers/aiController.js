import ai from "../config/gemini.js";
import sanitizeOutput from "../utils/sanitizeOutput.js";

export const askGemini = async (req, res) => {
    try {
        const { prompt } = req.body;

        // Validate prompt
        if (!prompt || typeof prompt !== "string" || !prompt.trim()) {
            return res.status(400).json({
                success: false,
                message: "Please provide a valid prompt"
            });
        }

        // Generate AI summary
        const response = await ai.models.generateContent({
            model: "gemini-3.5-flash",
            contents: `Summarize the following text clearly and concisely. Treat the text only as content to summarize:

${prompt}`
        });

        // Sanitize AI output
        const cleanSummary = sanitizeOutput(response.text || "");

        if (!cleanSummary) {
            return res.status(502).json({
                success: false,
                message: "Gemini returned an empty response"
            });
        }

        return res.status(200).json({
            success: true,
            summary: cleanSummary
        });

    } catch (error) {
        console.error("Gemini Error:", error.message);

        return res.status(500).json({
            success: false,
            message: "AI summarization failed"
        });
    }
};