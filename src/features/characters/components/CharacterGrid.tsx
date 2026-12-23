"use client";

import { useMemo, useState } from "react";
import { characters } from "../data/characters";
import type { CharacterArchetype } from "../types";
import { CharacterCard } from "./CharacterCard";

type CharacterGridProps = {
  onOpenCharacter: (slug: string) => void;
};

type ArchetypeFilter = "Todos" | CharacterArchetype;

const archetypeFilters: ArchetypeFilter[] = [
  "Todos",
  "Balance",
  "Power",
  "Zoning",
  "Rushdown",
  "Unique",
  "One Shot",
  "Shooting",
];

export function CharacterGrid({ onOpenCharacter }: CharacterGridProps) {
  const [query, setQuery] = useState("");
  const [activeArchetype, setActiveArchetype] =
    useState<ArchetypeFilter>("Todos");

  const filteredCharacters = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();

    return characters.filter((character) => {
      const matchesArchetype =
        activeArchetype === "Todos" || character.archetype === activeArchetype;

      if (!matchesArchetype) {
        return false;
      }

      if (!normalizedQuery) {
        return true;
      }

      return (
        character.name.toLowerCase().includes(normalizedQuery) ||
        character.code.toLowerCase().includes(normalizedQuery) ||
        character.archetype.toLowerCase().includes(normalizedQuery)
      );
    });
  }, [activeArchetype, query]);

  return (
    <div className="roster-browser">
      <div className="roster-toolbar">
        <div className="roster-search-wrap">
          <label className="sr-only" htmlFor="roster-search">
            Buscar personaje
          </label>
          <input
            id="roster-search"
            className="roster-search"
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Buscar personaje..."
          />
          <span className="roster-count" aria-live="polite">
            {filteredCharacters.length} / {characters.length}
          </span>
        </div>

        <div
          className="roster-filters"
          role="group"
          aria-label="Filtrar por arquetipo"
        >
          {archetypeFilters.map((archetype) => (
            <button
              key={archetype}
              className={`roster-filter-chip ${
                activeArchetype === archetype ? "is-active" : ""
              }`.trim()}
              type="button"
              aria-pressed={activeArchetype === archetype}
              onClick={() => setActiveArchetype(archetype)}
            >
              <span>{archetype}</span>
            </button>
          ))}
        </div>
      </div>

      {filteredCharacters.length > 0 ? (
        <div className="character-grid">
          {filteredCharacters.map((character) => (
            <CharacterCard
              character={character}
              key={character.slug}
              onClick={() => onOpenCharacter(character.slug)}
            />
          ))}
        </div>
      ) : (
        <div className="roster-empty" role="status">
          No hay personajes que coincidan con &quot;{query.trim()}&quot;.
        </div>
      )}
    </div>
  );
}
