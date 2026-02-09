import { useMemo } from "react";

const studyMessages = [
  "you're doing amazing, keep going~",
  "so proud of you for studying!!",
  "one step at a time, you got this~",
  "your hard work will pay off~",
  "stay focused, little star~",
  "believe in yourself always~",
  "every minute counts, keep it up~",
  "you are doing so so well~",
  "the cutest scholar around~",
  "your brain is sparkling today~",
];

const breakMessages = [
  "time to rest, you earned it~",
  "take a deep breath, cutie~",
  "stretch and drink some water~",
  "rest is part of the journey~",
  "recharge your sparkle~",
  "close your eyes for a moment~",
  "you did so well, now relax~",
  "a little rest goes a long way~",
];

const completedMessages = [
  "another session done, so proud~",
  "look at you go, superstar~",
  "you are unstoppable~",
  "that was beautiful work~",
];

export const useMotivationalMessage = (sessionType: "study" | "break", sessionsCompleted: number) => {
  return useMemo(() => {
    if (sessionsCompleted > 0 && sessionType === "break") {
      return completedMessages[sessionsCompleted % completedMessages.length];
    }
    const msgs = sessionType === "study" ? studyMessages : breakMessages;
    return msgs[Math.floor(Math.random() * msgs.length)];
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sessionType, sessionsCompleted]);
};
