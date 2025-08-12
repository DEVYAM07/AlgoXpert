"use client";
import { useState } from "react";
import axios from "axios";
import Sidebar from "../components/sidebar"; // assuming your sidebar is here

export default function ProfilePage() {
  const [handle, setHandle] = useState("");
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  const fetchProfile = async () => {
    setLoading(true);
    try {
      const res = await axios.post("/api/profile", { handle });
      if (res.data.error) {
        alert(res.data.error);
      } else {
        setUser(res.data);
      }
    } catch (error) {
      console.error("Error fetching profile:", error);
      alert("Something went wrong");
    }
    setLoading(false);
  };

  return (
    <div className="flex min-h-screen bg-gray-50">
      {/* Sidebar */}
      <Sidebar />

      {/* Main Content */}
      <div className="flex-1 p-8">
        {!user ? (
          // Link handle section
          <div className="flex justify-center items-center h-full">
            <div className="bg-white p-8 rounded-xl shadow-lg w-full max-w-md">
              <h2 className="text-2xl font-bold text-center mb-4 text-gray-800">
                Link Codeforces Account
              </h2>
              <input
                type="text"
                placeholder="Enter Codeforces Handle"
                value={handle}
                onChange={(e) => setHandle(e.target.value)}
                className="border rounded-lg px-4 py-2 w-full mb-3"
                onKeyDown={(e)=>{
                  if (e.key === "Enter") {
                    fetchProfile();
                }} } 
               />
              <button
                onClick={fetchProfile}
                className="bg-gradient-to-r from-blue-500 to-teal-400 hover:from-blue-600 hover:to-teal-500 text-white px-4 py-2 rounded-lg w-full transition"
                disabled={loading}
              >
                {loading ? "Loading..." : "Link"}
              </button>
            </div>
          </div>
        ) : (
          // Profile details section
          <div className="space-y-8">
            {/* Top profile card */}
            <div className="bg-white rounded-xl shadow-lg p-6 flex items-center gap-6">
              <img
                src={user.avatar}
                alt={user.handle}
                className="w-24 h-24 rounded-full border"
              />
              <div>
                <h1 className="text-3xl font-bold text-gray-900">{user.handle}</h1>
                <p className="text-lg text-gray-600 capitalize">{user.rank}</p>
                <p className="text-sm text-gray-500">
                  Contribution: {user.contribution}
                </p>
              </div>
            </div>

            {/* Stats grid */}
            <div className="grid grid-cols-3 gap-6">
              <Stat label="Rating" value={user.rating} />
              <Stat label="Max Rating" value={user.maxRating} />
              <Stat label="Country" value={user.country || "N/A"} />
              <Stat label="Organization" value={user.organization || "N/A"} />
            
            </div>

            {/* Recent contests placeholder */}
           
          </div>
        )}
      </div>
    </div>
  );
}

// Stat card
function Stat({ label, value }: { label: string; value: string | number }) {
  return (
    <div className="p-6 bg-gray-100 rounded-lg text-center">
      <p className="text-sm text-gray-500">{label}</p>
      <p className="text-2xl font-semibold text-gray-900">{value}</p>
    </div>
  );
}

