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

// Use the deployed Render backend in production and localhost during development.
const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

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
      const response = await fetch(`${API_URL}/api/ai/ask`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question: finalQuestion })
      });

      let data;
      try {
        data = await response.json();
      } catch {
        throw new Error("The server returned an invalid response. Please try again.");
      }

      if (!response.ok) {
        throw new Error(data?.message || "The AI assistant could not answer right now.");
      }

      const reply = data?.answer || data?.response || data?.message;
      if (!reply) {
        throw new Error("No answer was returned. Please try another question.");
      }

      setAnswer(reply);
      setMode(data?.mode || (data?.demo ? "demo" : "live"));
    } catch (err) {
      console.error("EasyKiya AI request failed:", err);
      setError(err.message || "Unable to connect. Please check your internet connection and try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    askAI();
  };

  const clearChat = () => {
    if (loading) return;
    setQuestion("");
    setAnswer("");
    setError("");
    setMode("live");
  };

  return (
    <section className="mt-12 rounded-3xl border border-[#e9e7dd] bg-white p-5 md:p-8 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="rounded-2xl bg-[#214b3a] p-3 text-white">
            <Sparkles size={23} />
          </div>
          <div>
            <p className="text-xs font-semibold tracking-widest text-[#b4773d]">YOUR AI RITUAL ASSISTANT</p>
            <h2 className="mt-1 text-2xl font-bold text-[#203b31]">Ask EasyKiya AI</h2>
            <p className="mt-1 text-sm text-gray-500">Get help with puja preparation, shopping and budgeting.</p>
          </div>
        </div>
        <button
          type="button"
          onClick={clearChat}
          disabled={loading}
          className="flex items-center gap-2 rounded-xl border border-gray-200 px-3 py-2 text-sm text-gray-600 hover:bg-gray-50 disabled:opacity-50"
        >
          <RefreshCw size={15} /> New chat
        </button>
      </div>

      <div className="mt-6 flex flex-wrap gap-2">
        {suggestions.map((item) => (
          <button
            key={item}
            type="button"
            disabled={loading}
            onClick={() => askAI(item)}
            className="rounded-full border border-[#dfe7df] bg-[#f8faf7] px-3 py-2 text-left text-xs text-[#214b3a] transition hover:border-[#214b3a] disabled:opacity-50"
          >
            {item}
          </button>
        ))}
      </div>

      <div className="mt-6 min-h-36 rounded-2xl bg-[#f8f7f2] p-4 md:p-5">
        {!question && !answer && !loading && !error && (
          <div className="flex min-h-24 flex-col items-center justify-center text-center text-gray-500">
            <Bot size={28} className="mb-2 text-[#b4773d]" />
            <p className="text-sm">Your AI conversation will appear here.</p>
            <p className="mt-1 text-xs">Choose a suggested question or type your own below.</p>
          </div>
        )}

        {question && (
          <div className="mb-5 flex items-start gap-3">
            <div className="rounded-full bg-[#214b3a] p-2 text-white"><User size={16} /></div>
            <div className="min-w-0 flex-1">
              <p className="mb-1 text-xs font-semibold text-gray-500">YOU</p>
              <p className="whitespace-pre-wrap text-sm text-[#203b31]">{question}</p>
            </div>
          </div>
        )}

        {loading && (
          <div className="flex items-center gap-3 text-sm text-gray-600">
            <LoaderCircle size={19} className="animate-spin text-[#b4773d]" />
            <div>
              <p className="font-semibold">EasyKiya AI is thinking...</p>
              <p className="mt-1 text-xs text-gray-500">Live responses may take longer during busy periods.</p>
            </div>
          </div>
        )}

        {error && (
          <div className="rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-700">
            {error}
          </div>
        )}

        {answer && (
          <div className="flex items-start gap-3">
            <div className="rounded-full bg-[#e8eee7] p-2 text-[#214b3a]"><Bot size={17} /></div>
            <div className="min-w-0 flex-1">
              <div className="mb-2 flex flex-wrap items-center gap-2">
                <p className="text-xs font-semibold text-gray-500">EASYKIYA AI</p>
                <span className={`rounded-full px-2 py-1 text-[10px] font-semibold ${mode === "demo" ? "bg-amber-100 text-amber-800" : "bg-green-100 text-green-800"}`}>
                  {mode === "demo" ? "Demo Mode" : "AI Response"}
                </span>
              </div>
              {mode === "demo" && (
                <p className="mb-3 rounded-xl border border-amber-200 bg-amber-50 p-3 text-xs text-amber-800">
                  This is a demo response. Live AI may be unavailable because of free-tier quota limits or temporary service issues.
                </p>
              )}
              <div className="prose prose-sm max-w-none break-words text-[#203b31] prose-headings:text-[#214b3a] prose-a:text-[#a16a34]">
                <ReactMarkdown remarkPlugins={[remarkGfm]}>{answer}</ReactMarkdown>
              </div>
            </div>
          </div>
        )}
      </div>

      <form onSubmit={handleSubmit} className="mt-4 flex flex-col gap-3 sm:flex-row">
        <input
          type="text"
          value={question}
          onChange={(event) => setQuestion(event.target.value)}
          placeholder="Ask anything about your puja..."
          disabled={loading}
          className="min-w-0 flex-1 rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none transition focus:border-[#214b3a] focus:ring-2 focus:ring-[#214b3a]/10 disabled:bg-gray-50"
        />
        <button
          type="submit"
          disabled={loading || !question.trim()}
          className="flex items-center justify-center gap-2 rounded-xl bg-[#214b3a] px-6 py-3 text-sm font-semibold text-white hover:bg-[#173b2d] disabled:cursor-not-allowed disabled:opacity-50"
        >
          {loading ? <LoaderCircle size={17} className="animate-spin" /> : <Send size={17} />}
          Ask AI
        </button>
      </form>

      <p className="mt-3 text-xs text-gray-400">AI-generated guidance is for planning support. Confirm ritual-specific requirements with your family or priest.</p>
    </section>
  );
}