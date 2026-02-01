import useLocalStorage from "../hooks/useLocalStorage";
import { useEffect } from "react";

export default function Dashboard() {
  const [tasks] = useLocalStorage("tasks", []);
  const [sessions] = useLocalStorage("sessions", {
    focus: 0,
    break: 0,
  });

  // Aggregate subject-wise minutes
  const subjectMap = {};
  tasks.forEach((t) => {
    subjectMap[t.subject] =
      (subjectMap[t.subject] || 0) + t.minutes;
  });

  const total = sessions.focus + sessions.break;
  const efficiency =
    total === 0 ? 0 : Math.round((sessions.focus / total) * 100);

  const efficiencyColor =
    efficiency >= 70
      ? "text-green-400"
      : efficiency >= 40
      ? "text-yellow-400"
      : "text-red-400";

  // ---------- GOOGLE PIE CHART ----------
  useEffect(() => {
    if (!window.google || Object.keys(subjectMap).length === 0) return;

    window.google.charts.load("current", { packages: ["corechart"] });
    window.google.charts.setOnLoadCallback(() => {
      const data = new window.google.visualization.DataTable();
      data.addColumn("string", "Subject");
      data.addColumn("number", "Minutes");

      Object.entries(subjectMap).forEach(([sub, min]) => {
        data.addRow([sub, min]);
      });

      const chart = new window.google.visualization.PieChart(
        document.getElementById("subjectPieChart")
      );

      chart.draw(data, {
        backgroundColor: "transparent",
        legend: { textStyle: { color: "white" } },
        chartArea: { width: "90%", height: "80%" },
      });
    });
  }, [tasks]);

  return (
    <div className="space-y-10">
      <h2 className="text-3xl font-bold">📊 Analytics Dashboard</h2>

      {/* KPI CARDS */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-slate-900 p-6 rounded-xl border border-slate-700">
          <p className="text-slate-400 text-sm">Focus Efficiency</p>
          <p className={`text-4xl font-bold ${efficiencyColor}`}>
            {efficiency}%
          </p>
          <p className="text-xs text-slate-500 mt-2">
            Focus ÷ (Focus + Break)
          </p>
        </div>

        <div className="bg-slate-900 p-6 rounded-xl border border-slate-700">
          <p className="text-slate-400 text-sm">Total Focus</p>
          <p className="text-3xl font-bold text-cyan-400">
            {Math.round(sessions.focus / 60)} min
          </p>
        </div>

        <div className="bg-slate-900 p-6 rounded-xl border border-slate-700">
          <p className="text-slate-400 text-sm">Total Break</p>
          <p className="text-3xl font-bold text-red-400">
            {Math.round(sessions.break / 60)} min
          </p>
        </div>
      </div>

      {/* PIE CHART */}
      <div className="bg-slate-900 p-6 rounded-xl border border-slate-700">
        <h3 className="text-xl font-semibold mb-4">
          🥧 Study Time Distribution
        </h3>

        {Object.keys(subjectMap).length === 0 ? (
          <p className="text-slate-400">
            Add tasks in Planner to see analytics
          </p>
        ) : (
          <div
            id="subjectPieChart"
            className="w-full h-[300px]"
          />
        )}
      </div>
    </div>
  );
}