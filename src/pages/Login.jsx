import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const USERS = [
  { id: "admin123", password: "1234", role: "admin" },
  { id: "student1245", password: "5678", role: "student" },
];

const Login = () => {
  const navigate = useNavigate();
  const [tab, setTab] = useState("student");
  const [modmeId, setModmeId] = useState("");
  const [parol, setParol] = useState("");
  const [error, setError] = useState("");

  const handleLogin = () => {
    const user = USERS.find((u) => u.id === modmeId && u.password === parol);
    if (user) {
      localStorage.setItem("mars_user", JSON.stringify(user));
      navigate("/dashboard");
    } else {
      setError("user yoki parol noto'g'ri!");
    }
  };

  return (
    <div className="min-h-screen bg-orange-50 flex items-center justify-center px-4">
      <div className="bg-white rounded-2xl border border-gray-200 p-8 w-full max-w-sm shadow-sm">

        <div className="flex items-start justify-between mb-8">
          <span className="text-2xl font-semibold text-gray-900 tracking-tight">
            MARS
          </span>
          <button className="flex items-center gap-1 text-blue-500 text-sm">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
              <polyline points="14 2 14 8 20 8" />
            </svg>
            Offerta
          </button>
        </div>

        <h1 className="text-xl font-medium text-center text-gray-900 mb-6">
          Spacega xush kelibsiz
        </h1>

        <div className="flex border border-gray-200 rounded-lg overflow-hidden mb-4">
          <button
            onClick={() => setTab("student")}
            className={`flex-1 py-2.5 text-sm font-medium transition-colors ${
              tab === "student"
                ? "bg-white text-gray-900"
                : "bg-gray-50 text-gray-400"
            }`}
          >
            Student
          </button>
          <button
            onClick={() => setTab("parent")}
            className={`flex-1 py-2.5 text-sm font-medium transition-colors ${
              tab === "parent"
                ? "bg-white text-gray-900"
                : "bg-gray-50 text-gray-400"
            }`}
          >
            Ota-ona
          </button>
        </div>

        <input
          type="text"
          placeholder="Modme ID"
          value={modmeId}
          onChange={(e) => {
            setModmeId(e.target.value);
            setError("");
          }}
          className="w-full border border-gray-200 rounded-lg px-4 py-3 text-sm mb-3 focus:outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100 transition"
        />

        <input
          type="password"
          placeholder="Parol"
          value={parol}
          onChange={(e) => {
            setParol(e.target.value);
            setError("");
          }}
          onKeyDown={(e) => e.key === "Enter" && handleLogin()}
          className="w-full border border-gray-200 rounded-lg px-4 py-3 text-sm mb-4 focus:outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100 transition"
        />

        {error && (
          <p className="text-red-500 text-xs text-center mb-3">{error}</p>
        )}

        <button
          onClick={handleLogin}
          className="w-full bg-orange-300 hover:bg-orange-400 active:scale-95 text-white font-medium py-3 rounded-lg text-sm transition-all"
        >
          Kirish
        </button>

        <p className="text-center text-sm text-gray-500 mt-5">
          Akkauntga ega emasmisiz?{" "}
          <span className="text-red-400 cursor-pointer hover:underline">
            Ro'yhatdan o'tish
          </span>
        </p>
      </div>
    </div>
  );
};

export default Login;