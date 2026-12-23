"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { CharacterDetail } from "@/features/characters/components/CharacterDetail";
import { characters } from "@/features/characters/data/characters";
import { slides } from "../data/slides";
import { useSlideNavigation } from "../hooks/useSlideNavigation";
import type { VideoState } from "../types";
import { HeavenOrHellTransition } from "./HeavenOrHellTransition";
import { IntroOpeningVideo } from "./IntroOpeningVideo";
import { MusicPlayer, preloadYouTubeApi } from "./MusicPlayer";
import { ProgressBar } from "./ProgressBar";
import { SlideControls } from "./SlideControls";
import { SlideView } from "./SlideView";
import { SpeakerNotes } from "./SpeakerNotes";
import { VideoModal } from "./VideoModal";

type IntroPhase = "opening" | "splash" | "heaven-or-hell" | "deck";

type DeckProps = {
  initialSlide?: number;
  initialCharacter?: string | null;
  skipIntro?: boolean;
};

const charactersSlideIndex = slides.findIndex(
  (item) => item.type === "characters",
);

export function Deck({
  initialSlide = 0,
  initialCharacter = null,
  skipIntro = false,
}: DeckProps) {
  const reduceMotion = useReducedMotion();
  const { activeSlide, goToSlide, nextSlide, previousSlide } =
    useSlideNavigation(slides.length, initialSlide);
  const [introPhase, setIntroPhase] = useState<IntroPhase>(
    skipIntro ? "deck" : "opening",
  );
  const [musicStarted, setMusicStarted] = useState(skipIntro);
  const [notesOpen, setNotesOpen] = useState(false);
  const [selectedCharacter, setSelectedCharacter] = useState<string | null>(
    initialCharacter,
  );
  const [video, setVideo] = useState<VideoState | null>(null);
  const musicTimeoutRef = useRef<number | null>(null);

  const slide = slides[activeSlide];
  const character = useMemo(
    () => characters.find((item) => item.slug === selectedCharacter),
    [selectedCharacter],
  );

  const openCharacter = useCallback((slug: string) => {
    setNotesOpen(false);
    setSelectedCharacter(slug);
  }, []);

  const closeCharacter = useCallback(() => {
    setSelectedCharacter(null);
    if (charactersSlideIndex !== -1) {
      goToSlide(charactersSlideIndex);
    }
  }, [goToSlide]);

  const handleTransitionComplete = useCallback(() => {
    if (musicTimeoutRef.current !== null) {
      window.clearTimeout(musicTimeoutRef.current);
      musicTimeoutRef.current = null;
    }
    setMusicStarted(true);
    setIntroPhase("deck");
  }, []);

  const goToDeckSlide = useCallback(
    (nextIndex: number) => {
      setIntroPhase("deck");
      setSelectedCharacter(null);
      goToSlide(nextIndex);
    },
    [goToSlide],
  );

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
    setSelectedCharacter(null);
    setNotesOpen(false);
    goToSlide(0);
  }, [goToSlide, reduceMotion]);

  useEffect(() => {
    if (introPhase === "splash") {
      preloadYouTubeApi();
    }
  }, [introPhase]);

  useEffect(() => {
    if (introPhase !== "deck") {
      return;
    }

    const url = new URL(window.location.href);
    url.searchParams.set("slide", String(activeSlide + 1));

    if (selectedCharacter) {
      url.searchParams.set("char", selectedCharacter);
    } else {
      url.searchParams.delete("char");
    }

    window.history.replaceState(null, "", url.pathname + url.search);
  }, [activeSlide, introPhase, selectedCharacter]);

  useEffect(() => {
    return () => {
      if (musicTimeoutRef.current !== null) {
        window.clearTimeout(musicTimeoutRef.current);
      }
    };
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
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
        if (event.key === "Escape") setVideo(null);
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
        setNotesOpen((current) => !current);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [
    character,
    closeCharacter,
    handleTransitionComplete,
    introPhase,
    nextSlide,
    previousSlide,
    video,
  ]);

  return (
    <main className="deck">
      <div className="sr-only" aria-live="polite" aria-atomic="true">
        {introPhase === "deck"
          ? character
            ? `Ficha de personaje: ${character.name}`
            : `Slide ${activeSlide + 1} de ${slides.length}: ${slide.title}`
          : ""}
      </div>

      {introPhase === "deck" ? (
        <>
          <header className="topbar">
            <button
              className="brand"
              type="button"
              onClick={() => goToDeckSlide(0)}
              aria-label="Ir al inicio"
            >
              <span className="brand-mark brand-ok" aria-hidden="true" />
              <span>STRIVE.exe</span>
            </button>

            <SlideControls
              activeSlide={activeSlide}
              slideCount={slides.length}
              notesOpen={notesOpen}
              onPrevious={() => goToDeckSlide(activeSlide - 1)}
              onNext={() => goToDeckSlide(activeSlide + 1)}
              onToggleNotes={() => setNotesOpen((current) => !current)}
            />
          </header>

          <ProgressBar activeSlide={activeSlide} slideCount={slides.length} />
        </>
      ) : null}

      <AnimatePresence mode="wait">
        {introPhase === "opening" ? (
          <IntroOpeningVideo key="opening" onClose={() => setIntroPhase("splash")} />
        ) : introPhase === "splash" ? (
          <motion.section
            className="splash-shell"
            key="splash"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 1.04 }}
            transition={{ duration: 0.24 }}
          >
            <SlideView
              slide={slide}
              onNext={startPresentation}
              onOpenCharacter={openCharacter}
              onOpenVideo={setVideo}
              mode="splash"
            />
          </motion.section>
        ) : introPhase === "heaven-or-hell" ? (
          <HeavenOrHellTransition
            key="heaven-or-hell"
            onComplete={handleTransitionComplete}
          />
        ) : character ? (
          <motion.div
            key={character.slug}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -18 }}
            transition={{ duration: 0.22 }}
          >
            <CharacterDetail
              character={character}
              onBack={closeCharacter}
              onOpenVideo={setVideo}
            />
          </motion.div>
        ) : (
          <motion.section
            className="slide-shell"
            key={activeSlide}
            initial={{ opacity: 0, x: 28 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -28 }}
            transition={{ duration: 0.22 }}
          >
            <SlideView
              slide={slide}
              onNext={() => goToDeckSlide(activeSlide + 1)}
              onOpenCharacter={openCharacter}
              onOpenVideo={setVideo}
            />
          </motion.section>
        )}
      </AnimatePresence>

      {introPhase === "deck" ? (
        <SpeakerNotes isOpen={notesOpen} notes={slide.notes} />
      ) : null}

      <AnimatePresence>
        {introPhase === "heaven-or-hell" || introPhase === "deck" ? (
          <MusicPlayer
            isActive={musicStarted}
            isPaused={Boolean(video)}
            track={slide.type === "credits" ? "credits" : "main"}
          />
        ) : null}
      </AnimatePresence>

      <AnimatePresence>
        {video ? <VideoModal video={video} onClose={() => setVideo(null)} /> : null}
      </AnimatePresence>
    </main>
  );
}
