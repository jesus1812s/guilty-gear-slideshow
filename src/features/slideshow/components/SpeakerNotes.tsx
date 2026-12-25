import { useEnglish } from "../locale";
type SpeakerNotesProps = {
  isOpen: boolean;
  notes: string;
};

export function SpeakerNotes({ isOpen, notes }: SpeakerNotesProps) {
  const en = useEnglish();
  return (
    <aside
      className={`speaker-notes ${isOpen ? "is-open" : ""}`}
      aria-label={en ? "Speaker notes" : "Notas del presentador"}
      aria-hidden={!isOpen}
      inert={!isOpen}
    >
      <h3>{en ? "Notes" : "Notas"}</h3>
      <p>{notes}</p>
    </aside>
  );
}
