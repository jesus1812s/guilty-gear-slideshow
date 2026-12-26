"use client";

import { useEnglish } from "../locale";
import { motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import type { VideoState } from "../types";

type VideoModalProps = {
  video: VideoState;
  onClose: () => void;
};

export function VideoModal({ video, onClose }: VideoModalProps) {
  const en = useEnglish();
  const [attempt, retry] = useState(0);
  const dialogRef = useRef<HTMLElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const [failedSrc, setFailedSrc] = useState<string | null>(null);

  useEffect(() => {
    const previouslyFocused =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;
    closeButtonRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Tab" || !dialogRef.current) {
        return;
      }

      const focusable = Array.from(
        dialogRef.current.querySelectorAll<HTMLElement>(
          'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), iframe, video[controls], [tabindex]:not([tabindex="-1"])',
        ),
      );

      if (focusable.length === 0) {
        event.preventDefault();
        return;
      }

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const active = document.activeElement;

      if (event.shiftKey) {
        if (active === first || !dialogRef.current.contains(active)) {
          event.preventDefault();
          last.focus();
        }
      } else if (active === last || !dialogRef.current.contains(active)) {
        event.preventDefault();
        first.focus();
      }
    };

    window.addEventListener("keydown", onKeyDown);

    return () => {
      window.removeEventListener("keydown", onKeyDown);
      previouslyFocused?.focus();
    };
  }, []);

  const youtubeParams = new URLSearchParams({
    autoplay: "1",
    rel: "0",
  });

  if (video.start !== undefined) {
    youtubeParams.set("start", String(video.start));
  }

  const localVideoSrc = video.kind === "local" ? encodeURI(video.src) : "";
  const hasLocalError = video.kind === "local" && failedSrc === localVideoSrc;

  return (
    <motion.section
      ref={dialogRef}
      className="video-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label={en ? "Video player" : "Reproductor de video"}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <button
        ref={closeButtonRef}
        className="close-video"
        type="button"
        aria-label={en ? "Close video" : "Cerrar video"}
        onClick={onClose}
      >
        x
      </button>
      <motion.div
        className="video-frame"
        initial={{ scale: 0.96, y: 12 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.96, y: 12 }}
      >
        {video.kind === "youtube" ? (
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${video.src}?${youtubeParams.toString()}`}
            key={attempt}
            title="Guilty Gear Strive"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
          />
        ) : hasLocalError ? (
          <div className="video-error" role="alert">
            {en
              ? "Local video unavailable"
              : "No se pudo cargar el video local."}
            <button className="icon-button" onClick={() => setFailedSrc(null)}>
              {en ? "Retry" : "Reintentar"}
            </button>
          </div>
        ) : (
          <video
            src={localVideoSrc}
            controls
            autoPlay
            onError={() => setFailedSrc(localVideoSrc)}
          />
        )}
        {video.kind === "youtube" && (
          <div className="video-recovery">
            <button onClick={() => retry((n) => n + 1)}>
              {en ? "Retry" : "Reintentar"}
            </button>
            <a
              target="_blank"
              rel="noopener noreferrer"
              href={`https://www.youtube.com/watch?v=${video.src}&t=${video.start ?? 0}s`}
            >
              {en ? "Watch on YouTube" : "Ver en YouTube"} ↗
            </a>
          </div>
        )}
      </motion.div>
    </motion.section>
  );
}
