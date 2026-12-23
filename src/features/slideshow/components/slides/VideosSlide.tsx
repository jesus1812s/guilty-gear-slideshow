import Image from "next/image";
import type { Slide, VideoState } from "../../types";

type VideosSlideProps = {
  slide: Extract<Slide, { type: "videos" }>;
  onOpenVideo: (video: VideoState) => void;
};

function getThumbnailSrc(kind: VideoState["kind"], src: string) {
  if (kind !== "youtube") {
    return null;
  }

  return `https://img.youtube.com/vi/${src}/hqdefault.jpg`;
}

export function VideosSlide({ slide, onOpenVideo }: VideosSlideProps) {
  return (
    <article className="slide full">
      <div>
        <div className="kicker">{slide.kicker}</div>
        <h2>{slide.title}</h2>
        <p>{slide.copy}</p>
        <div className="video-strip">
          {slide.videos.map(([title, kind, src, start]) => {
            const thumbnailSrc = getThumbnailSrc(kind, src);

            return (
              <button
                className="video-tile"
                key={`${kind}-${src}-${start ?? 0}`}
                type="button"
                onClick={() => onOpenVideo({ kind, src, start })}
              >
                {thumbnailSrc ? (
                  <Image
                    className="video-thumbnail"
                    src={thumbnailSrc}
                    alt=""
                    fill
                    sizes="(max-width: 900px) 100vw, (max-width: 1180px) 50vw, 33vw"
                  />
                ) : (
                  <span className="video-thumbnail video-thumbnail-fallback" />
                )}
                <strong className="video-title">{title}</strong>
              </button>
            );
          })}
        </div>
      </div>
    </article>
  );
}
