import { useState, useRef } from "react";

interface MusicPlayerProps {
  src: string;
  onNotify: (message: string) => void;
}

export default function MusicPlayer({ src, onNotify }: MusicPlayerProps) {
  const audio = useRef<HTMLAudioElement>(null);

  const [playing, setPlaying] = useState(false);

  async function toggleMusic() {
    if (!src || !audio.current) {
      onNotify("배경 음악 등록 예정입니다.");
      return;
    }

    if (!audio.current.paused) {
      audio.current.pause();
      return;
    }

    try {
      await audio.current.play();
    } catch {
      setPlaying(false);

      onNotify("음악을 재생할 수 없습니다.");
    }
  }

  return (
    <>
      {src && (
        <audio
          ref={audio}
          src={src}
          loop
          preload="none"
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
          onError={() => setPlaying(false)}
        />
      )}

      <div className="music-bar">
        <button
          className={["music-button", playing ? "playing" : ""].join(" ")}
          onClick={toggleMusic}
          aria-pressed={playing}
          aria-label={playing ? "배경 음악 정지" : "배경 음악 재생"}
        >
          <svg viewBox="0 0 24 24" fill="none">
            <path
              d="M9 18V5l12-3v13M9 9l12-3"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />

            <ellipse cx="6" cy="18" rx="3" ry="2.5" fill="currentColor" />

            <ellipse cx="18" cy="15" rx="3" ry="2.5" fill="currentColor" />
          </svg>

          {!playing && <span className="music-off" />}
        </button>
      </div>
    </>
  );
}
