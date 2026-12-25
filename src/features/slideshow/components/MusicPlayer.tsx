"use client";

import { motion } from "motion/react";
import { useEffect, useRef, useState } from "react";

import {
  type MusicTrack,
  type YouTubePlayer,
  musicTracks,
  applyTrackToPlayer,
  loadYouTubeApi,
} from "../youtube";
import { useEnglish } from "../locale";
type MusicPlayerProps = {
  isActive: boolean;
  isPaused: boolean;
  track: MusicTrack;
};
export function MusicPlayer({
  isActive,
  isPaused: modalOpen,
  track,
}: MusicPlayerProps) {
  const en = useEnglish();
  const [muted, setMuted] = useState(false);
  const isPaused = muted || modalOpen;
  const [blocked, setBlocked] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const [useFallback, setUseFallback] = useState(false);
  const activeTrackRef = useRef<MusicTrack>(track);
  const isPausedRef = useRef(isPaused);
  const isReadyRef = useRef(false);
  const loadedTrackRef = useRef<MusicTrack | null>(null);
  const playerContainerRef = useRef<HTMLDivElement>(null);
  const playerRef = useRef<YouTubePlayer | null>(null);
  const musicTrack = musicTracks[track];

  useEffect(() => {
    if (!isActive || !playerContainerRef.current || useFallback) {
      return;
    }

    let cancelled = false;
    const container = playerContainerRef.current;
    const initialTrack = activeTrackRef.current;
    const initialConfig = musicTracks[initialTrack];

    isReadyRef.current = false;
    loadedTrackRef.current = initialTrack;
    container.replaceChildren();
    const playerHost = document.createElement("div");
    playerHost.className = "music-player-host";
    container.appendChild(playerHost);

    const timeout = window.setTimeout(() => {
      if (!cancelled && !isReadyRef.current) setUseFallback(true);
    }, 12000);
    loadYouTubeApi()
      .then((api) => {
        if (cancelled) {
          return;
        }

        playerRef.current = new api.Player(playerHost, {
          height: "100%",
          host: "https://www.youtube-nocookie.com",
          playerVars: initialConfig.playerVars,
          videoId: initialConfig.videoId,
          width: "100%",
          events: {
            onAutoplayBlocked: () => {
              if (!cancelled) setBlocked(true);
            },
            onError: () => {
              if (!cancelled) setUseFallback(true);
            },
            onReady: (event) => {
              if (cancelled) {
                return;
              }

              window.clearTimeout(timeout);
              isReadyRef.current = true;
              event.target.setVolume(50);

              if (activeTrackRef.current !== initialTrack) {
                loadedTrackRef.current = activeTrackRef.current;
                applyTrackToPlayer(
                  event.target,
                  activeTrackRef.current,
                  isPausedRef.current,
                );
                return;
              }

              if (isPausedRef.current) {
                event.target.pauseVideo();
              } else {
                event.target.playVideo();
              }
            },
          },
        });
      })
      .catch(() => {
        if (!cancelled) {
          setUseFallback(true);
        }
      });

    return () => {
      window.clearTimeout(timeout);
      cancelled = true;
      isReadyRef.current = false;
      loadedTrackRef.current = null;
      playerRef.current?.destroy();
      playerRef.current = null;
      container.replaceChildren();
    };
  }, [isActive, useFallback]);

  useEffect(() => {
    activeTrackRef.current = track;

    if (
      !isActive ||
      useFallback ||
      !isReadyRef.current ||
      !playerRef.current ||
      loadedTrackRef.current === track
    ) {
      return;
    }

    loadedTrackRef.current = track;
    applyTrackToPlayer(playerRef.current, track, isPausedRef.current);
  }, [isActive, track, useFallback]);

  useEffect(() => {
    isPausedRef.current = isPaused;

    if (!isActive || useFallback || !isReadyRef.current || !playerRef.current) {
      return;
    }

    if (isPaused) {
      playerRef.current.pauseVideo();
    } else {
      playerRef.current.playVideo();
    }
  }, [isActive, isPaused, useFallback]);

  if (!isActive) return null;

  return (
    <motion.aside
      className={expanded ? "music-player is-expanded" : "music-player"}
      aria-label={en ? "Music player" : "Reproductor de música"}
      initial={{ opacity: 0, x: -18, y: 12 }}
      animate={{ opacity: 1, x: 0, y: 0 }}
      exit={{ opacity: 0, x: -18, y: 12 }}
      transition={{ duration: 0.24 }}
    >
      <button
        className="music-toggle"
        type="button"
        aria-expanded={expanded}
        onClick={() => setExpanded((current) => !current)}
      >
        <span>BGM</span>
        <span>{expanded ? "−" : "+"}</span>
      </button>
      <button
        className="audio-control"
        type="button"
        disabled={modalOpen}
        aria-label={
          muted || blocked
            ? en
              ? "Play music"
              : "Reproducir música"
            : en
              ? "Pause music"
              : "Pausar música"
        }
        onClick={() => {
          if (blocked || muted) {
            setBlocked(false);
            setMuted(false);
            if (!muted && isReadyRef.current) playerRef.current?.playVideo();
          } else setMuted(true);
        }}
      >
        {muted || blocked ? "▶" : "Ⅱ"}
      </button>
      <div
        className="music-player-frame"
        aria-hidden={!expanded}
        inert={!expanded}
      >
        {useFallback ? (
          <iframe
            src={isPaused ? "about:blank" : musicTrack.fallbackUrl}
            title="Guilty Gear Strive playlist"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
          />
        ) : (
          <div className="music-player-api" ref={playerContainerRef} />
        )}
      </div>
    </motion.aside>
  );
}
