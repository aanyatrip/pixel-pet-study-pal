import { useState, useRef, useCallback } from "react";
 
type SoundType = "rain" | "fire" | "lofi" | "birds";
 
const soundLabels: Record<SoundType, string> = {
  rain: "rain",
  fire: "fire",
  lofi: "lofi",
  birds: "birds",
};
 
// Generate ambient sounds using Web Audio API
const createRainSound = (ctx: AudioContext, gain: GainNode) => {
  const bufferSize = ctx.sampleRate * 2;
  const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < bufferSize; i++) {
    data[i] = Math.random() * 2 - 1;
  }
  const noise = ctx.createBufferSource();
  noise.buffer = buffer;
  noise.loop = true;
 
  const lowpass = ctx.createBiquadFilter();
  lowpass.type = "lowpass";
  lowpass.frequency.value = 400;
 
  const highpass = ctx.createBiquadFilter();
  highpass.type = "highpass";
  highpass.frequency.value = 100;
 
  noise.connect(highpass).connect(lowpass).connect(gain);
  noise.start();
  return noise;
};
 
const createFireSound = (ctx: AudioContext, gain: GainNode) => {
  const bufferSize = ctx.sampleRate * 2;
  const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < bufferSize; i++) {
    data[i] = Math.random() * 2 - 1;
  }
  const noise = ctx.createBufferSource();
  noise.buffer = buffer;
  noise.loop = true;
 
  const bandpass = ctx.createBiquadFilter();
  bandpass.type = "bandpass";
  bandpass.frequency.value = 200;
  bandpass.Q.value = 0.5;
 
  // Crackle LFO
  const lfo = ctx.createOscillator();
  lfo.frequency.value = 3;
  const lfoGain = ctx.createGain();
  lfoGain.gain.value = 0.3;
  lfo.connect(lfoGain).connect(gain.gain);
  lfo.start();
 
  noise.connect(bandpass).connect(gain);
  noise.start();
  return { noise, lfo };
};
 
const createLofiSound = (ctx: AudioContext, gain: GainNode) => {
  // Simple lofi chord progression
  const chords = [
    [261.63, 329.63, 392.00], // C
    [293.66, 369.99, 440.00], // Dm
    [349.23, 440.00, 523.25], // F
    [392.00, 493.88, 587.33], // G
  ];
 
  const oscillators: OscillatorNode[] = [];
  let chordIndex = 0;
 
  const playChord = () => {
    // Clean up old oscillators
    oscillators.forEach(o => { try { o.stop(); } catch {} });
    oscillators.length = 0;
 
    const chord = chords[chordIndex % chords.length];
    chord.forEach(freq => {
      const osc = ctx.createOscillator();
      osc.type = "sine";
      osc.frequency.value = freq / 2; // Lower octave
      
      const oscGain = ctx.createGain();
      oscGain.gain.value = 0.08;
 
      // Gentle envelope
      oscGain.gain.setValueAtTime(0, ctx.currentTime);
      oscGain.gain.linearRampToValueAtTime(0.08, ctx.currentTime + 0.3);
      oscGain.gain.linearRampToValueAtTime(0.04, ctx.currentTime + 1.8);
 
      const filter = ctx.createBiquadFilter();
      filter.type = "lowpass";
      filter.frequency.value = 800;
 
      osc.connect(filter).connect(oscGain).connect(gain);
      osc.start();
      oscillators.push(osc);
    });
 
    chordIndex++;
  };
 
  playChord();
  const interval = setInterval(playChord, 2000);
 
  return { oscillators, interval };
};
 
