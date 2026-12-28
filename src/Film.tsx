import { useEffect, useRef, useState, useSyncExternalStore } from "react";

function useMedia(query: string): boolean {
  return useSyncExternalStore(
    (changed) => {
      const media = window.matchMedia(query);
      media.addEventListener("change", changed);
      return () => media.removeEventListener("change", changed);
    },
    () => window.matchMedia(query).matches,
  );
}

/** Visitors who ask for less motion or less data get the still picture and a play button. */
function startsByItself(): boolean {
  const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
  return !window.matchMedia("(prefers-reduced-motion: reduce)").matches && !connection?.saveData;
}

type FilmProps = { folder: string; label: string; pause: string; play: string };

/** The silent film under the header: wide on computers, upright on phones, paused while it is off the screen. */
export function Film({ folder, label, pause, play }: FilmProps) {
  const upright = useMedia("(max-width: 760px)");
  const file = `/media/${folder}/film-${upright ? "tall" : "wide"}`;
  const video = useRef<HTMLVideoElement>(null);
  const wanted = useRef(startsByItself());
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const element = video.current;
    if (!element) return;
    const watcher = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && wanted.current) element.play().catch(() => setPlaying(false));
        else element.pause();
      },
      { threshold: 0.2 },
    );
    watcher.observe(element);
    return () => watcher.disconnect();
  }, [file]);

  const toggle = () => {
    const element = video.current;
    if (!element) return;
    wanted.current = element.paused;
    if (element.paused) element.play().catch(() => setPlaying(false));
    else element.pause();
  };

  return (
    <div className="film">
      {/* the first showing starts at second 6, where the poster picture is; after that it loops from the start */}
      <video
        key={file}
        ref={video}
        src={`${file}.mp4#t=6`}
        poster={`${file}.webp`}
        aria-label={label}
        muted
        loop
        playsInline
        preload={wanted.current ? "auto" : "none"}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
      />
      <button type="button" className="film__button" onClick={toggle} aria-label={playing ? pause : play}>
        <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" aria-hidden="true">
          {playing ? <path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z" /> : <path d="M8 5v14l11-7z" />}
        </svg>
      </button>
    </div>
  );
}
