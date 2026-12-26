import { motion } from "motion/react";
import Image from "next/image";
import type { Character } from "../types";

type CharacterCardProps = {
  character: Pick<
    Character,
    "archetype" | "chibiSrc" | "code" | "name" | "short"
  >;
  autoFocus: boolean;
  onClick: () => void;
};

export function CharacterCard({
  character,
  onClick,
  autoFocus,
}: CharacterCardProps) {
  return (
    <motion.button
      autoFocus={autoFocus}
      className="character-card"
      data-code={character.code}
      type="button"
      onClick={onClick}
      whileHover={{ y: -6 }}
      whileTap={{ scale: 0.98 }}
      transition={{ type: "spring", stiffness: 240, damping: 18 }}
    >
      <span className="character-chibi-frame">
        <Image
          className="character-chibi"
          src={character.chibiSrc}
          alt=""
          width={150}
          height={124}
        />
      </span>
      <strong>{character.name}</strong>
      <span>{character.archetype}</span>
      <span className="tooltip">{character.short}</span>
    </motion.button>
  );
}
