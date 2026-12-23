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
  const isFirst = activeSlide <= 0;
  const isLast = activeSlide >= slideCount - 1;
  const currentLabel = String(activeSlide + 1).padStart(2, "0");
  const totalLabel = String(slideCount).padStart(2, "0");

  return (
    <nav className="nav-actions" aria-label="Controles de presentacion">
      <span className="slide-counter" aria-hidden="true">
        {currentLabel} / {totalLabel}
      </span>
      <button
        className="icon-button"
        type="button"
        disabled={isFirst}
        aria-label="Slide anterior"
        title="Anterior"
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
        aria-label="Siguiente slide"
        title="Siguiente"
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
        aria-label={notesOpen ? "Ocultar notas" : "Mostrar notas"}
        title="Notas (N)"
        onClick={onToggleNotes}
      >
        N
      </button>
    </nav>
  );
}
