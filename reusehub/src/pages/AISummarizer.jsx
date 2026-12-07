import { useState } from "react";
import { generateAISummary } from "../service/taskService";

function AISummarizer() {

    const [prompt, setPrompt] = useState("");
    const [summary, setSummary] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const handleSummarize = async (e) => {

        e.preventDefault();

        if (!prompt.trim()) {
            setError("Please enter some text.");
            return;
        }

        if (prompt.length > 5000) {
            setError("Maximum 5000 characters allowed.");
            return;
        }

        try {

            setLoading(true);

            setError("");

            setSummary("");

            const response = await generateAISummary(prompt.trim());

            if (response.success) {

                setSummary(response.summary);

            } else {

                setError(response.message || "Unable to generate summary.");

            }

        } catch (err) {

            console.error("AI Summarizer Error:", err);

            setError(
                err.response?.data?.message ||
                "Gemini AI is currently unavailable. Please try again later."
            );

        } finally {

            setLoading(false);

        }

    };

    return (

        <div className="max-w-4xl mx-auto">

            <div className="bg-white rounded-xl shadow-md p-6">

                <h1 className="text-3xl font-bold text-blue-700 mb-2">
                    🤖 Gemini AI Summarizer
                </h1>

                <p className="text-gray-500 mb-6">
                    Generate short and meaningful summaries of your product
                    descriptions using Gemini AI.
                </p>

                <form onSubmit={handleSummarize}>

                    <label className="block font-semibold mb-2">
                        Enter Product or Task Description
                    </label>

                    <textarea
                        value={prompt}
                        onChange={(e) => setPrompt(e.target.value)}
                        placeholder="Enter your product or task description here..."
                        rows="7"
                        maxLength={5000}
                        className="w-full border rounded-lg p-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />

                    <p className="text-right text-sm text-gray-400 mt-1">
                        {prompt.length}/5000 characters
                    </p>

                    <button
                        type="submit"
                        disabled={loading}
                        className="mt-4 w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 disabled:bg-gray-400"
                    >

                        {loading
                            ? "Generating Summary..."
                            : "✨ Generate Summary"}

                    </button>

                </form>

                {loading && (

                    <p className="mt-4 text-blue-600 text-center">
                        Gemini AI is processing your request. Please wait...
                    </p>

                )}

                {error && (

                    <div className="mt-5 p-4 bg-red-100 text-red-700 rounded-lg">
                        {error}
                    </div>

                )}

                {summary && (

                    <div className="mt-6 p-5 bg-green-50 border border-green-200 rounded-lg">

                        <h2 className="text-xl font-bold text-green-800 mb-3">
                            Generated Summary
                        </h2>

                        <p className="text-gray-700 leading-relaxed whitespace-pre-wrap">
                            {summary}
                        </p>

                        <button
                            onClick={() => navigator.clipboard.writeText(summary)}
                            className="mt-4 bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700"
                        >
                            Copy Summary
                        </button>

                    </div>

                )}

            </div>

        </div>

    );

}

export default AISummarizer;