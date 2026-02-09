const PixelCat = ({ className = "" }: { className?: string }) => (
  <svg width="48" height="48" viewBox="0 0 16 16" className={className} style={{ imageRendering: "pixelated" }}>
    {/* Ears */}
    <rect x="2" y="1" width="2" height="2" fill="hsl(340, 60%, 72%)" />
    <rect x="12" y="1" width="2" height="2" fill="hsl(340, 60%, 72%)" />
    {/* Head */}
    <rect x="3" y="3" width="10" height="8" fill="hsl(340, 60%, 85%)" />
    <rect x="2" y="4" width="1" height="6" fill="hsl(340, 60%, 85%)" />
    <rect x="13" y="4" width="1" height="6" fill="hsl(340, 60%, 85%)" />
    {/* Eyes */}
    <rect x="5" y="5" width="2" height="2" fill="hsl(330, 40%, 25%)" />
    <rect x="9" y="5" width="2" height="2" fill="hsl(330, 40%, 25%)" />
    {/* Eye shine */}
    <rect x="5" y="5" width="1" height="1" fill="white" />
    <rect x="9" y="5" width="1" height="1" fill="white" />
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
);

const PixelBunny = ({ className = "" }: { className?: string }) => (
  <svg width="48" height="48" viewBox="0 0 16 16" className={className} style={{ imageRendering: "pixelated" }}>
    {/* Ears */}
    <rect x="4" y="0" width="2" height="4" fill="hsl(270, 40%, 82%)" />
    <rect x="10" y="0" width="2" height="4" fill="hsl(270, 40%, 82%)" />
    <rect x="5" y="1" width="1" height="2" fill="hsl(340, 60%, 80%)" />
    <rect x="11" y="1" width="1" height="2" fill="hsl(340, 60%, 80%)" />
    {/* Head */}
    <rect x="3" y="4" width="10" height="7" fill="hsl(270, 40%, 90%)" />
    <rect x="2" y="5" width="1" height="5" fill="hsl(270, 40%, 90%)" />
    <rect x="13" y="5" width="1" height="5" fill="hsl(270, 40%, 90%)" />
    {/* Eyes */}
    <rect x="5" y="6" width="2" height="2" fill="hsl(330, 40%, 25%)" />
    <rect x="9" y="6" width="2" height="2" fill="hsl(330, 40%, 25%)" />
    <rect x="5" y="6" width="1" height="1" fill="white" />
    <rect x="9" y="6" width="1" height="1" fill="white" />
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
);

const PixelStar = ({ className = "" }: { className?: string }) => (
  <svg width="24" height="24" viewBox="0 0 8 8" className={className} style={{ imageRendering: "pixelated" }}>
    <rect x="3" y="0" width="2" height="1" fill="hsl(40, 80%, 70%)" />
    <rect x="3" y="1" width="2" height="1" fill="hsl(40, 80%, 75%)" />
    <rect x="0" y="2" width="8" height="2" fill="hsl(40, 80%, 75%)" />
    <rect x="1" y="4" width="6" height="1" fill="hsl(40, 80%, 70%)" />
    <rect x="2" y="5" width="4" height="1" fill="hsl(40, 80%, 70%)" />
    <rect x="2" y="6" width="1" height="1" fill="hsl(40, 80%, 65%)" />
    <rect x="5" y="6" width="1" height="1" fill="hsl(40, 80%, 65%)" />
    <rect x="1" y="7" width="1" height="1" fill="hsl(40, 80%, 65%)" />
    <rect x="6" y="7" width="1" height="1" fill="hsl(40, 80%, 65%)" />
  </svg>
);

const PixelHeart = ({ className = "" }: { className?: string }) => (
  <svg width="20" height="20" viewBox="0 0 8 7" className={className} style={{ imageRendering: "pixelated" }}>
    <rect x="1" y="0" width="2" height="1" fill="hsl(340, 60%, 72%)" />
    <rect x="5" y="0" width="2" height="1" fill="hsl(340, 60%, 72%)" />
    <rect x="0" y="1" width="4" height="1" fill="hsl(340, 60%, 78%)" />
    <rect x="4" y="1" width="4" height="1" fill="hsl(340, 60%, 78%)" />
    <rect x="0" y="2" width="8" height="1" fill="hsl(340, 60%, 75%)" />
    <rect x="1" y="3" width="6" height="1" fill="hsl(340, 60%, 72%)" />
    <rect x="2" y="4" width="4" height="1" fill="hsl(340, 60%, 70%)" />
    <rect x="3" y="5" width="2" height="1" fill="hsl(340, 60%, 68%)" />
  </svg>
);

export { PixelCat, PixelBunny, PixelStar, PixelHeart };
