import { useState } from "react";
import useLocalStorage from "../hooks/useLocalStorage";

export default function Planner() {
  const [tasks, setTasks] = useLocalStorage("tasks", []);
  const [subject, setSubject] = useState("");
  const [title, setTitle] = useState("");
  const [minutes, setMinutes] = useState("");

  const addTask = () => {
    if (!subject || !title || !minutes) return;

    setTasks([
      ...tasks,
      {
        id: Date.now(),
        subject,
        title,
        minutes: Number(minutes),
      },
    ]);

    setSubject("");
    setTitle("");
    setMinutes("");
  };

  return (
    <div className="planner">
      <h2 className="text-2xl font-bold mb-4">Study Planner</h2>

      <div className="grid grid-cols-3 gap-4 mb-6 input-row">
        <input
          className="p-2 bg-slate-800 rounded"
          placeholder="Subject"
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
        />
        <input
          className="p-2 bg-slate-800 rounded"
          placeholder="Task"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <input
          className="p-2 bg-slate-800 rounded"
          placeholder="Minutes"
          type="number"
          value={minutes}
          onChange={(e) => setMinutes(e.target.value)}
        />
      </div>

      <button
        onClick={addTask}
        className="bg-cyan-500 text-black px-4 py-2 rounded font-semibold action-btn"
      >
        Add Task
      </button>

      {tasks.length > 0 && (
        <div className="overflow-x-auto mt-8 task-table">
          <table className="w-full border border-slate-700 rounded-lg overflow-hidden">
            <thead className="bg-slate-900">
              <tr>
                <th className="px-4 py-2 text-left text-slate-400">
                  Subject
                </th>
                <th className="px-4 py-2 text-left text-slate-400">
                  Task
                </th>
                <th className="px-4 py-2 text-right text-slate-400">
                  Minutes
                </th>
              </tr>
            </thead>

            <tbody>
              {tasks.map((t) => (
                <tr
                  key={t.id}
                  className="border-t border-slate-700 hover:bg-slate-800"
                >
                  <td className="px-4 py-2 font-medium">
                    {t.subject}
                  </td>
                  <td className="px-4 py-2 text-slate-300">
                    {t.title}
                  </td>
                  <td className="px-4 py-2 text-right text-cyan-400">
                    {t.minutes} min
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}