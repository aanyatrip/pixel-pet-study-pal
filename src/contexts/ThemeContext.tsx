import { createContext, useContext, useState, useEffect, ReactNode } from "react";

import bgHearts from "@/assets/pixel-bg.png";
import bgHeartBlur from "@/assets/bg-heart-blur.png";
import bgStars from "@/assets/bg-stars.png";
import bgClouds from "@/assets/bg-clouds.png";
import bgFruits from "@/assets/bg-fruits.png";
import bgForest from "@/assets/bg-forest.png";
import bgCity from "@/assets/bg-city.png";
import bgMeadow from "@/assets/bg-meadow.png";
import bgLake from "@/assets/bg-lake.png";

export type ThemeColor = "pink" | "lavender" | "mint" | "peach" | "sky";
export type BackgroundOption = "hearts" | "heart-blur" | "stars" | "clouds" | "fruits" | "forest" | "city" | "meadow" | "lake";

interface ThemeContextType {
  themeColor: ThemeColor;
  setThemeColor: (color: ThemeColor) => void;
  background: BackgroundOption;
  setBackground: (bg: BackgroundOption) => void;
  backgroundImage: string;
  isTiled: boolean;
}

const themeColors: Record<ThemeColor, { primary: string; secondary: string; accent: string }> = {
  pink: {
    primary: "340 60% 72%",
    secondary: "270 40% 85%",
    accent: "160 40% 80%",
  },
  lavender: {
    primary: "270 50% 75%",
    secondary: "300 40% 85%",
    accent: "200 50% 80%",
  },
  mint: {
    primary: "160 45% 70%",
    secondary: "180 40% 82%",
    accent: "340 50% 80%",
  },
  peach: {
    primary: "20 70% 78%",
    secondary: "40 60% 85%",
    accent: "340 50% 80%",
  },
  sky: {
    primary: "200 55% 72%",
    secondary: "220 45% 85%",
    accent: "340 50% 80%",
  },
};

const backgrounds: Record<BackgroundOption, { src: string; tiled: boolean }> = {
  hearts: { src: bgHearts, tiled: true },
  "heart-blur": { src: bgHeartBlur, tiled: false },
  stars: { src: bgStars, tiled: true },
  clouds: { src: bgClouds, tiled: true },
  fruits: { src: bgFruits, tiled: true },
  forest: { src: bgForest, tiled: false },
  city: { src: bgCity, tiled: false },
  meadow: { src: bgMeadow, tiled: false },
  lake: { src: bgLake, tiled: false },
};

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const ThemeProvider = ({ children }: { children: ReactNode }) => {
  const [themeColor, setThemeColor] = useState<ThemeColor>(() => {
    return (localStorage.getItem("kawaii-theme") as ThemeColor) || "pink";
  });
  const [background, setBackground] = useState<BackgroundOption>(() => {
    return (localStorage.getItem("kawaii-bg") as BackgroundOption) || "hearts";
  });

  useEffect(() => {
    const colors = themeColors[themeColor];
    document.documentElement.style.setProperty("--primary", colors.primary);
    document.documentElement.style.setProperty("--secondary", colors.secondary);
    document.documentElement.style.setProperty("--accent", colors.accent);
    document.documentElement.style.setProperty("--ring", colors.primary);
    localStorage.setItem("kawaii-theme", themeColor);
  }, [themeColor]);

  useEffect(() => {
    localStorage.setItem("kawaii-bg", background);
  }, [background]);

  const bgData = backgrounds[background];

  return (
    <ThemeContext.Provider
      value={{
        themeColor,
        setThemeColor,
        background,
        setBackground,
        backgroundImage: bgData.src,
        isTiled: bgData.tiled,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) throw new Error("useTheme must be used within ThemeProvider");
  return context;
};

export { backgrounds, themeColors };
