import { useEffect } from "react";
export function usePresentationUrl(
  activeSlide: number,
  selectedCharacter: string | null,
  english: boolean,
  enabled: boolean,
) {
  useEffect(() => {
    document.documentElement.lang = english ? "en" : "es";
    if (!enabled) return;
    const url = new URL(window.location.href);
    if (english) url.searchParams.set("lang", "en");
    else url.searchParams.delete("lang");
    url.searchParams.set("slide", String(activeSlide + 1));

    if (selectedCharacter) {
      url.searchParams.set("char", selectedCharacter);
    } else {
      url.searchParams.delete("char");
    }

    window.history.replaceState(null, "", url.pathname + url.search + url.hash);
  }, [activeSlide, selectedCharacter, english, enabled]);
}
