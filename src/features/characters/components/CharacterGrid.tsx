"use client";

import { useMemo } from "react";
import { useRoster } from "../roster";
import { useEnglish } from "../../slideshow/locale";
import type { CharacterArchetype } from "../types";
import { CharacterCard } from "./CharacterCard";

type CharacterGridProps = {
  onOpenCharacter: (slug: string) => void;
};

type ArchetypeFilter = "Todos" | CharacterArchetype;

export function CharacterGrid({ onOpenCharacter }: CharacterGridProps) {
  const en = useEnglish();
  const {
    query,
    setQuery,
    activeArchetype,
    setActiveArchetype,
    lastSlug,
    characters,
  } = useRoster();
  const archetypeFilters: ArchetypeFilter[] = [
    "Todos",
    ...new Set(characters.map((c) => c.archetype)),
  ];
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
  }, [activeArchetype, query, characters]);

  return (
    <div className="roster-browser">
      <div className="roster-toolbar">
        <div className="roster-search-wrap">
          <label className="sr-only" htmlFor="roster-search">
            {en ? "Search characters" : "Buscar personaje"}
          </label>
          <input
            id="roster-search"
            className="roster-search"
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder={en ? "Search characters…" : "Buscar personaje…"}
          />
          <span className="roster-count" aria-live="polite">
            {filteredCharacters.length} / {characters.length}
          </span>
        </div>

        <div
          className="roster-filters"
          role="group"
          aria-label={en ? "Filter by archetype" : "Filtrar por arquetipo"}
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
              <span>{archetype === "Todos" && en ? "All" : archetype}</span>
            </button>
          ))}
        </div>
      </div>

      {filteredCharacters.length > 0 ? (
        <div className="character-grid">
          {filteredCharacters.map((character) => (
            <CharacterCard
              autoFocus={lastSlug === character.slug}
              character={character}
              key={character.slug}
              onClick={() => onOpenCharacter(character.slug)}
            />
          ))}
        </div>
      ) : (
        <div className="roster-empty" role="status">
          {en
            ? "No matching characters."
            : "No hay personajes que coincidan con los filtros."}
        </div>
      )}
    </div>
  );
}
