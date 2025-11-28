import React, { useState, useEffect } from "react";
import { useLogin } from "../hooks/useAuth";
import { useNavigate, Link } from "react-router-dom";
import API from "../api/client";

const Login: React.FC = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const login = useLogin();
  const navigate = useNavigate();

  useEffect(() => {
    if (!login.isSuccess) return;

    const checkDetails = async () => {
      try {
        const res = await API.get("/user/details");

        if (!res.data || !res.data.details) {
          // user has no profile details yet
          navigate("/profile");
        } else {
          navigate("/dashboard");
        }
      } catch (err) {
        console.error("Details check failed:", err);
        navigate("/profile");
      }
    };

    checkDetails();
  }, [login.isSuccess, navigate]);

  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="w-full max-w-md p-6 bg-white dark:bg-slate-800 rounded shadow">
        <h2 className="text-2xl font-bold mb-4">Login</h2>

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
          type="password"
          placeholder="Password"
        />

        <button
          className="w-full py-2 bg-indigo-600 text-white rounded disabled:opacity-50"
          onClick={() => login.mutate({ email, password })}
          disabled={login.isPending}
        >
          {login.isPending ? "Logging in..." : "Login"}
        </button>

        {login.isError && (
          <div className="text-red-600 mt-2 text-sm">Login failed</div>
        )}

        <div className="text-sm text-center mt-3">
          Don't have an account?
          <Link to="/register" className="text-indigo-600"> Register </Link>
        </div>
      </div>
    </div>
  );
};

export default Login;
