import { useState } from "react";
import { useTheme, ThemeColor, BackgroundOption, backgrounds, themeColors } from "@/contexts/ThemeContext";

import bgHearts from "@/assets/pixel-bg.png";
import bgHeartBlur from "@/assets/bg-heart-blur.png";
import bgStars from "@/assets/bg-stars.png";
import bgClouds from "@/assets/bg-clouds.png";
import bgFruits from "@/assets/bg-fruits.png";
import bgForest from "@/assets/bg-forest.png";
import bgCity from "@/assets/bg-city.png";
import bgMeadow from "@/assets/bg-meadow.png";
import bgLake from "@/assets/bg-lake.png";

const bgPreviews: Record<BackgroundOption, string> = {
  hearts: bgHearts,
  "heart-blur": bgHeartBlur,
  stars: bgStars,
  clouds: bgClouds,
  fruits: bgFruits,
  forest: bgForest,
  city: bgCity,
  meadow: bgMeadow,
  lake: bgLake,
};

const bgLabels: Record<BackgroundOption, string> = {
  hearts: "pixel hearts",
  "heart-blur": "dreamy",
  stars: "starry",
  clouds: "rainbow",
  fruits: "berries",
  forest: "forest",
  city: "city",
  meadow: "meadow",
  lake: "lake",
};

const colorLabels: Record<ThemeColor, string> = {
  pink: "sakura pink",
  lavender: "lavender dream",
  mint: "minty fresh",
  peach: "peachy",
  sky: "sky blue",
};

const colorSwatches: Record<ThemeColor, string> = {
  pink: "hsl(340, 60%, 72%)",
  lavender: "hsl(270, 50%, 75%)",
  mint: "hsl(160, 45%, 70%)",
  peach: "hsl(20, 70%, 78%)",
  sky: "hsl(200, 55%, 72%)",
};

const nonTiledBgs: BackgroundOption[] = ["heart-blur", "forest", "city", "meadow", "lake"];

const SettingsPanel = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { themeColor, setThemeColor, background, setBackground } = useTheme();

  return (
    <>
      {/* Settings toggle button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed top-4 right-4 z-50 pixel-btn bg-card text-foreground font-pixel text-[8px] px-3 py-2"
        aria-label="Open settings"
      >
        settings
      </button>

      {/* Settings panel */}
      {isOpen && (
        <div className="fixed inset-0 z-40 flex items-center justify-center p-4">
          {/* Backdrop */}
          <div
            className="absolute inset-0 bg-foreground/20"
            onClick={() => setIsOpen(false)}
          />

          {/* Panel */}
          <div className="pixel-card bg-card p-6 relative z-50 max-w-md w-full max-h-[80vh] overflow-y-auto">
            <div className="flex justify-between items-center mb-6">
              <h2 className="font-pixel text-xs text-foreground">customize</h2>
              <button
                onClick={() => setIsOpen(false)}
                className="font-pixel text-[10px] text-muted-foreground hover:text-foreground"
              >
                x
              </button>
            </div>

            {/* Theme colors */}
            <div className="mb-6">
              <h3 className="font-pixel text-[8px] text-muted-foreground mb-3">
                color theme
              </h3>
              <div className="grid grid-cols-5 gap-2">
                {(Object.keys(themeColors) as ThemeColor[]).map((color) => (
                  <button
                    key={color}
                    onClick={() => setThemeColor(color)}
                    className={`flex flex-col items-center gap-1 p-2 transition-all ${
                      themeColor === color ? "pixel-border" : ""
                    }`}
                    title={colorLabels[color]}
                  >
                    <div
                      className="w-8 h-8 border-2 border-foreground"
                      style={{ backgroundColor: colorSwatches[color] }}
                    />
                    <span className="font-pixel-body text-xs text-foreground">
                      {color}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Backgrounds */}
            <div>
              <h3 className="font-pixel text-[8px] text-muted-foreground mb-3">
                background
              </h3>
              <div className="grid grid-cols-3 gap-3">
                {(Object.keys(backgrounds) as BackgroundOption[]).map((bg) => (
                  <button
                    key={bg}
                    onClick={() => setBackground(bg)}
                    className={`flex flex-col items-center gap-1 p-2 transition-all ${
                      background === bg ? "pixel-border" : ""
                    }`}
                  >
                    <div
                      className="w-14 h-10 border-2 border-foreground bg-cover bg-center"
                      style={{ 
                        backgroundImage: `url(${bgPreviews[bg]})`,
                        backgroundSize: nonTiledBgs.includes(bg) ? "cover" : "32px 32px",
                      }}
                    />
                    <span className="font-pixel-body text-[10px] text-foreground text-center leading-tight">
                      {bgLabels[bg]}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default SettingsPanel;
