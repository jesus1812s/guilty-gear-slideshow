import { useCallback, useEffect, useRef, useState } from "react";
import { useReducedMotion } from "motion/react";
import { preloadYouTubeApi } from "../youtube";
type IntroPhase = "opening" | "splash" | "heaven-or-hell" | "deck";

export function useIntroSequence(skipIntro: boolean) {
  const reduceMotion = useReducedMotion();
  const [introPhase, setIntroPhase] = useState<IntroPhase>(
    skipIntro ? "deck" : "opening",
  );
  const [musicStarted, setMusicStarted] = useState(skipIntro);

  const musicTimeoutRef = useRef<number | null>(null);

  const handleTransitionComplete = useCallback(() => {
    if (musicTimeoutRef.current !== null) {
      window.clearTimeout(musicTimeoutRef.current);
      musicTimeoutRef.current = null;
    }
    setMusicStarted(true);
    setIntroPhase("deck");
  }, []);

  const startPresentation = useCallback(() => {
    setIntroPhase("heaven-or-hell");
    if (musicTimeoutRef.current !== null) {
      window.clearTimeout(musicTimeoutRef.current);
    }
    musicTimeoutRef.current = window.setTimeout(
      () => {
        setMusicStarted(true);
        musicTimeoutRef.current = null;
      },
      reduceMotion ? 500 : 2000,
    );
  }, [reduceMotion]);
  useEffect(() => {
    if (introPhase === "splash") {
      preloadYouTubeApi();
    }
  }, [introPhase]);

  useEffect(() => {
    return () => {
      if (musicTimeoutRef.current !== null) {
        window.clearTimeout(musicTimeoutRef.current);
      }
    };
  }, []);

  return {
    introPhase,
    setIntroPhase,
    musicStarted,
    startPresentation,
    handleTransitionComplete,
  };
}
