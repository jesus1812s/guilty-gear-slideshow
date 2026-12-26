import { useEnglish } from "../locale";
import Image from "next/image";

type SlideControlsProps = {
  activeSlide: number;
  slideCount: number;
  notesOpen: boolean;
  onPrevious: () => void;
  onNext: () => void;
  onToggleNotes: () => void;
};

const arrowSrc = "/Strive_HUD/Battle_Xrd3_tex(HUD)/Hud_Icon_Arrow.png";

export function SlideControls({
  activeSlide,
  slideCount,
  notesOpen,
  onPrevious,
  onNext,
  onToggleNotes,
}: SlideControlsProps) {
  const en = useEnglish();
  const isFirst = activeSlide <= 0;
  const isLast = activeSlide >= slideCount - 1;
  const currentLabel = String(activeSlide + 1).padStart(2, "0");
  const totalLabel = String(slideCount).padStart(2, "0");

  return (
    <nav
      className="nav-actions"
      aria-label={en ? "Presentation controls" : "Controles de presentación"}
    >
      <span className="slide-counter" aria-hidden="true">
        {currentLabel} / {totalLabel}
      </span>
      <button
        className="icon-button"
        type="button"
        disabled={isFirst}
        aria-label={en ? "Previous slide" : "Diapositiva anterior"}
        title={en ? "Previous" : "Anterior"}
        onClick={onPrevious}
      >
        <Image
          className="nav-arrow-icon previous"
          src={arrowSrc}
          alt=""
          width={28}
          height={28}
        />
      </button>
      <button
        className="icon-button"
        type="button"
        disabled={isLast}
        aria-label={en ? "Next slide" : "Siguiente diapositiva"}
        title={en ? "Next" : "Siguiente"}
        onClick={onNext}
      >
        <Image
          className="nav-arrow-icon"
          src={arrowSrc}
          alt=""
          width={28}
          height={28}
        />
      </button>
      <button
        className={`icon-button ${notesOpen ? "is-active" : ""}`.trim()}
        type="button"
        aria-pressed={notesOpen}
        aria-label={
          en
            ? notesOpen
              ? "Hide notes"
              : "Show notes"
            : notesOpen
              ? "Ocultar notas"
              : "Mostrar notas"
        }
        title={en ? "Notes (N)" : "Notas (N)"}
        onClick={onToggleNotes}
      >
        N
      </button>
    </nav>
  );
}
