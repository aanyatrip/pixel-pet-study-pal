import { useTimer } from "@/hooks/useTimer";
import { useMotivationalMessage } from "@/hooks/useMotivationalMessage";
import { PixelStar, PixelHeart } from "@/components/PixelCharacters";
import { PixelCatAnimated, PixelBunnyAnimated } from "@/components/AnimatedCharacters";
import { useTheme } from "@/contexts/ThemeContext";
import SettingsPanel from "@/components/SettingsPanel";
import TodoList from "@/components/TodoList";
import AmbientSounds from "@/components/AmbientSounds";
 
const Index = () => {
  const { minutes, seconds, isRunning, sessionType, sessionsCompleted, toggle, reset, switchMode } = useTimer();
  const message = useMotivationalMessage(sessionType, sessionsCompleted);
  const { backgroundImage, isTiled } = useTheme();
 
  const formatTime = (n: number) => String(n).padStart(2, "0");
 
  return (
    <div
      className="min-h-screen flex flex-col items-center justify-center relative overflow-hidden"
      style={{
        backgroundImage: `url(${backgroundImage})`,
        backgroundSize: isTiled ? "256px 256px" : "cover",
        backgroundPosition: "center",
        backgroundRepeat: isTiled ? "repeat" : "no-repeat",
      }}
    >
      {/* Hidden lofi music player */}
      <iframe
        src="https://www.youtube.com/embed/FCWb_G2F6ow?autoplay=1&mute=0"
        allow="autoplay; encrypted-media"
        style={{ display: "none", width: 0, height: 0, border: "none" }}
        title="lofi music"
      />
 
      <SettingsPanel />
      <TodoList />
      <AmbientSounds />
 
      {/* Floating decorations */}
      <div className="absolute top-8 left-12 float-animation">
        <PixelStar />
      </div>
      <div className="absolute top-20 right-16 float-animation-delay">
        <PixelHeart />
      </div>
      <div className="absolute bottom-24 left-20 float-animation-delay">
        <PixelStar />
      </div>
      <div className="absolute bottom-16 right-24 float-animation sparkle">
        <PixelHeart />
      </div>
      <div className="absolute top-12 left-1/3 sparkle" style={{ animationDelay: "0.7s" }}>
        <PixelStar />
      </div>
      <div className="absolute bottom-32 right-1/3 float-animation">
        <PixelHeart />
      </div>
 
      {/* Title */}
      <h1 className="font-pixel text-foreground text-sm md:text-base mb-8 tracking-wider text-center px-4 drop-shadow-lg">
        {sessionType === "study" ? "~ study time ~" : "~ break time ~"}
      </h1>
 
      {/* Main timer card */}
      <div className="pixel-card p-8 md:p-12 flex flex-col items-center gap-6 bg-card/95 backdrop-blur-sm relative z-10 mx-4 max-w-md w-full">
        {/* Characters flanking timer */}
        <div className="flex items-end gap-6 md:gap-10 w-full justify-center">
          <div className="bounce-soft">
            <PixelCatAnimated />
          </div>
 
          {/* Timer display */}
          <div className="flex flex-col items-center gap-2">
            <div className="font-pixel text-3xl md:text-5xl text-foreground tracking-widest tabular-nums">
              {formatTime(minutes)}:{formatTime(seconds)}
            </div>
          </div>
 
          <div className="bounce-soft" style={{ animationDelay: "1s" }}>
            <PixelBunnyAnimated />
          </div>
        </div>
 
        {/* Motivational message */}
        <p className="font-pixel-body text-xl md:text-2xl text-muted-foreground text-center leading-relaxed">
          {message}
        </p>
 
        {/* Controls */}
        <div className="flex gap-3 flex-wrap justify-center">
          <button
            onClick={toggle}
            className="pixel-btn bg-primary text-primary-foreground font-pixel text-[10px] px-5 py-3"
          >
            {isRunning ? "pause" : "start"}
          </button>
          <button
            onClick={reset}
            className="pixel-btn bg-secondary text-secondary-foreground font-pixel text-[10px] px-5 py-3"
          >
            reset
          </button>
          <button
            onClick={switchMode}
            className="pixel-btn bg-accent text-accent-foreground font-pixel text-[10px] px-5 py-3"
          >
            {sessionType === "study" ? "break" : "study"}
          </button>
        </div>
 
        {/* Session counter */}
        <div className="flex items-center gap-2 mt-2">
          <span className="font-pixel-body text-lg text-muted-foreground">sessions:</span>
          <div className="flex gap-1">
            {Array.from({ length: Math.min(sessionsCompleted, 8) }).map((_, i) => (
              <PixelHeart key={i} className="sparkle" />
            ))}
            {sessionsCompleted === 0 && (
              <span className="font-pixel-body text-lg text-muted-foreground">none yet~</span>
            )}
          </div>
        </div>
      </div>
 
 
    </div>
  );
};
 
export default Index;
