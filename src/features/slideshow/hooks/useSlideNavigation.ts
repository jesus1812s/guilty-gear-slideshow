import { useCallback, useState } from "react";

export function useSlideNavigation(slideCount: number, initialSlide = 0) {
  const [activeSlide, setActiveSlide] = useState(() =>
    Math.max(0, Math.min(slideCount - 1, initialSlide)),
  );

  const goToSlide = useCallback(
    (nextSlide: number) => {
      setActiveSlide(Math.max(0, Math.min(slideCount - 1, nextSlide)));
    },
    [slideCount],
  );

  const nextSlide = useCallback(() => {
    setActiveSlide((current) => Math.min(slideCount - 1, current + 1));
  }, [slideCount]);

  const previousSlide = useCallback(() => {
    setActiveSlide((current) => Math.max(0, current - 1));
  }, []);

  return {
    activeSlide,
    goToSlide,
    nextSlide,
    previousSlide,
  };
}
