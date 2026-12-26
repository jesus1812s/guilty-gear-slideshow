import { useEnglish } from "../../slideshow/locale";
const labels: Record<string, string> = {
  Damage: "Daño",
  Pressure: "Presión",
  Range: "Alcance",
  Difficulty: "Dificultad",
};
type StatMeterProps = {
  label: string;
  value: number;
};

export function StatMeter({ label, value }: StatMeterProps) {
  const title = useEnglish() ? label : (labels[label] ?? label);
  return (
    <div className="stat-row">
      <strong>{title}</strong>
      <div
        className="meter"
        role="meter"
        aria-label={title}
        aria-valuenow={value}
        aria-valuemin={0}
        aria-valuemax={100}
      >
        <span style={{ width: `${value}%` }} />
      </div>
    </div>
  );
}
