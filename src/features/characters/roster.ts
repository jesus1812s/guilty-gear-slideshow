import { createContext, useContext, useState } from "react";
import { characters } from "./data/characters";
import { englishCharacters } from "./data/english";
import type { CharacterArchetype } from "./types";
export function useRosterState(english: boolean) {
  const [query, setQuery] = useState("");
  const [activeArchetype, setActiveArchetype] = useState<
    "Todos" | CharacterArchetype
  >("Todos");
  const [lastSlug, setLastSlug] = useState<string | null>(null);
  return {
    query,
    setQuery,
    activeArchetype,
    setActiveArchetype,
    lastSlug,
    setLastSlug,
    characters: english ? englishCharacters : characters,
  };
}
export const RosterContext = createContext<ReturnType<
  typeof useRosterState
> | null>(null);
export function useRoster() {
  const state = useContext(RosterContext);
  if (!state) throw new Error("Missing roster provider");
  return state;
}
