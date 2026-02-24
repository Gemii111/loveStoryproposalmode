"use client";

import { useEffect, useRef, useState } from "react";

interface AudioPlayerProps {
  src: string | undefined;
  autoPlay?: boolean;
  className?: string;
}

export function AudioPlayer({
  src,
  autoPlay = true,
  className = "",
}: AudioPlayerProps) {
  const [muted, setMuted] = useState(false);
  const [error, setError] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    if (!src || !audioRef.current) return;
    const audio = audioRef.current;
    const handleError = () => setError(true);
    audio.addEventListener("error", handleError);
    return () => audio.removeEventListener("error", handleError);
  }, [src]);

  if (!src || error) return null;

  return (
    <div className={`fixed bottom-6 right-6 z-50 flex items-center gap-2 ${className}`}>
      <audio
        ref={audioRef}
        src={src}
        loop
        autoPlay={autoPlay}
        muted={muted}
        playsInline
        onPlay={(e) => {
          const a = e.currentTarget;
          if (a) a.volume = 0.4;
        }}
      />
      <button
        type="button"
        onClick={() => setMuted((m) => !m)}
        className="w-12 h-12 rounded-full bg-zinc-800/90 hover:bg-zinc-700 text-white flex items-center justify-center border border-zinc-600 shadow-lg"
        aria-label={muted ? "Unmute" : "Mute"}
      >
        {muted ? (
          <span className="text-xl">🔇</span>
        ) : (
          <span className="text-xl">🔊</span>
        )}
      </button>
    </div>
  );
}
