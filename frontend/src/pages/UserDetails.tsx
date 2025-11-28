import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api/client";
import { useStore } from "../store/useStore";

const UserDetails: React.FC = () => {
  const navigate = useNavigate();
  const user = useStore((s) => s.user);

  const [height, setHeight] = useState("");
  const [weight, setWeight] = useState("");
  const [gender, setGender] = useState("male");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;

    setLoading(true);
    try {
      await API.post("/user/details", {
        userId: user.id,
        height: Number(height),
        weight: Number(weight),
        gender,
      });
      // Navigate to dashboard or habits page
      navigate("/habits");
    } catch (err) {
      console.error(err);
      alert("Failed to save details");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="w-full max-w-md p-6 bg-white dark:bg-slate-800 rounded shadow">
        <h2 className="text-2xl font-bold mb-4">Your Details</h2>
        <form onSubmit={handleSubmit} className="space-y-3">
          <input
            type="number"
            placeholder="Height (cm)"
            value={height}
            onChange={(e) => setHeight(e.target.value)}
            className="w-full p-2 border rounded"
            required
          />
          <input
            type="number"
            placeholder="Weight (kg)"
            value={weight}
            onChange={(e) => setWeight(e.target.value)}
            className="w-full p-2 border rounded"
            required
          />
          <select
            value={gender}
            onChange={(e) => setGender(e.target.value)}
            className="w-full p-2 border rounded"
          >
            <option value="male">Male</option>
            <option value="female">Female</option>
            <option value="other">Other</option>
          </select>
          <button
            type="submit"
            className="w-full py-2 bg-indigo-600 text-white rounded"
          >
            {loading ? "Saving..." : "Save Details"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default UserDetails;
