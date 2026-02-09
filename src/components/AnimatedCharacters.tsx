import { useState, useEffect } from "react";

const catMessages = [
  "you can do it~",
  "stay pawsitive~",
  "almost there~",
  "so proud of u~",
  "keep going~",
  "believe in urself~",
  "ur doing great~",
  "take ur time~",
  "one step at a time~",
];

const bunnyMessages = [
  "hop to it~",
  "ur amazing~",
  "dont give up~",
  "u got this~",
  "stay focused~",
  "almost done~",
  "keep shining~",
  "ur the best~",
  "study hard~",
];

const actions = ["idle", "happy", "sleepy", "love"] as const;
type Action = (typeof actions)[number];

const PixelCatAnimated = ({ className = "" }: { className?: string }) => {
  const [action, setAction] = useState<Action>("idle");
  const [message, setMessage] = useState<string | null>(null);

  useEffect(() => {
    const interval = setInterval(() => {
      // Random chance to show message or change action
      const rand = Math.random();
      if (rand < 0.3) {
        setMessage(catMessages[Math.floor(Math.random() * catMessages.length)]);
        setTimeout(() => setMessage(null), 4000);
      } else if (rand < 0.5) {
        const newAction = actions[Math.floor(Math.random() * actions.length)];
        setAction(newAction);
        setTimeout(() => setAction("idle"), 3000);
      }
    }, 6000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className={`relative ${className}`}>
      {/* Speech bubble */}
      {message && (
        <div className="absolute -top-14 left-1/2 -translate-x-1/2 pixel-card bg-card px-3 py-2 whitespace-nowrap z-20">
          <p className="font-pixel-body text-sm text-foreground">{message}</p>
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-full w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-border" />
        </div>
      )}

      <svg width="48" height="48" viewBox="0 0 16 16" style={{ imageRendering: "pixelated" }}>
        {/* Ears */}
        <rect x="2" y="1" width="2" height="2" fill="hsl(340, 60%, 72%)" />
        <rect x="12" y="1" width="2" height="2" fill="hsl(340, 60%, 72%)" />
        {/* Head */}
        <rect x="3" y="3" width="10" height="8" fill="hsl(340, 60%, 85%)" />
        <rect x="2" y="4" width="1" height="6" fill="hsl(340, 60%, 85%)" />
        <rect x="13" y="4" width="1" height="6" fill="hsl(340, 60%, 85%)" />
        {/* Eyes - change based on action */}
        {action === "sleepy" ? (
          <>
            <rect x="5" y="6" width="2" height="1" fill="hsl(330, 40%, 25%)" />
            <rect x="9" y="6" width="2" height="1" fill="hsl(330, 40%, 25%)" />
          </>
        ) : action === "happy" ? (
          <>
            <rect x="5" y="5" width="2" height="1" fill="hsl(330, 40%, 25%)" />
            <rect x="5" y="6" width="1" height="1" fill="hsl(330, 40%, 25%)" />
            <rect x="9" y="5" width="2" height="1" fill="hsl(330, 40%, 25%)" />
            <rect x="10" y="6" width="1" height="1" fill="hsl(330, 40%, 25%)" />
          </>
        ) : (
          <>
            <rect x="5" y="5" width="2" height="2" fill="hsl(330, 40%, 25%)" />
            <rect x="9" y="5" width="2" height="2" fill="hsl(330, 40%, 25%)" />
            <rect x="5" y="5" width="1" height="1" fill="white" />
            <rect x="9" y="5" width="1" height="1" fill="white" />
          </>
        )}
        {/* Hearts for love action */}
        {action === "love" && (
          <>
            <rect x="0" y="2" width="1" height="1" fill="hsl(340, 70%, 65%)" />
            <rect x="1" y="1" width="1" height="1" fill="hsl(340, 70%, 65%)" />
            <rect x="14" y="2" width="1" height="1" fill="hsl(340, 70%, 65%)" />
            <rect x="15" y="1" width="1" height="1" fill="hsl(340, 70%, 65%)" />
          </>
        )}
        {/* Blush */}
        <rect x="3" y="7" width="2" height="1" fill="hsl(340, 70%, 78%)" />
        <rect x="11" y="7" width="2" height="1" fill="hsl(340, 70%, 78%)" />
        {/* Nose */}
        <rect x="7" y="7" width="2" height="1" fill="hsl(340, 60%, 65%)" />
        {/* Mouth */}
        <rect x="6" y="8" width="1" height="1" fill="hsl(330, 40%, 25%)" />
        <rect x="9" y="8" width="1" height="1" fill="hsl(330, 40%, 25%)" />
        <rect x="7" y="9" width="2" height="1" fill="hsl(330, 40%, 25%)" />
        {/* Body */}
        <rect x="4" y="11" width="8" height="4" fill="hsl(340, 60%, 85%)" />
        {/* Feet */}
        <rect x="4" y="15" width="2" height="1" fill="hsl(340, 60%, 72%)" />
        <rect x="10" y="15" width="2" height="1" fill="hsl(340, 60%, 72%)" />
      </svg>
    </div>
  );
};

const PixelBunnyAnimated = ({ className = "" }: { className?: string }) => {
  const [action, setAction] = useState<Action>("idle");
  const [message, setMessage] = useState<string | null>(null);

  useEffect(() => {
    const interval = setInterval(() => {
      const rand = Math.random();
      if (rand < 0.3) {
        setMessage(bunnyMessages[Math.floor(Math.random() * bunnyMessages.length)]);
        setTimeout(() => setMessage(null), 4000);
      } else if (rand < 0.5) {
        const newAction = actions[Math.floor(Math.random() * actions.length)];
        setAction(newAction);
        setTimeout(() => setAction("idle"), 3000);
      }
    }, 7000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className={`relative ${className}`}>
      {/* Speech bubble */}
      {message && (
        <div className="absolute -top-14 left-1/2 -translate-x-1/2 pixel-card bg-card px-3 py-2 whitespace-nowrap z-20">
          <p className="font-pixel-body text-sm text-foreground">{message}</p>
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-full w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-border" />
        </div>
      )}

      <svg width="48" height="48" viewBox="0 0 16 16" style={{ imageRendering: "pixelated" }}>
        {/* Ears */}
        <rect x="4" y="0" width="2" height="4" fill="hsl(270, 40%, 82%)" />
        <rect x="10" y="0" width="2" height="4" fill="hsl(270, 40%, 82%)" />
        <rect x="5" y="1" width="1" height="2" fill="hsl(340, 60%, 80%)" />
        <rect x="11" y="1" width="1" height="2" fill="hsl(340, 60%, 80%)" />
        {/* Head */}
        <rect x="3" y="4" width="10" height="7" fill="hsl(270, 40%, 90%)" />
        <rect x="2" y="5" width="1" height="5" fill="hsl(270, 40%, 90%)" />
        <rect x="13" y="5" width="1" height="5" fill="hsl(270, 40%, 90%)" />
        {/* Eyes - change based on action */}
        {action === "sleepy" ? (
          <>
            <rect x="5" y="7" width="2" height="1" fill="hsl(330, 40%, 25%)" />
            <rect x="9" y="7" width="2" height="1" fill="hsl(330, 40%, 25%)" />
          </>
        ) : action === "happy" ? (
          <>
            <rect x="5" y="6" width="2" height="1" fill="hsl(330, 40%, 25%)" />
            <rect x="5" y="7" width="1" height="1" fill="hsl(330, 40%, 25%)" />
            <rect x="9" y="6" width="2" height="1" fill="hsl(330, 40%, 25%)" />
            <rect x="10" y="7" width="1" height="1" fill="hsl(330, 40%, 25%)" />
          </>
        ) : (
          <>
            <rect x="5" y="6" width="2" height="2" fill="hsl(330, 40%, 25%)" />
            <rect x="9" y="6" width="2" height="2" fill="hsl(330, 40%, 25%)" />
            <rect x="5" y="6" width="1" height="1" fill="white" />
            <rect x="9" y="6" width="1" height="1" fill="white" />
          </>
        )}
        {/* Hearts for love action */}
        {action === "love" && (
          <>
            <rect x="0" y="3" width="1" height="1" fill="hsl(340, 70%, 65%)" />
            <rect x="1" y="2" width="1" height="1" fill="hsl(340, 70%, 65%)" />
            <rect x="14" y="3" width="1" height="1" fill="hsl(340, 70%, 65%)" />
            <rect x="15" y="2" width="1" height="1" fill="hsl(340, 70%, 65%)" />
          </>
        )}
        {/* Blush */}
        <rect x="3" y="8" width="2" height="1" fill="hsl(340, 70%, 80%)" />
        <rect x="11" y="8" width="2" height="1" fill="hsl(340, 70%, 80%)" />
        {/* Nose + mouth */}
        <rect x="7" y="8" width="2" height="1" fill="hsl(340, 60%, 70%)" />
        <rect x="7" y="9" width="1" height="1" fill="hsl(330, 40%, 25%)" />
        {/* Body */}
        <rect x="4" y="11" width="8" height="4" fill="hsl(270, 40%, 90%)" />
        <rect x="5" y="15" width="2" height="1" fill="hsl(270, 40%, 75%)" />
        <rect x="9" y="15" width="2" height="1" fill="hsl(270, 40%, 75%)" />
      </svg>
    </div>
  );
};

export { PixelCatAnimated, PixelBunnyAnimated };
