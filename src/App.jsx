import { useState } from "react";
import Planner from "./components/Planner";
import FocusRoom from "./components/FocusRoom";
import Dashboard from "./components/Dashboard";
import "./App.css";

export default function App() {
  const [tab, setTab] = useState("planner");

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand">Study Sphere</div>

        <div className="tab-list">
          <button
            onClick={() => setTab("planner")}
            className={`tab-btn ${tab === "planner" ? "active" : ""}`}
          >
            📝 Planner
          </button>

          <button
            onClick={() => setTab("focus")}
            className={`tab-btn ${tab === "focus" ? "active" : ""}`}
          >
            ⏱ Focus Room
          </button>

          <button
            onClick={() => setTab("dashboard")}
            className={`tab-btn ${tab === "dashboard" ? "active" : ""}`}
          >
            📊 Analytics
          </button>
        </div>
      </aside>

      <main className="content">
        {tab === "planner" && <Planner />}
        {tab === "focus" && <FocusRoom />}
        {tab === "dashboard" && <Dashboard />}
      </main>
    </div>
  );
}