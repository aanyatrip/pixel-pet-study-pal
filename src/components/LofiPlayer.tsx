const LofiPlayer = () => {
  const [playing, setPlaying] = useState(false);
 
  const handleToggle = () => {
    setPlaying((prev) => !prev);
  };
 
  return (
    <div className="fixed bottom-4 left-4 z-50 flex flex-col items-center gap-1">
      {playing && (
        <iframe
          src="https://www.youtube.com/embed/FCWb_G2F6ow?autoplay=1&mute=0"
          allow="autoplay; encrypted-media"
          style={{ display: "none", width: 0, height: 0, border: "none" }}
          title="lofi music"
        />
      )}
      <button
        onClick={handleToggle}
        className="pixel-btn bg-card text-foreground font-pixel text-[10px] px-3 py-2 flex items-center gap-1"
        title={playing ? "stop music" : "play lofi"}
      >
        {playing ? "🔇 music off" : "🎵 lofi"}
      </button>
    </div>
  );
};
 
export default LofiPlayer;
