export type MusicTrack = "credits" | "main";

export type YouTubePlayer = {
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
        onError?: () => void;
        onAutoplayBlocked?: () => void;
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

export const musicTracks: Record<MusicTrack, MusicTrackConfig> = {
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

export function applyTrackToPlayer(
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

export function loadYouTubeApi() {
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
