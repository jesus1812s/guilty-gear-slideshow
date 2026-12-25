import { useEnglish } from "../../locale";
import { motion } from "motion/react";
import { useCallback, useEffect, useRef, useState } from "react";

type SplashSlideProps = {
  title: string;
  onStartPresentation: () => void;
};

const startSoundUrl =
  "/sounds/Guilty%20Gear%20Strive%20-%20Let%20s%20ROCK%20Green%20Screen%201080p_128k.mp3";

export function SplashSlide({ title, onStartPresentation }: SplashSlideProps) {
  const en = useEnglish();
  const [started, setStarted] = useState(false);
  const startedRef = useRef(false);

  const startPresentation = useCallback(() => {
    if (startedRef.current) {
      return;
    }

    startedRef.current = true;
    setStarted(true);
    const audio = new Audio(startSoundUrl);
    audio.volume = 0.9;
    void audio.play().catch(() => {
      // Presentation still starts if browser blocks audio playback.
    });
    onStartPresentation();
  }, [onStartPresentation]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Enter" && event.key !== " ") {
        return;
      }

      event.preventDefault();
      startPresentation();
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [startPresentation]);

  return (
    <article className="splash-slide">
      <motion.div
        className="splash-kicker"
        aria-hidden="true"
        initial={{ opacity: 0, y: -16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.32, delay: 0.22 }}
      >
        Heaven or Hell
      </motion.div>
      <motion.button
        className="splash-logo-button"
        type="button"
        disabled={started}
        onClick={startPresentation}
        aria-label={en ? "Start presentation" : "Empezar presentación"}
        initial={{ opacity: 0, scale: 0.92 }}
        animate={{ opacity: 1, scale: 1 }}
        whileHover={{ scale: 1.025 }}
        whileTap={{ scale: 0.98 }}
        transition={{ duration: 0.36, ease: "easeOut" }}
      >
        <span className="sr-only">{title}</span>
      </motion.button>
      <motion.p
        className="splash-prompt"
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.28, delay: 0.38 }}
      >
        {en
          ? "Click or press Enter to start"
          : "Haz clic o presiona Enter para empezar"}
      </motion.p>
    </article>
  );
}
