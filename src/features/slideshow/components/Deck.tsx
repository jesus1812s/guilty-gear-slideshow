"use client";

import { AnimatePresence, motion, MotionConfig } from "motion/react";
import { useCallback, useEffect, useState } from "react";
import { CharacterDetail } from "@/features/characters/components/CharacterDetail";
import { RosterContext, useRosterState } from "@/features/characters/roster";
import { usePresentationInput } from "../hooks/usePresentationInput";
import { usePresentationUrl } from "../hooks/usePresentationUrl";
import { useIntroSequence } from "../hooks/useIntroSequence";
import { English } from "../locale";

import { Presenter } from "./Presenter";
import { slides, englishSlides } from "../data/slides";
import { useSlideNavigation } from "../hooks/useSlideNavigation";
import type { VideoState } from "../types";
import { HeavenOrHellTransition } from "./HeavenOrHellTransition";
import { IntroOpeningVideo } from "./IntroOpeningVideo";
import { MusicPlayer } from "./MusicPlayer";
import { ProgressBar } from "./ProgressBar";
import { SlideControls } from "./SlideControls";
import { SlideView } from "./SlideView";
import { SpeakerNotes } from "./SpeakerNotes";
import { VideoModal } from "./VideoModal";

type DeckProps = {
  initialEnglish: boolean;
  initialSlide?: number;
  initialCharacter?: string | null;
  skipIntro?: boolean;
};

const charactersSlideIndex = slides.findIndex(
  (item) => item.type === "characters",
);

export function Deck({
  initialEnglish,
  initialSlide = 0,
  initialCharacter = null,
  skipIntro = false,
}: DeckProps) {
  const [en, setEn] = useState(initialEnglish);
  const roster = useRosterState(en);
  const { setLastSlug } = roster;
  const sequence = useIntroSequence(skipIntro);
  const { introPhase, setIntroPhase, startPresentation } = sequence;
  const [error, setError] = useState(false);
  const list = en ? englishSlides : slides;
  const fullscreen = async () => {
    try {
      if (document.fullscreenElement) await document.exitFullscreen();
      else await document.documentElement.requestFullscreen();
    } catch {
      setError(true);
    }
  };
  const { activeSlide, goToSlide, nextSlide, previousSlide } =
    useSlideNavigation(slides.length, initialSlide);
  const [notesOpen, setNotesOpen] = useState(false);
  const [selectedCharacter, setSelectedCharacter] = useState<string | null>(
    initialCharacter,
  );
  const [video, setVideo] = useState<VideoState | null>(null);
  const slide = list[activeSlide];
  const character = roster.characters.find((c) => c.slug === selectedCharacter);
  const openCharacter = useCallback(
    (slug: string) => {
      setNotesOpen(false);
      setLastSlug(slug);
      setSelectedCharacter(slug);
    },
    [setLastSlug],
  );

  const closeCharacter = useCallback(() => {
    setSelectedCharacter(null);
    if (charactersSlideIndex !== -1) {
      goToSlide(charactersSlideIndex);
    }
  }, [goToSlide]);

  const goToDeckSlide = useCallback(
    (nextIndex: number) => {
      setSelectedCharacter(null);
      goToSlide(nextIndex);
    },
    [goToSlide],
  );

  const toggleNotes = () => setNotesOpen((current) => !current);
  usePresentationUrl(activeSlide, selectedCharacter, en, introPhase === "deck");
  usePresentationInput({
    ...sequence,
    character: !!character,
    video: !!video,
    closeCharacter,
    closeVideo: () => setVideo(null),
    nextSlide,
    previousSlide,
    toggleNotes,
    fullscreen,
  });
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [activeSlide]);
  return (
    <English.Provider value={en}>
      <RosterContext.Provider value={roster}>
        <MotionConfig reducedMotion="user">
          <main className="deck">
            {error && (
              <button
                aria-live="assertive"
                className="screen-error"
                onClick={() => setError(false)}
              >
                {en
                  ? "Fullscreen unavailable"
                  : "Pantalla completa no disponible"}{" "}
                ×
              </button>
            )}
            <div className="sr-only" aria-live="polite" aria-atomic="true">
              {introPhase === "deck"
                ? character
                  ? `${en ? "Character" : "Ficha de personaje"}: ${character.name}`
                  : `${en ? "Slide" : "Diapositiva"} ${activeSlide + 1} ${en ? "of" : "de"} ${slides.length}: ${slide.title}`
                : ""}
            </div>

            {introPhase === "deck" ? (
              <>
                <header className="topbar">
                  <button
                    className="brand"
                    type="button"
                    onClick={() => goToDeckSlide(0)}
                    aria-label={en ? "Home" : "Ir al inicio"}
                  >
                    <span className="brand-mark brand-ok" aria-hidden="true" />
                    <span>STRIVE.exe</span>
                  </button>

                  <div className="deck-tools">
                    <button
                      className="icon-button"
                      aria-label={en ? "Español" : "English"}
                      onClick={() => setEn(!en)}
                    >
                      {en ? "ES" : "EN"}
                    </button>
                    <Presenter
                      slides={list}
                      index={activeSlide}
                      name={character?.name}
                      navigate={goToDeckSlide}
                      closeVideo={video ? () => setVideo(null) : undefined}
                    />
                    <button
                      className="icon-button"
                      title={en ? "Fullscreen (F)" : "Pantalla completa (F)"}
                      aria-label={en ? "Fullscreen" : "Pantalla completa"}
                      onClick={fullscreen}
                    >
                      ⛶
                    </button>
                    <SlideControls
                      activeSlide={activeSlide}
                      slideCount={slides.length}
                      notesOpen={notesOpen}
                      onPrevious={() => goToDeckSlide(activeSlide - 1)}
                      onNext={() => goToDeckSlide(activeSlide + 1)}
                      onToggleNotes={toggleNotes}
                    />
                  </div>
                </header>

                <ProgressBar
                  activeSlide={activeSlide}
                  slideCount={slides.length}
                />
              </>
            ) : null}

            <AnimatePresence mode="wait">
              {introPhase === "opening" ? (
                <IntroOpeningVideo
                  key="opening"
                  onClose={() => setIntroPhase("splash")}
                />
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
                  onComplete={sequence.handleTransitionComplete}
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
                  isActive={sequence.musicStarted}
                  isPaused={Boolean(video)}
                  track={slide.type === "credits" ? "credits" : "main"}
                />
              ) : null}
            </AnimatePresence>

            <AnimatePresence>
              {video ? (
                <VideoModal video={video} onClose={() => setVideo(null)} />
              ) : null}
            </AnimatePresence>
          </main>
        </MotionConfig>
      </RosterContext.Provider>
    </English.Provider>
  );
}
