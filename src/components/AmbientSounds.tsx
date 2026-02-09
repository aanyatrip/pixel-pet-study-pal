import { useState, useRef, useEffect } from "react";

type SoundType = "rain" | "fire" | "lofi" | "birds";

const sounds: Record<SoundType, { label: string; url: string }> = {
  rain: {
    label: "rain",
    url: "https://assets.mixkit.co/active_storage/sfx/1253/1253-preview.mp3",
  },
  fire: {
    label: "fire",
    url: "https://assets.mixkit.co/active_storage/sfx/2503/2503-preview.mp3",
  },
  lofi: {
    label: "lofi",
    url: "https://assets.mixkit.co/active_storage/sfx/140/140-preview.mp3",
  },
  birds: {
    label: "birds",
    url: "https://assets.mixkit.co/active_storage/sfx/2434/2434-preview.mp3",
  },
};

const SoundIcon = ({ type, isPlaying }: { type: SoundType; isPlaying: boolean }) => {
  const icons: Record<SoundType, React.ReactNode> = {
    rain: (
      <svg width="16" height="16" viewBox="0 0 8 8" style={{ imageRendering: "pixelated" }}>
        <rect x="1" y="1" width="2" height="2" fill={isPlaying ? "hsl(200, 70%, 60%)" : "currentColor"} />
        <rect x="4" y="3" width="2" height="2" fill={isPlaying ? "hsl(200, 70%, 60%)" : "currentColor"} />
        <rect x="2" y="5" width="2" height="2" fill={isPlaying ? "hsl(200, 70%, 60%)" : "currentColor"} />
        <rect x="5" y="6" width="2" height="2" fill={isPlaying ? "hsl(200, 70%, 60%)" : "currentColor"} />
      </svg>
    ),
    fire: (
      <svg width="16" height="16" viewBox="0 0 8 8" style={{ imageRendering: "pixelated" }}>
        <rect x="3" y="0" width="2" height="2" fill={isPlaying ? "hsl(30, 90%, 55%)" : "currentColor"} />
        <rect x="2" y="2" width="4" height="2" fill={isPlaying ? "hsl(20, 90%, 50%)" : "currentColor"} />
        <rect x="1" y="4" width="6" height="2" fill={isPlaying ? "hsl(10, 90%, 50%)" : "currentColor"} />
        <rect x="2" y="6" width="4" height="2" fill={isPlaying ? "hsl(0, 80%, 45%)" : "currentColor"} />
      </svg>
    ),
    lofi: (
      <svg width="16" height="16" viewBox="0 0 8 8" style={{ imageRendering: "pixelated" }}>
        <rect x="1" y="3" width="2" height="3" fill={isPlaying ? "hsl(270, 60%, 65%)" : "currentColor"} />
        <rect x="3" y="2" width="2" height="4" fill={isPlaying ? "hsl(270, 60%, 65%)" : "currentColor"} />
        <rect x="5" y="1" width="2" height="5" fill={isPlaying ? "hsl(270, 60%, 65%)" : "currentColor"} />
      </svg>
    ),
    birds: (
      <svg width="16" height="16" viewBox="0 0 8 8" style={{ imageRendering: "pixelated" }}>
        <rect x="0" y="2" width="2" height="1" fill={isPlaying ? "hsl(160, 50%, 50%)" : "currentColor"} />
        <rect x="2" y="3" width="2" height="1" fill={isPlaying ? "hsl(160, 50%, 50%)" : "currentColor"} />
        <rect x="4" y="2" width="2" height="1" fill={isPlaying ? "hsl(160, 50%, 50%)" : "currentColor"} />
        <rect x="6" y="3" width="2" height="1" fill={isPlaying ? "hsl(160, 50%, 50%)" : "currentColor"} />
      </svg>
    ),
  };
  return <>{icons[type]}</>;
};

const AmbientSounds = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [playing, setPlaying] = useState<Record<SoundType, boolean>>({
    rain: false,
    fire: false,
    lofi: false,
    birds: false,
  });
  const [volumes, setVolumes] = useState<Record<SoundType, number>>({
    rain: 0.5,
    fire: 0.5,
    lofi: 0.5,
    birds: 0.5,
  });

  const audioRefs = useRef<Record<SoundType, HTMLAudioElement | null>>({
    rain: null,
    fire: null,
    lofi: null,
    birds: null,
  });

  useEffect(() => {
    // Create audio elements
    (Object.keys(sounds) as SoundType[]).forEach((type) => {
      const audio = new Audio(sounds[type].url);
      audio.loop = true;
      audio.volume = volumes[type];
      audioRefs.current[type] = audio;
    });

    return () => {
      (Object.keys(audioRefs.current) as SoundType[]).forEach((type) => {
        audioRefs.current[type]?.pause();
      });
    };
  }, []);

  const toggleSound = (type: SoundType) => {
    const audio = audioRefs.current[type];
    if (!audio) return;

    if (playing[type]) {
      audio.pause();
    } else {
      audio.play();
    }
    setPlaying((p) => ({ ...p, [type]: !p[type] }));
  };

  const updateVolume = (type: SoundType, volume: number) => {
    setVolumes((v) => ({ ...v, [type]: volume }));
    const audio = audioRefs.current[type];
    if (audio) audio.volume = volume;
  };

  const anyPlaying = Object.values(playing).some((p) => p);

  return (
    <>
      {/* Toggle button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`fixed bottom-4 left-4 z-50 pixel-btn bg-card text-foreground font-pixel text-[8px] px-3 py-2 ${
          anyPlaying ? "animate-pulse" : ""
        }`}
      >
        sounds
      </button>

      {/* Panel */}
      {isOpen && (
        <div className="fixed left-4 bottom-14 z-40 pixel-card bg-card p-4 w-48">
          <div className="flex justify-between items-center mb-3">
            <h3 className="font-pixel text-[10px] text-foreground">ambient</h3>
            <button
              onClick={() => setIsOpen(false)}
              className="font-pixel text-[10px] text-muted-foreground hover:text-foreground"
            >
              x
            </button>
          </div>

          <div className="space-y-3">
            {(Object.keys(sounds) as SoundType[]).map((type) => (
              <div key={type} className="flex items-center gap-2">
                <button
                  onClick={() => toggleSound(type)}
                  className={`pixel-btn p-1.5 ${
                    playing[type] ? "bg-primary text-primary-foreground" : "bg-muted text-foreground"
                  }`}
                >
                  <SoundIcon type={type} isPlaying={playing[type]} />
                </button>
                <span className="font-pixel-body text-xs text-foreground w-10">
                  {sounds[type].label}
                </span>
                <input
                  type="range"
                  min="0"
                  max="1"
                  step="0.1"
                  value={volumes[type]}
                  onChange={(e) => updateVolume(type, parseFloat(e.target.value))}
                  className="flex-1 h-2 accent-primary"
                />
              </div>
            ))}
          </div>
        </div>
      )}
    </>
  );
};

export default AmbientSounds;
