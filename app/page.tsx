import { characters } from "@/features/characters/data/characters";
import { Deck } from "@/features/slideshow/components/Deck";
import { slides } from "@/features/slideshow/data/slides";

type SearchParams = Promise<{
  lang?: string | string[];
  char?: string | string[];
  slide?: string | string[];
}>;

function firstParam(value: string | string[] | undefined) {
  return Array.isArray(value) ? value[0] : value;
}

export default async function Home({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  const params = await searchParams;
  const charParam = firstParam(params.char);
  const slideParam = firstParam(params.slide);

  const matchedCharacter = charParam
    ? (characters.find((item) => item.slug === charParam)?.slug ?? null)
    : null;

  const parsedSlide =
    slideParam && /^[1-9]\d*$/.test(slideParam)
      ? Number(slideParam)
      : Number.NaN;
  const hasValidSlide =
    Number.isInteger(parsedSlide) &&
    parsedSlide >= 1 &&
    parsedSlide <= slides.length;

  const charactersSlideIndex = slides.findIndex(
    (item) => item.type === "characters",
  );

  const initialSlide =
    matchedCharacter && charactersSlideIndex !== -1
      ? charactersSlideIndex
      : hasValidSlide
        ? parsedSlide - 1
        : 0;

  const skipIntro = Boolean(matchedCharacter || hasValidSlide);

  return (
    <Deck
      initialEnglish={firstParam(params.lang) === "en"}
      initialSlide={initialSlide}
      initialCharacter={matchedCharacter}
      skipIntro={skipIntro}
    />
  );
}