const createBirdsSound = (ctx: AudioContext, gain: GainNode) => {
  const intervals: ReturnType<typeof setInterval>[] = [];
 
  const chirp = () => {
    const osc = ctx.createOscillator();
    osc.type = "sine";
    const startFreq = 2000 + Math.random() * 2000;
    osc.frequency.setValueAtTime(startFreq, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(startFreq * 1.5, ctx.currentTime + 0.05);
    osc.frequency.exponentialRampToValueAtTime(startFreq * 0.8, ctx.currentTime + 0.1);
 
    const chirpGain = ctx.createGain();
    chirpGain.gain.setValueAtTime(0, ctx.currentTime);
    chirpGain.gain.linearRampToValueAtTime(0.15, ctx.currentTime + 0.02);
    chirpGain.gain.linearRampToValueAtTime(0, ctx.currentTime + 0.12);
 
    osc.connect(chirpGain).connect(gain);
    osc.start();
    osc.stop(ctx.currentTime + 0.15);
  };
 
  // Random chirps
  const id = setInterval(() => {
    if (Math.random() > 0.4) chirp();
    if (Math.random() > 0.7) setTimeout(chirp, 100 + Math.random() * 200);
  }, 600 + Math.random() * 800);
  intervals.push(id);
 
  chirp();
  return { intervals };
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
 
const YOUTUBE_VIDEO_ID = "Xm6aeGlz4-c";
 
const AmbientSounds = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [playing, setPlaying] = useState<Record<SoundType, boolean>>({
    rain: false, fire: false, lofi: false, birds: false,
  });
  const [volumes, setVolumes] = useState<Record<SoundType, number>>({
    rain: 0.5, fire: 0.5, lofi: 0.5, birds: 0.5,
  });
  const [ytPlaying, setYtPlaying] = useState(false);
  const [ytVolume, setYtVolume] = useState(50);
  const [ytReady, setYtReady] = useState(false);
 
  const volumesRef = useRef(volumes);
  volumesRef.current = volumes;
 
  const audioCtxRef = useRef<AudioContext | null>(null);
  const gainNodesRef = useRef<Record<SoundType, GainNode | null>>({
    rain: null, fire: null, lofi: null, birds: null,
  });
  const sourcesRef = useRef<Record<SoundType, any>>({
    rain: null, fire: null, lofi: null, birds: null,
  });
  const ytPlayerRef = useRef<any>(null);
  const ytContainerRef = useRef<HTMLDivElement>(null);
 
  // Load YouTube IFrame API
  const loadYTApi = useCallback(() => {
    if ((window as any).YT?.Player) {
      initYTPlayer();
      return;
    }
    if (document.getElementById("yt-iframe-api")) {
      // Script already loading, wait for it
      (window as any).onYouTubeIframeAPIReady = initYTPlayer;
      return;
    }
    const tag = document.createElement("script");
    tag.id = "yt-iframe-api";
    tag.src = "https://www.youtube.com/iframe_api";
    document.head.appendChild(tag);
    (window as any).onYouTubeIframeAPIReady = initYTPlayer;
  }, []);
 
  const initYTPlayer = useCallback(() => {
    if (ytPlayerRef.current) return;
    const YT = (window as any).YT;
    if (!YT?.Player || !ytContainerRef.current) return;
 
    ytPlayerRef.current = new YT.Player(ytContainerRef.current, {
      height: "0",
      width: "0",
      videoId: YOUTUBE_VIDEO_ID,
      playerVars: {
        autoplay: 0,
        loop: 1,
        playlist: YOUTUBE_VIDEO_ID,
      },
      events: {
        onReady: () => {
          setYtReady(true);
          ytPlayerRef.current.setVolume(ytVolume);
        },
      },
    });
  }, [ytVolume]);
 
  // Initialize YT API on first open
  const handleOpen = useCallback(() => {
    setIsOpen(o => !o);
    if (!ytPlayerRef.current) loadYTApi();
  }, [loadYTApi]);
 
  const toggleYT = useCallback(() => {
    if (!ytPlayerRef.current || !ytReady) return;
    if (ytPlaying) {
      ytPlayerRef.current.pauseVideo();
    } else {
      ytPlayerRef.current.playVideo();
    }
    setYtPlaying(p => !p);
  }, [ytPlaying, ytReady]);
 
  const updateYTVolume = useCallback((vol: number) => {
    setYtVolume(vol);
    if (ytPlayerRef.current && ytReady) {
      ytPlayerRef.current.setVolume(vol);
    }
  }, [ytReady]);
 
  const getAudioContext = useCallback(() => {
    if (!audioCtxRef.current) {
      audioCtxRef.current = new AudioContext();
    }
    return audioCtxRef.current;
  }, []);
 
  const toggleSound = useCallback(async (type: SoundType) => {
    const ctx = getAudioContext();
    // Resume AudioContext if suspended (browser autoplay policy)
    if (ctx.state === "suspended") {
      await ctx.resume();
    }
 
    if (playing[type]) {
      const source = sourcesRef.current[type];
      if (source) {
        if (source.noise) { try { source.noise.stop(); } catch {} }
        if (source.lfo) { try { source.lfo.stop(); } catch {} }
        if (source.oscillators) source.oscillators.forEach((o: OscillatorNode) => { try { o.stop(); } catch {} });
        if (source.interval) clearInterval(source.interval);
        if (source.intervals) source.intervals.forEach((id: any) => clearInterval(id));
        if (source.stop) { try { source.stop(); } catch {} }
      }
      sourcesRef.current[type] = null;
      if (gainNodesRef.current[type]) {
        gainNodesRef.current[type]!.disconnect();
        gainNodesRef.current[type] = null;
      }
      setPlaying(p => ({ ...p, [type]: false }));
    } else {
      const gain = ctx.createGain();
      gain.gain.value = volumesRef.current[type];
      gain.connect(ctx.destination);
      gainNodesRef.current[type] = gain;
 
      let source;
      switch (type) {
        case "rain": source = createRainSound(ctx, gain); break;
        case "fire": source = createFireSound(ctx, gain); break;
        case "lofi": source = createLofiSound(ctx, gain); break;
        case "birds": source = createBirdsSound(ctx, gain); break;
      }
      sourcesRef.current[type] = source;
      setPlaying(p => ({ ...p, [type]: true }));
    }
  }, [playing, getAudioContext]);
 
  const updateVolume = useCallback((type: SoundType, volume: number) => {
    setVolumes(v => ({ ...v, [type]: volume }));
    if (gainNodesRef.current[type]) {
      gainNodesRef.current[type]!.gain.value = volume;
    }
  }, []);
 
  const anyPlaying = Object.values(playing).some(p => p) || ytPlaying;
 
  return (
    <>
      {/* Hidden YT player container */}
      <div style={{ position: "fixed", top: -9999, left: -9999, width: 0, height: 0, overflow: "hidden" }}>
        <div ref={ytContainerRef} />
      </div>
 
      <button
        onClick={handleOpen}
        className={`fixed bottom-4 left-4 z-50 pixel-btn bg-card text-foreground font-pixel text-[8px] px-3 py-2 ${
          anyPlaying ? "animate-pulse" : ""
        }`}
      >
        sounds
      </button>
 
      {isOpen && (
        <div className="fixed left-4 bottom-14 z-40 pixel-card bg-card p-4 w-52">
          <div className="flex justify-between items-center mb-3">
            <h3 className="font-pixel text-[10px] text-foreground">ambient</h3>
            <button
              onClick={() => setIsOpen(false)}
              className="font-pixel text-[10px] text-muted-foreground hover:text-foreground"
            >
              x
            </button>
          </div>
 
          {/* YouTube lofi player */}
          <div className="mb-3 pb-3 border-b border-border">
            <div className="flex items-center gap-2">
              <button
                onClick={toggleYT}
                className={`pixel-btn p-1.5 ${
                  ytPlaying ? "bg-primary text-primary-foreground" : "bg-muted text-foreground"
                }`}
                disabled={!ytReady}
              >
                <svg width="16" height="16" viewBox="0 0 8 8" style={{ imageRendering: "pixelated" }}>
                  <rect x="1" y="1" width="6" height="6" fill="none" stroke={ytPlaying ? "hsl(350, 70%, 65%)" : "currentColor"} strokeWidth="1" />
                  <rect x="3" y="3" width="2" height="2" fill={ytPlaying ? "hsl(350, 70%, 65%)" : "currentColor"} />
                </svg>
              </button>
              <span className="font-pixel-body text-xs text-foreground w-12">
                {ytReady ? "lofi yt" : "loading"}
              </span>
              <input
                type="range"
                min="0"
                max="100"
                step="5"
                value={ytVolume}
                onChange={(e) => updateYTVolume(parseInt(e.target.value))}
                className="flex-1 h-2 accent-primary"
              />
            </div>
          </div>
 
          <div className="space-y-3">
            {(Object.keys(soundLabels) as SoundType[]).map((type) => (
              <div key={type} className="flex items-center gap-2">
                <button
                  onClick={() => toggleSound(type)}
                  className={`pixel-btn p-1.5 ${
                    playing[type] ? "bg-primary text-primary-foreground" : "bg-muted text-foreground"
                  }`}
                >
                  <SoundIcon type={type} isPlaying={playing[type]} />
                </button>
                <span className="font-pixel-body text-xs text-foreground w-12">
                  {soundLabels[type]}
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
