import { useEffect } from "react";
import type { useIntroSequence } from "./useIntroSequence";
type Input = ReturnType<typeof useIntroSequence> & {
  video: boolean;
  character: boolean;
  closeVideo: () => void;
  closeCharacter: () => void;
  nextSlide: () => void;
  previousSlide: () => void;
  toggleNotes: () => void;
  fullscreen: () => void;
};
export function usePresentationInput({
  introPhase,
  setIntroPhase,
  handleTransitionComplete,
  video,
  character,
  closeVideo,
  closeCharacter,
  nextSlide,
  previousSlide,
  toggleNotes,
  fullscreen,
}: Input) {
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (
        event.defaultPrevented ||
        event.altKey ||
        event.ctrlKey ||
        event.metaKey ||
        event.isComposing
      )
        return;
      if (introPhase === "opening") {
        if (event.key === "Escape") setIntroPhase("splash");
        return;
      }

      if (introPhase === "heaven-or-hell") {
        if (event.key === "Escape") {
          handleTransitionComplete();
        }
        return;
      }

      if (introPhase !== "deck") {
        return;
      }

      if (video) {
        if (event.key === "Escape") closeVideo();
        return;
      }

      if (
        event.key.toLowerCase() === "f" &&
        !event.repeat &&
        !(event.target instanceof HTMLInputElement)
      ) {
        fullscreen();
        return;
      }
      if (character) {
        if (event.key === "Escape") {
          closeCharacter();
        }
        return;
      }

      const target = event.target instanceof HTMLElement ? event.target : null;
      const isEditable =
        target !== null &&
        (target.isContentEditable ||
          target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.tagName === "SELECT");

      if (isEditable) {
        return;
      }

      const isInteractive =
        target !== null &&
        target.closest("button, a, [role='button']") !== null;

      if (event.key === "ArrowRight" || (event.key === " " && !isInteractive)) {
        event.preventDefault();
        nextSlide();
      }

      if (event.key === "ArrowLeft") {
        event.preventDefault();
        previousSlide();
      }

      if (event.key.toLowerCase() === "n") {
        toggleNotes();
      }
    };

    let start: Touch | null = null;
    function touchStart(e: TouchEvent) {
      start = null;
      if (introPhase !== "deck" || character || video || e.touches.length !== 1)
        return;
      if (
        e.target instanceof Element &&
        e.target.closest(
          "input,textarea,select,button,a,video,.music-player,.speaker-notes",
        )
      )
        return;
      start = e.touches[0];
    }
    function touchEnd(e: TouchEvent) {
      if (!start) return;
      const dx = e.changedTouches[0].clientX - start.clientX;
      const dy = e.changedTouches[0].clientY - start.clientY;
      start = null;
      if (Math.abs(dx) > 65 && Math.abs(dx) > 2 * Math.abs(dy))
        (dx < 0 ? nextSlide : previousSlide)();
    }
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("touchstart", touchStart, { passive: true });
    window.addEventListener("touchend", touchEnd);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("touchstart", touchStart);
      window.removeEventListener("touchend", touchEnd);
    };
  }, [
    introPhase,
    setIntroPhase,
    handleTransitionComplete,
    character,
    video,
    closeVideo,
    closeCharacter,
    nextSlide,
    previousSlide,
    toggleNotes,
    fullscreen,
  ]);
}
