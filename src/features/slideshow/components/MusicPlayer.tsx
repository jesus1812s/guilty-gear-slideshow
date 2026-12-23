"use client";

import { motion } from "motion/react";
import { useEffect, useRef, useState } from "react";

type MusicPlayerProps = {
  isActive: boolean;
  isPaused: boolean;
  track: MusicTrack;
};

type MusicTrack = "credits" | "main";

type YouTubePlayer = {
  cuePlaylist?: (options: { list: string; listType: "playlist" }) => void;
  cueVideoById?: (videoId: string) => void;
  destroy: () => void;
  loadPlaylist?: (options: { list: string; listType: "playlist" }) => void;
  loadVideoById?: (videoId: string) => void;
  pauseVideo: () => void;
  playVideo: () => void;
  setVolume: (volume: number) => void;
};

type YouTubeApi = {
  Player: new (
    element: HTMLElement,
    options: {
      events?: {
        onReady?: (event: { target: YouTubePlayer }) => void;
      };
      height?: string;
      host?: string;
      playerVars?: Record<string, number | string>;
      videoId: string;
      width?: string;
    },
  ) => YouTubePlayer;
};

declare global {
  interface Window {
    YT?: YouTubeApi;
    onYouTubeIframeAPIReady?: () => void;
  }
}

type MusicTrackConfig = {
  fallbackUrl: string;
  playerVars: Record<string, number | string>;
  playlistId?: string;
  videoId: string;
};

const musicTracks: Record<MusicTrack, MusicTrackConfig> = {
  credits: {
    fallbackUrl:
      "https://www.youtube-nocookie.com/embed/hWPi-G14QEY?autoplay=1&rel=0",
    playerVars: {
      autoplay: 0,
      controls: 1,
      playsinline: 1,
      rel: 0,
    },
    videoId: "hWPi-G14QEY",
  },
  main: {
    fallbackUrl:
      "https://www.youtube-nocookie.com/embed/yYhYueboxuM?autoplay=1&list=PLpOrzUG88lRS7ilTJYV-tieNtR9PxKKIy&listType=playlist&rel=0",
    playerVars: {
      autoplay: 0,
      controls: 1,
      list: "PLpOrzUG88lRS7ilTJYV-tieNtR9PxKKIy",
      listType: "playlist",
      playsinline: 1,
      rel: 0,
    },
    playlistId: "PLpOrzUG88lRS7ilTJYV-tieNtR9PxKKIy",
    videoId: "yYhYueboxuM",
  },
};

let youtubeApiPromise: Promise<YouTubeApi> | null = null;

function applyTrackToPlayer(
  player: YouTubePlayer,
  track: MusicTrack,
  paused: boolean,
) {
  const config = musicTracks[track];
  player.setVolume(50);

  if (config.playlistId) {
    const playlist = { list: config.playlistId, listType: "playlist" as const };
    if (paused) {
      player.cuePlaylist?.(playlist);
    } else {
      player.loadPlaylist?.(playlist);
    }
    return;
  }

  if (paused) {
    player.cueVideoById?.(config.videoId);
  } else {
    player.loadVideoById?.(config.videoId);
  }
}

export function preloadYouTubeApi() {
  if (typeof window === "undefined") {
    return;
  }

  void loadYouTubeApi().catch(() => {
    // Fallback iframe is handled when MusicPlayer activates.
  });
}

function loadYouTubeApi() {
  if (window.YT?.Player) {
    return Promise.resolve(window.YT);
  }

  if (youtubeApiPromise) {
    return youtubeApiPromise;
  }

  youtubeApiPromise = new Promise<YouTubeApi>((resolve, reject) => {
    const existingCallback = window.onYouTubeIframeAPIReady;
    let settled = false;

    const fail = (error: Error) => {
      if (settled) return;
      settled = true;
      window.clearTimeout(timeout);
      youtubeApiPromise = null;
      window.onYouTubeIframeAPIReady = existingCallback;
      document.getElementById("youtube-iframe-api")?.remove();
      reject(error);
    };

    const timeout = window.setTimeout(() => {
      fail(new Error("YouTube IFrame API timeout"));
    }, 6500);

    window.onYouTubeIframeAPIReady = () => {
      window.clearTimeout(timeout);
      existingCallback?.();

      if (settled) return;

      if (window.YT?.Player) {
        settled = true;
        resolve(window.YT);
      } else {
        fail(new Error("YouTube IFrame API missing Player"));
      }
    };

    if (document.getElementById("youtube-iframe-api")) {
      return;
    }

    const script = document.createElement("script");
    script.id = "youtube-iframe-api";
    script.src = "https://www.youtube.com/iframe_api";
    script.async = true;
    script.onerror = () => {
      fail(new Error("YouTube IFrame API failed"));
    };
    document.head.appendChild(script);
  });

  return youtubeApiPromise;
}

export function MusicPlayer({ isActive, isPaused, track }: MusicPlayerProps) {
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
            onReady: (event) => {
              if (cancelled) {
                return;
              }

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
      aria-label="Reproductor de musica"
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
        <span>{expanded ? "Hide" : "Open"}</span>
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
