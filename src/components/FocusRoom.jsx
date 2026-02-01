import { useEffect, useState } from "react";
import useLocalStorage from "../hooks/useLocalStorage";

const FOCUS_TIME = 25 * 60; // 25 minutes
const BREAK_TIME = 5 * 60; // 5 minutes

export default function FocusRoom() {
  const [secondsLeft, setSecondsLeft] = useState(FOCUS_TIME);
  const [isRunning, setIsRunning] = useState(false);
  const [isFocus, setIsFocus] = useState(true);

  const [sessions, setSessions] = useLocalStorage("sessions", {
    focus: 0,
    break: 0,
  });

  useEffect(() => {
    if (!isRunning) return;

    const timer = setInterval(() => {
      setSecondsLeft((s) => s - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [isRunning]);

  useEffect(() => {
    if (secondsLeft >= 0) return;

    if (isFocus) {
      setSessions((prev) => ({
        ...prev,
        focus: prev.focus + FOCUS_TIME,
      }));
      setSecondsLeft(BREAK_TIME);
    } else {
      setSessions((prev) => ({
        ...prev,
        break: prev.break + BREAK_TIME,
      }));
      setSecondsLeft(FOCUS_TIME);
    }

    setIsFocus(!isFocus);
  }, [secondsLeft, isFocus, setSessions]);

  const minutes = Math.floor(secondsLeft / 60);
  const seconds = secondsLeft % 60;

  return (
    <div className="focus-room">
      <h2 className="text-2xl font-bold mb-4">
        Focus Room {isFocus ? "🎯" : "☕"}
      </h2>

      <div className="text-6xl font-mono mb-6 timer-display">
        {String(minutes).padStart(2, "0")}:
        {String(seconds).padStart(2, "0")}
      </div>

      <div className="space-x-4 focus-actions">
        <button
          onClick={() => setIsRunning(true)}
          className="px-4 py-2 bg-green-500 text-black rounded"
        >
          Start
        </button>

        <button
          onClick={() => setIsRunning(false)}
          className="px-4 py-2 bg-yellow-500 text-black rounded"
        >
          Pause
        </button>

        <button
          onClick={() => {
            setIsRunning(false);
            setIsFocus(true);
            setSecondsLeft(FOCUS_TIME);
          }}
          className="px-4 py-2 bg-red-500 text-black rounded"
        >
          Reset
        </button>
      </div>

      <div className="mt-6 text-slate-400">
        <p>Total Focus Time: {sessions.focus / 60} min</p>
        <p>Total Break Time: {sessions.break / 60} min</p>
      </div>
    </div>
  );
}