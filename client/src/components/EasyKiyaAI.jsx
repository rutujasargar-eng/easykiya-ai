
import { useState } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import {
  Sparkles,
  Send,
  LoaderCircle,
  Bot,
  User,
  RefreshCw
} from "lucide-react";

const suggestions = [
  "What items do I need for Ganesh Puja?",
  "How can I prepare a puja within ₹1,000?",
  "Which puja items should I buy fresh?",
  "What materials are needed for a family of five?"
];

export default function EasyKiyaAI() {
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const [mode, setMode] = useState("live");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const askAI = async (customQuestion) => {
    const finalQuestion = (customQuestion ?? question).trim();

    if (!finalQuestion || loading) return;

    setQuestion(finalQuestion);
    setAnswer("");
    setError("");
    setMode("live");
    setLoading(true);

    try {
      const response = await fetch(
        "http://localhost:5000/api/ai/ask",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            question: finalQuestion
          })
        }
      );

      const data = await response.json().catch(() => ({}));

      if (!response.ok || !data.success) {
        throw new Error(
          data.message ||
          "Unable to generate an answer. Please try again."
        );
      }

      setAnswer(
        data.answer ||
        "No answer was returned. Please try again."
      );

      // Identify live Gemini or prepared demo response.
      setMode(
        data.demo === true || data.mode === "demo"
          ? "demo"
          : "live"
      );

    } catch (err) {
      setError(
        err.message ||
        "Unable to connect to EasyKiya AI. Check that the backend is running."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="w-full max-w-[480px] ml-0 mr-auto my-8 px-0">

      <div className="w-full overflow-hidden rounded-2xl border border-emerald-100 bg-white shadow-lg">

        {/* Header */}
        <div className="bg-gradient-to-r from-emerald-800 to-green-600 px-5 py-5 text-white">

          <div className="flex items-center gap-3">

            <div className="rounded-xl bg-white/20 p-2.5">
              <Sparkles size={24} />
            </div>

            <div>
              <h2 className="text-xl font-bold">
                Ask EasyKiya AI
              </h2>

              <p className="mt-1 text-xs text-emerald-50">
                Your intelligent puja preparation assistant
              </p>
            </div>

          </div>

          <p className="mt-4 text-sm leading-relaxed text-emerald-50">
            Get help with puja materials, preparation, quantities and budget planning.
          </p>

        </div>

        {/* Main content */}
        <div className="p-5">

          <p className="mb-3 text-sm font-semibold text-gray-800">
            Try asking:
          </p>

          {/* Suggested questions */}
          <div className="mb-5 grid grid-cols-1 gap-2">

            {suggestions.map((item) => (
              <button
                key={item}
                type="button"
                disabled={loading}
                onClick={() => askAI(item)}
                className="rounded-xl border border-gray-200 px-3 py-2.5 text-left text-sm text-gray-700 transition hover:border-emerald-500 hover:bg-emerald-50 disabled:opacity-50"
              >
                {item}
              </button>
            ))}

          </div>

          {/* Question input */}
          <form
            onSubmit={(event) => {
              event.preventDefault();
              askAI();
            }}
            className="flex flex-col gap-2"
          >

            <input
              id="easykiya-ai-question"
              name="question"
              type="text"
              value={question}
              onChange={(event) => setQuestion(event.target.value)}
              placeholder="Ask anything about puja preparation..."
              maxLength={1000}
              disabled={loading}
              className="w-full min-w-0 rounded-xl border border-gray-300 px-4 py-3 text-sm outline-none focus:border-emerald-600 focus:ring-2 focus:ring-emerald-100"
            />

            <button
              type="submit"
              disabled={loading || !question.trim()}
              className="flex items-center justify-center gap-2 rounded-xl bg-emerald-700 px-5 py-3 text-sm font-semibold text-white transition hover:bg-emerald-800 disabled:cursor-not-allowed disabled:opacity-50"
            >

              {loading ? (
                <>
                  <LoaderCircle size={18} className="animate-spin" />
                  Thinking...
                </>
              ) : (
                <>
                  <Send size={17} />
                  Ask AI
                </>
              )}

            </button>

          </form>

          {/* Loading state */}
          {loading && (
            <div className="mt-5 rounded-xl bg-emerald-50 p-4 text-emerald-800">

              <div className="flex items-center gap-3">

                <LoaderCircle
                  size={21}
                  className="animate-spin shrink-0"
                />

                <div>
                  <p className="text-sm font-semibold">
                    Connecting to Gemini AI...
                  </p>

                  <p className="mt-1 text-xs leading-relaxed text-emerald-700">
                    Live AI responses may take up to 5 minutes during busy periods.
                    Please keep this page open.
                  </p>
                </div>

              </div>

            </div>
          )}

          {/* Error state */}
          {error && (
            <div className="mt-5 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-800">

              <p className="font-semibold">
                AI temporarily unavailable
              </p>

              <p className="mt-1">
                {error}
              </p>

              <button
                type="button"
                onClick={() => askAI(question)}
                disabled={loading || !question.trim()}
                className="mt-3 flex items-center gap-2 font-semibold underline underline-offset-2 disabled:opacity-50"
              >
                <RefreshCw size={14} />
                Try again
              </button>

            </div>
          )}

          {/* AI response */}
          {answer && (
            <div className="mt-5 rounded-xl border border-emerald-100 bg-emerald-50 p-5">

              <div className="mb-4 flex items-center gap-2">

                <Bot
                  size={22}
                  className="text-emerald-700"
                />

                <h3 className="font-bold text-emerald-900">
                  EasyKiya AI Response
                </h3>

              </div>

              {/* Response mode */}
              <div className="mb-4">

                {mode === "demo" ? (

                  <div className="rounded-xl border border-amber-200 bg-amber-50 p-3">

                    <p className="text-sm font-bold text-amber-800">
                      Demo Mode – Sample Response
                    </p>

                    <p className="mt-1 text-xs leading-relaxed text-amber-700">
                      Gemini AI's free-tier daily quota has been exhausted.
                      This is a prepared sample response, not a live AI-generated answer.
                    </p>

                  </div>

                ) : (

                  <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-3">

                    <p className="text-sm font-bold text-emerald-800">
                      Live Gemini AI
                    </p>

                    <p className="mt-1 text-xs text-emerald-700">
                      This response was generated using Google's Gemini AI.
                    </p>

                  </div>

                )}

              </div>

              {/* User question */}
              <div className="mb-4 flex items-start gap-2 text-sm text-gray-600">

                <User
                  size={17}
                  className="mt-0.5 shrink-0"
                />

                <p>{question}</p>

              </div>

              {/* Formatted response */}
              <div className="prose prose-sm max-w-none break-words text-gray-800
                prose-headings:font-bold prose-headings:text-emerald-900
                prose-p:leading-7 prose-li:my-1
                prose-strong:text-emerald-900
                prose-ul:pl-5 prose-ol:pl-5
                prose-a:text-emerald-700">

                <ReactMarkdown remarkPlugins={[remarkGfm]}>
                  {answer}
                </ReactMarkdown>

              </div>

              {/* Footer note */}
              <p className="mt-5 border-t border-emerald-100 pt-3 text-xs text-gray-500">
                Note: Ritual practices can differ by family and region.
                Confirm specific requirements with your family or priest.
              </p>

            </div>
          )}

        </div>
      </div>
    </section>
  );
}
