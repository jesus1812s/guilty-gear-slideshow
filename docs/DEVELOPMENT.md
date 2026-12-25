# Developing the slideshow

## Local setup

Use Node.js 24 and npm. Run `npm ci`, then `npm run dev`. Open http://localhost:3000. Arsenal ships through Fontsource, and Impact Strive is loaded from the repository. The build does not fetch Google Fonts.

## Presentation controls

| Input | Behavior |
| --- | --- |
| Left / Right | Previous / next slide |
| Space | Advance when focus is outside controls |
| N | Toggle notes on the audience screen |
| F | Toggle fullscreen where supported |
| Escape | Skip the opening or transition, close a video or return to the roster |
| Horizontal swipe | Navigate from a non-interactive area |
| Projector icon | Open a separate presenter window with notes, upcoming title, slide selector and playback dismissal |
| EN / ES | Switch languages without losing the current slide |
| BGM | Expand the embedded player. The adjacent control pauses or resumes music |

Allow pop-ups and move the presenter window to the private display **before** sharing the audience window. Leave N off to keep notes private. The presenter is a React portal into a second window on the same device. Closing the main tab ends the session.

## Content and routing

- `app/page.tsx` resolves one-based slide numbers and character slugs. A valid character takes priority over an inconsistent slide number. Invalid links start the opening.
- Try `/?slide=4`, `/?char=sol-badguy` and `/?slide=2&lang=en`. The deck updates the current history entry. Search and filters survive route changes inside the deck until reload.
- Edit both languages in `src/features/slideshow/data/slides.ts`. Add character data in `src/features/characters/data/characters.ts`, an English summary under the same slug in `english.ts`, and both PNGs under `public/characters/<slug>/`. Stats illustrate archetypes and are not official match data.
- The hooks in `src/features/slideshow/hooks/` manage navigation, input, intro timing and URL updates. `youtube.ts` loads the API and handles track selection. CSS is grouped by feature in `app/styles/` and imported in cascade order.
- Local MP4s use fast start. Preserve filenames and use `ffmpeg -i input.mp4 -map 0 -c copy -movflags +faststart output.mp4` for new compatible clips. Keep the original until you verify the output.
- YouTube requires connectivity. When the API fails, the fallback iframe may restart a track after a pause. Videos offer a retry action and a separate YouTube link. The opening can always be skipped.

## Verification

```sh
npm run lint
npm run typecheck
npm run build
npx playwright install chromium --only-shell
npm test
```

Playwright starts the production build on 127.0.0.1:3418. Rebuild after source changes. GitHub Actions runs the same checks on pushes and pull requests without a deployment step.

The suite blocks external requests and simulates the YouTube API for pause/resume tests. It exercises the keyboard, touch, fullscreen, presenter window, deep links, media errors and focus restoration. Axe checks WCAG A/AA rules on the seven main slides. Screenshots are written under `test-results/`. Logged FCP and load times are local samples, not field data.

Before publishing, verify live embeds, audio, captions, pop-up handling, keyboard focus inside third-party frames and real touch devices. Review redistribution permissions for local media. Credits and source IDs are in the repository README.
