"use client";

import { useState } from "react";
import axios from "axios";
import Sidebar from "../components/sidebar";
import MarkdownOutput from "../components/markdown";

const allTopics = [
  "Arrays", "Two Pointers", "Stack", "Binary Trees", "BFS", "Bit Manipulation", "Game Theory",
  "Strings", "Binary Search", "Queue", "BST", "DP", "Number Theory", "String Algorithms",
  "Math", "Sorting", "Linked List", "Graphs", "Recursion", "Combinatorics",
  "Greedy", "Hashing", "Trees", "DFS", "Backtracking", "Geometry"
];

export default function StudyRoutinePage() {
  const [showModal, setShowModal] = useState(false);
  const [studyHours, setStudyHours] = useState("2 hours");
  const [selectedTopics, setSelectedTopics] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const [routine, setRoutine] = useState<string[]>([]);
  const [error, setError] = useState<string>("");

  const toggleTopic = (topic: string) => {
    setSelectedTopics((prev) =>
      prev.includes(topic) ? prev.filter((t) => t !== topic) : [...prev, topic]
    );
  };

  const handleGenerateRoutine = async () => {
    setLoading(true);
    setError("");
    try {
      const res = await axios.post("/api/study-plan", {
        studyHours,
        topics: selectedTopics,
      });


      

      if (res.data.error) {
        setError(res.data.error);
        setRoutine([]);
      } else {
        setRoutine(res.data.routine || []);
        setShowModal(false);
      }
    } catch (err) {
      setError("Failed to generate study plan. Try again.");
      setRoutine([]);
    }
    setLoading(false);
  };

  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar />

      <div className="flex-1 p-8">
    <h1 className="px-5 py-2 font-extrabold text-blue-950 text-3xl">
  📅 Study Routine
</h1>




        <p className="text-gray-600 mb-6">
          Create your personalized weekly plan for competitive programming.
        </p>

        <button
          onClick={() => setShowModal(true)}
          className="px-6 py-2 rounded-md text-white font-medium shadow-sm bg-gradient-to-r from-blue-500 to-green-400 hover:opacity-90 transition"
        >
          ➕ Make New Weekly Plan
        </button>

        {error && (
          <div className="mt-4 p-3 bg-red-100 text-red-700 rounded">{error}</div>
        )}

        {showModal && (
          <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">
            <div className="bg-white rounded-xl p-6 w-full max-w-3xl shadow-lg max-h-[90vh] overflow-y-auto border border-gray-200">
              <h2 className="text-2xl font-bold mb-6 text-gray-800">Create Weekly Plan</h2>

              <div className="mb-6">
                <label className="font-medium block mb-2 text-gray-700">Daily Study Hours</label>
                <select
                  value={studyHours}
                  onChange={(e) => setStudyHours(e.target.value)}
                  className="border border-gray-300 rounded-lg px-3 py-2 w-full focus:outline-none focus:ring-2 focus:ring-blue-400"
                >
                  <option>1 hour</option>
                  <option>2 hours</option>
                  <option>3 hours</option>
                  <option>4 hours</option>
                  <option>5+ hours</option>
                </select>
              </div>

              <div className="mb-6">
                <label className="font-medium block mb-2 text-gray-700">Focus Areas</label>
                <div className="grid grid-cols-3 gap-3 max-h-60 overflow-y-auto">
                  {allTopics.map((topic) => (
                    <label
                      key={topic}
                      className={`flex items-center gap-2 px-3 py-2 rounded-lg cursor-pointer border 
                        ${selectedTopics.includes(topic)
                          ? "bg-blue-50 border-blue-300"
                          : "bg-gray-50 border-gray-200"}
                        hover:bg-blue-100 transition`}
                    >
                      <input
                        type="checkbox"
                        checked={selectedTopics.includes(topic)}
                        onChange={() => toggleTopic(topic)}
                        className="accent-blue-500"
                      />
                      <span className="text-gray-800">{topic}</span>
                    </label>
                  ))}
                </div>
              </div>

              {selectedTopics.length > 0 && (
                <div className="mb-6">
                  <p className="font-medium mb-2 text-gray-700">Selected Focus Areas:</p>
                  <div className="flex flex-wrap gap-2">
                    {selectedTopics.map((t) => (
                      <span
                        key={t}
                        className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              <div className="flex justify-end gap-3 mt-4">
                <button
                  onClick={() => setShowModal(false)}
                  className="px-5 py-2 bg-gray-200 rounded-lg hover:bg-gray-300 transition"
                  disabled={loading}
                >
                  Cancel
                </button>
                <button
                  onClick={handleGenerateRoutine}
                  disabled={loading || selectedTopics.length === 0}
                  className={`px-5 py-2 rounded-lg text-white font-medium bg-gradient-to-r from-green-400 to-blue-500 hover:opacity-90 transition ${
                    (loading || selectedTopics.length === 0) ? "opacity-50 cursor-not-allowed" : ""
                  }`}
                >
                  {loading ? "Generating..." : "Save & Generate"}
                </button>
              </div>
            </div>
          </div>
        )}

        {routine.length > 0 && (
          <div className="mt-10">
            <h2 className="text-2xl font-semibold mb-4 text-gray-800">📖 Your Weekly Plan</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {routine.map((day, idx) => (
                <div
                  key={idx}
                  className="border rounded-xl p-6 shadow hover:shadow-md transition bg-white"
                >
                  
                  <MarkdownOutput content={day} />
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
