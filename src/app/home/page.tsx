"use client";
import Sidebar from "../components/sidebar";
import MarkdownOutput from "../components/markdown";
import { useState } from "react";
import axios from "axios";

export default function HomePage() {
  const [problemUrl, setProblemUrl] = useState("");
  const [statement, setStatement] = useState("");
  const [editorial, setEditorial] = useState("");
  const [loading, setLoading] = useState(false);
  const [insight, setInsight] = useState(""); // Single insight text

  const handleGetInsights = async () => {
    if (!problemUrl.trim() || !statement.trim() || !editorial.trim()) {
      alert("Please fill in all fields.");
      return;
    }

    setLoading(true);
    setInsight("");

    try {
      const response = await axios.post("/api/home", {
        statement,
        editorial,
      });
      setInsight(response.data.insight || "No insights received.");
    } catch (error) {
      console.error(error);
      alert("Failed to fetch insights.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex h-screen bg-gradient-to-br from-gray-100 to-gray-200">
      {/* Sidebar */}
      <Sidebar />

      {/* Main Content */}
      <main className="flex-1 p-10 overflow-auto bg-gray-50 rounded-l-3xl shadow-lg flex flex-col">
        <h1 className="text-3xl font-extrabold mb-4 text-gray-900 flex items-center gap-2">
          🧠 Analyze Problem
        </h1>
        <p className="text-gray-700 mb-8 max-w-xl">
          Enter the Codeforces problem URL and paste the problem statement & editorial below.
        </p>

        {/* Problem URL Input */}
        <input
          type="text"
          placeholder="https://codeforces.com/problemset/problem/1872/A"
          value={problemUrl}
          onChange={(e) => setProblemUrl(e.target.value)}
          className="w-full p-4 mb-6 rounded-xl border border-gray-300 bg-white text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-400 transition"
        />

        {/* Split container for Problem Statement and Editorial */}
        <div className="flex flex-col md:flex-row gap-6 mb-6 h-auto md:h-60">
          {/* Left: Problem Statement textarea */}
          <div className="flex-1 flex flex-col">
            <label htmlFor="problemStatement" className="mb-2 font-semibold text-gray-800">
              Problem Statement
            </label>
            <textarea
              id="problemStatement"
              placeholder="Paste your problem statement here..."
              value={statement}
              onChange={(e) => setStatement(e.target.value)}
              className="flex-1 p-4 rounded-xl border border-gray-300 bg-white text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-400 resize-none"
            />
          </div>

          {/* Right: Editorial textarea */}
          <div className="flex-1 flex flex-col">
            <label htmlFor="editorial" className="mb-2 font-semibold text-gray-800">
              Editorial Solution
            </label>
            <textarea
              id="editorial"
              placeholder="Paste your editorial solution here..."
              value={editorial}
              onChange={(e) => setEditorial(e.target.value)}
              className="flex-1 p-4 rounded-xl border border-gray-300 bg-white text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-400 resize-none"
            />
          </div>
        </div>

        {/* Get Insights Button */}
        <button
          onClick={handleGetInsights}
          disabled={loading}
          className="w-full py-4 rounded-xl bg-gradient-to-r from-blue-500 to-teal-400 text-white font-semibold text-lg shadow-md hover:from-blue-600 hover:to-teal-500 transition disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
        >
          {loading ? (
            <>
              <span className="loader border-2 border-t-white border-gray-200 rounded-full w-5 h-5 animate-spin"></span>
              Analyzing...
            </>
          ) : (
            "✨ Get Insights"
          )}
        </button>

        {/* Insights Output */}
        {insight && (
          <div className="mt-10 bg-white rounded-2xl shadow-lg p-6 max-w-4xl mx-auto text-gray-900 prose prose-lg">
            <MarkdownOutput content={insight} />
          </div>
        )}
      </main>

      {/* Loader CSS */}
      <style jsx>{`
        .loader {
          border-top-color: white;
        }
      `}</style>
    </div>
  );
}
