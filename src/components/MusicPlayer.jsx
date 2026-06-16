import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import portfolioData from "../data/portfolioData";

export default function MusicPlayer() {
  const [playing, setPlaying] = useState(false);
  const [showLabel, setShowLabel] = useState(false);
  const [currentTrack, setCurrentTrack] = useState(0);
  const [showPlaylist, setShowPlaylist] = useState(false);
  const audioRef = useRef(null);

  useEffect(() => {
    const nextAudio = new Audio(portfolioData.playlist[currentTrack]);
    const handleEnded = () => {
      setCurrentTrack(
        (previousTrack) =>
          (previousTrack + 1) % portfolioData.playlist.length
      );
    };

    nextAudio.loop = false;
    nextAudio.addEventListener("ended", handleEnded);

    audioRef.current?.pause();
    audioRef.current = nextAudio;

    return () => {
      nextAudio.pause();
      nextAudio.removeEventListener("ended", handleEnded);
      if (audioRef.current === nextAudio) {
        audioRef.current = null;
      }
    };
  }, [currentTrack]);

  useEffect(() => {
    if (!audioRef.current) return;
    if (playing) {
      audioRef.current.play().catch(() => {});
      return;
    }
    audioRef.current.pause();
  }, [playing, currentTrack]);

  const toggle = () => {
    if (!audioRef.current) return;
    if (playing) {
      audioRef.current.pause();
      setPlaying(false);
      setShowLabel(false);
      setShowPlaylist(false);
      return;
    }
    audioRef.current.play().catch(() => {});
    setPlaying(true);
    setShowLabel(true);
  };

  const selectTrack = (index) => {
    setCurrentTrack(index);
    setPlaying(true);
    setShowLabel(true);
  };

  const currentSongName = formatSongName(
    portfolioData.playlist[currentTrack] ?? ""
  );

  return (
    <div
      style={{
        position: "fixed",
        bottom: "20px",
        right: "20px",
        zIndex: 1000,
        display: "flex",
        flexDirection: "column",
        alignItems: "flex-end",
        gap: "6px",
      }}
    >
      {/* Now playing label */}
      <AnimatePresence>
        {showLabel && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            transition={{ duration: 0.2 }}
            style={{
              display: "flex",
              alignItems: "center",
              gap: "6px",
              padding: "6px 12px",
              borderRadius: "20px",
              background: "rgba(18,18,18,0.55)",
              backdropFilter: "blur(20px)",
              WebkitBackdropFilter: "blur(20px)",
              border: "1px solid rgba(255,255,255,0.07)",
              boxShadow: "0 4px 20px rgba(0,0,0,0.18)",
              color: "rgba(255,255,255,0.88)",
              fontSize: "0.72rem",
              fontWeight: "500",
              letterSpacing: "0.01em",
              whiteSpace: "nowrap",
            }}
          >
            <span style={{
              width: "5px",
              height: "5px",
              borderRadius: "50%",
              background: "#4ade80",
              flexShrink: 0,
              boxShadow: "0 0 6px rgba(74,222,128,0.7)",
            }} />
            {currentSongName}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Playlist */}
      <AnimatePresence>
        {showPlaylist && (
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 8 }}
            transition={{ duration: 0.18 }}
            style={{
              width: "170px",
              background: "rgba(14,14,14,0.55)",
              backdropFilter: "blur(24px)",
              WebkitBackdropFilter: "blur(24px)",
              border: "1px solid rgba(255,255,255,0.07)",
              borderRadius: "12px",
              overflow: "hidden",
              padding: "4px",
            }}
          >
            {portfolioData.playlist.map((song, index) => {
              const songName = formatSongName(song);
              const isActive = currentTrack === index;

              return (
                <button
                  key={song}
                  onClick={() => selectTrack(index)}
                  style={{
                    width: "100%",
                    padding: "7px 10px",
                    background: isActive
                      ? "rgba(255,255,255,0.08)"
                      : "transparent",
                    border: "none",
                    borderRadius: "8px",
                    color: isActive ? "rgba(255,255,255,0.95)" : "rgba(255,255,255,0.55)",
                    textAlign: "left",
                    cursor: "pointer",
                    fontSize: "0.72rem",
                    fontWeight: isActive ? "600" : "400",
                    letterSpacing: "0.01em",
                    display: "flex",
                    alignItems: "center",
                    gap: "7px",
                    transition: "background 0.15s, color 0.15s",
                  }}
                >
                  <span style={{
                    width: "4px",
                    height: "4px",
                    borderRadius: "50%",
                    background: isActive ? "#4ade80" : "rgba(255,255,255,0.2)",
                    flexShrink: 0,
                    boxShadow: isActive ? "0 0 5px rgba(74,222,128,0.6)" : "none",
                  }} />
                  {songName}
                </button>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Controls */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "4px",
          padding: "5px",
          borderRadius: "16px",
          background: "rgba(18,18,18,0.55)",
          backdropFilter: "blur(20px)",
          WebkitBackdropFilter: "blur(20px)",
          border: "1px solid rgba(255,255,255,0.07)",
          boxShadow: "0 4px 20px rgba(0,0,0,0.2)",
        }}
      >
        <motion.button
          onClick={() => setShowPlaylist(!showPlaylist)}
          whileHover={{ scale: 1.08, background: "rgba(255,255,255,0.08)" }}
          whileTap={{ scale: 0.93 }}
          title={showPlaylist ? "Hide Playlist" : "Show Playlist"}
          style={{
            ...controlButton,
            background: showPlaylist ? "rgba(255,255,255,0.08)" : "transparent",
          }}
        >
          ☰
        </motion.button>

        <motion.button
          onClick={toggle}
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.93 }}
          title={playing ? "Pause" : "Play"}
          style={controlButton}
        >
          <motion.span
            animate={{
              scale: playing ? [1, 1.2, 1] : 1,
              rotate: playing ? [0, 6, -6, 0] : 0,
            }}
            transition={{
              duration: 2,
              repeat: playing ? Infinity : 0,
              ease: "easeInOut",
            }}
            style={{ display: "flex" }}
          >
            {playing ? "⏸" : "♪"}
          </motion.span>
        </motion.button>
      </div>
    </div>
  );
}

const controlButton = {
  width: "34px",
  height: "34px",
  borderRadius: "10px",
  border: "none",
  background: "transparent",
  color: "rgba(255,255,255,0.75)",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  cursor: "pointer",
  fontSize: "0.85rem",
  transition: "background 0.15s",
};

function formatSongName(song) {
  return song
    .split("/")
    .pop()
    .replace(".mp3", "")
    .replace(/-/g, " ")
    .replace(/\b\w/g, (character) => character.toUpperCase())
    .trim();
}
