import { useState, useEffect, useCallback } from "react";

export const useTimer = (initialMinutes = 25) => {
  const [totalSeconds, setTotalSeconds] = useState(initialMinutes * 60);
  const [isRunning, setIsRunning] = useState(false);
  const [sessionType, setSessionType] = useState<"study" | "break">("study");
  const [sessionsCompleted, setSessionsCompleted] = useState(0);

  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;

  useEffect(() => {
    if (!isRunning || totalSeconds <= 0) {
      if (totalSeconds <= 0 && isRunning) {
        setIsRunning(false);
        if (sessionType === "study") {
          setSessionsCompleted((s) => s + 1);
          setSessionType("break");
          setTotalSeconds(5 * 60);
        } else {
          setSessionType("study");
          setTotalSeconds(25 * 60);
        }
      }
      return;
    }
    const interval = setInterval(() => setTotalSeconds((s) => s - 1), 1000);
    return () => clearInterval(interval);
  }, [isRunning, totalSeconds, sessionType]);

  const toggle = useCallback(() => setIsRunning((r) => !r), []);

  const reset = useCallback(() => {
    setIsRunning(false);
    setTotalSeconds(sessionType === "study" ? 25 * 60 : 5 * 60);
  }, [sessionType]);

  const switchMode = useCallback(() => {
    setIsRunning(false);
    if (sessionType === "study") {
      setSessionType("break");
      setTotalSeconds(5 * 60);
    } else {
      setSessionType("study");
      setTotalSeconds(25 * 60);
    }
  }, [sessionType]);

  return { minutes, seconds, isRunning, sessionType, sessionsCompleted, toggle, reset, switchMode };
};
