import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import type { Slide } from "../types";
import { useEnglish } from "../locale";

type Props = {
  slides: Slide[];
  index: number;
  name?: string;
  navigate: (index: number) => void;
  closeVideo?: () => void;
};
export function Presenter({
  slides,
  index,
  name,
  navigate,
  closeVideo,
}: Props) {
  const en = useEnglish();
  const [popup, setPopup] = useState<Window | null>(null);
  const [blocked, setBlocked] = useState(false);
  const title = en ? "Presenter view" : "Modo presentador";
  function open() {
    if (popup && !popup.closed) {
      popup.focus();
      return;
    }
    const win = window.open("", "_blank", "popup,width=720,height=640");
    setBlocked(!win);
    if (!win) return;
    const style = win.document.createElement("style");
    style.textContent = `body{background:#100d0b;color:#fff6dd;font:20px/1.45 system-ui;margin:5vw}small{color:#f4b734;text-transform:uppercase;letter-spacing:.1em}h1{line-height:1.05;border-left:7px solid #e11922;padding-left:16px}button,select{font:inherit;background:#241d19;border:1px solid #998976;color:inherit;padding:10px;cursor:pointer;margin:6px 6px 6px 0;max-width:100%}button:disabled{opacity:.45}button:focus-visible,select:focus-visible{outline:3px solid gold}`;
    win.document.head.append(style, win.document.createElement("title"));
    setPopup(win);
  }
  useEffect(() => {
    if (!popup) return;
    const close = () => popup.close();
    const clear = () => setPopup(null);
    popup.addEventListener("pagehide", clear);
    window.addEventListener("pagehide", close);
    return () => {
      window.removeEventListener("pagehide", close);
      popup.removeEventListener("pagehide", clear);
      close();
    };
  }, [popup]);
  useEffect(() => {
    if (popup && !popup.closed) {
      popup.document.querySelector("title")?.replaceChildren(title);
      popup.document.documentElement.setAttribute("lang", en ? "en" : "es");
    }
  }, [popup, title, en]);
  return (
    <>
      <button
        type="button"
        className="icon-button"
        title={title}
        aria-label={title}
        onClick={open}
      >
        <svg
          width="22"
          height="22"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          aria-hidden="true"
        >
          <path d="M2 3h20M4 3v12h16V3M12 15v6m-5 0 5-5 5 5" />
        </svg>
      </button>
      {blocked && (
        <span role="alert" className="screen-error">
          {en
            ? "Allow pop-ups and try again"
            : "Permite ventanas emergentes y vuelve a intentar"}
        </span>
      )}
      {popup &&
        !popup.closed &&
        createPortal(
          <main>
            <small>
              {title} · {index + 1} / {slides.length}
            </small>
            <h1 aria-live="polite">{name ?? slides[index].title}</h1>
            <p>{slides[index].notes}</p>
            <p>
              <small>{en ? "Next" : "Siguiente"}</small>
              <br />
              {slides[index + 1]?.title ?? "—"}
            </p>
            {closeVideo ? (
              <button onClick={closeVideo}>
                {en ? "Close video" : "Cerrar video"}
              </button>
            ) : (
              <>
                <button disabled={!index} onClick={() => navigate(index - 1)}>
                  ← {en ? "Previous" : "Anterior"}
                </button>
                <button
                  disabled={!slides[index + 1]}
                  onClick={() => navigate(index + 1)}
                >
                  {en ? "Next" : "Siguiente"} →
                </button>
                <br />
                <select
                  aria-label={en ? "Jump to" : "Ir a"}
                  value={index}
                  onChange={(e) => navigate(Number(e.target.value))}
                >
                  {slides.map((slide, i) => (
                    <option key={i} value={i}>
                      {i + 1} · {slide.title}
                    </option>
                  ))}
                </select>
              </>
            )}
          </main>,
          popup.document.body,
        )}
    </>
  );
}
