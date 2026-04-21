import { useState } from "react";
 
const TRACKS = [
  { id: "FCWb_G2F6ow", label: "lofi chill" },
  { id: "78wrful9cVU", label: "drop dead" },
];
 
const LofiPlayer = () => {
  const [playing, setPlaying] = useState(false);
  const [trackIndex, setTrackIndex] = useState(0);
 
  const currentTrack = TRACKS[trackIndex];
 
  const switchTrack = () => {
    setPlaying(false);
    setTimeout(() => {
      setTrackIndex(i => (i + 1) % TRACKS.length);
      setPlaying(true);
    }, 100);
  };
 
  return (
    <div className="fixed bottom-4 right-4 z-50 flex flex-col items-end gap-1">
      {playing && (
        <iframe
          key={currentTrack.id}
          src={`https://www.youtube.com/embed/${currentTrack.id}?autoplay=1&mute=0`}
          allow="autoplay; encrypted-media"
          style={{ display: "none", width: 0, height: 0, border: "none" }}
          title="music player"
        />
      )}
      <div className="flex gap-1">
        <button
          onClick={switchTrack}
          className="pixel-btn bg-card text-foreground font-pixel text-[8px] px-2 py-2"
          title="switch track"
        >
          ⇄ {currentTrack.label}
        </button>
        <button
          onClick={() => setPlaying(p => !p)}
          className="pixel-btn bg-card text-foreground font-pixel text-[8px] px-3 py-2"
          title={playing ? "stop music" : "play music"}
        >
          {playing ? "🔇" : "🎵"}
        </button>
      </div>
    </div>
  );
};
 
export default LofiPlayer;
