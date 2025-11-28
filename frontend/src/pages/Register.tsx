import React, { useState } from "react";
import { useRegister } from "../hooks/useAuth";
import { useNavigate, Link } from "react-router-dom";
import { useStore } from "../store/useStore";
import API from "../api/client";

const Register: React.FC = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const reg = useRegister();
  const navigate = useNavigate();
  const setUser = useStore((s) => s.setUser);

  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="w-full max-w-md p-6 bg-white dark:bg-slate-800 rounded shadow">
        <h2 className="text-2xl font-bold mb-4">Register</h2>
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full p-2 border mb-2 rounded"
          placeholder="Name (optional)"
        />
        <input
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full p-2 border mb-2 rounded"
          placeholder="Email"
        />
        <input
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full p-2 border mb-2 rounded"
          placeholder="Password (min 6)"
          type="password"
        />
        <button
          className="w-full py-2 bg-indigo-600 text-white rounded"
          onClick={() => {
            reg.mutate(
              { email, password, name },
              {
                onSuccess: async (data: any) => {
                  setUser(data.user);
                  try {
                    const res = await API.get(`/user/details`);
                    if (!res.data) {
                      debugger;
                      // If details not present, redirect to /profile
                      navigate("/profile");
                    } else {
                      navigate("/dashboard");
                    }
                  } catch (err) {
                    console.error(err);
                    // fallback to profile page
                    navigate("/profile");
                  }
                },
                onError: () => alert("Register failed"),
              }
            );
          }}
        >
          {reg.isPending ? "Registering..." : "Register"}
        </button>
        <div className="text-sm text-center mt-3">
          Already have an account?{" "}
          <Link to="/login" className="text-indigo-600">
            Login
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Register;
