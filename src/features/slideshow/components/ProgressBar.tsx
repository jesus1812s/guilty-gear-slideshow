type ProgressBarProps = {
  activeSlide: number;
  slideCount: number;
};

export function ProgressBar({ activeSlide, slideCount }: ProgressBarProps) {
  const safeCount = Math.max(0, slideCount);
  const current = safeCount > 0 ? Math.min(safeCount, activeSlide + 1) : 0;
  const percentage = safeCount > 0 ? (current / safeCount) * 100 : 0;

  return (
    <div
      className="progress"
      role="progressbar"
      aria-label="Progreso de la presentacion"
      aria-valuemin={1}
      aria-valuemax={Math.max(1, safeCount)}
      aria-valuenow={current}
    >
      <div className="progress-fill" style={{ width: `${percentage}%` }} />
    </div>
  );
}
