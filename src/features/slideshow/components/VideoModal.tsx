"use client";

import { motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import type { VideoState } from "../types";

type VideoModalProps = {
  video: VideoState;
  onClose: () => void;
};

export function VideoModal({ video, onClose }: VideoModalProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const [failedSrc, setFailedSrc] = useState<string | null>(null);

  useEffect(() => {
    const previouslyFocused =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;
    closeButtonRef.current?.focus();

    return () => {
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
  const hasLocalError =
    video.kind === "local" && failedSrc === localVideoSrc;

  return (
    <motion.section
      className="video-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="Reproductor de video"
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
        aria-label="Cerrar video"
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
            title="Video de Guilty Gear Strive"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
          />
        ) : hasLocalError ? (
          <div className="video-error" role="alert">
            No se pudo cargar el video local.
          </div>
        ) : (
          <video
            src={localVideoSrc}
            controls
            autoPlay
            onError={() => setFailedSrc(localVideoSrc)}
          />
        )}
      </motion.div>
    </motion.section>
  );
}
