import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { characters } from "../src/features/characters/data/characters";
import { englishCharacters } from "../src/features/characters/data/english";
import { slides } from "../src/features/slideshow/data/slides";
import { existsSync } from "node:fs";

test.beforeEach(async ({ page }) => {
  await page.route(/^https:\/\//, (route) => route.abort());
  await page.route("**/_next/image?url=https*", (route) => route.abort());
});
test("content and media integrity", () => {
  expect(new Set(characters.map((c) => c.slug)).size).toBe(characters.length);
  for (const c of englishCharacters) {
    expect(c.bio).toBeTruthy();
    for (const src of [c.portraitSrc, c.chibiSrc])
      expect(existsSync("public" + src)).toBe(true);
  }

  for (const match of JSON.stringify([characters, slides]).matchAll(
    /"(\/videos\/[^"]+)"/g,
  ))
    expect(existsSync("public" + match[1]), match[1]).toBe(true);
});
test("invalid URL, opening, intro and keyboard", async ({ page }) => {
  await page.goto("/?slide=4abc");
  await page.getByText("Saltar intro").click();
  await page.getByLabel("Empezar presentación").click();
  await expect(page.locator("h1")).toBeVisible();
  await page.keyboard.press("ArrowLeft");
  await expect(page).toHaveURL(/slide=1/);
  await page.keyboard.press("ArrowRight");
  await expect(page.getByText("¿Qué es Strive?")).toBeVisible();
  await page.keyboard.press("n");
  await expect(page.getByLabel("Notas del presentador")).toBeVisible();
});
test("URL precedence and locale", async ({ page }) => {
  await page.goto("/?slide=7&char=sol-badguy");
  await expect(page).toHaveURL(/slide=4/);
  await page.getByLabel("English").click();
  await expect(page.getByText("Ruthless brawler")).toBeVisible();
  await page.reload();
  await expect(page.locator("html")).toHaveAttribute("lang", "en");
  await page.keyboard.press("Escape");
  await expect(page.getByRole("searchbox")).toBeVisible();
});
test("roster retains filters and focus", async ({ page }) => {
  await page.goto("/?slide=4");
  await page.getByRole("button", { name: "Rushdown", exact: true }).click();
  const input = page.getByRole("searchbox");
  await input.fill("Giovanna");
  const card = page.locator(".character-card");
  await expect(card).toHaveCount(1);
  await card.click();
  await expect(page.locator(".back-link")).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(input).toHaveValue("Giovanna");
  await expect(
    page.getByRole("button", { name: "Rushdown", exact: true }),
  ).toHaveAttribute("aria-pressed", "true");
  await expect(card).toBeFocused();
});
test("local video failure, retry, focus and paused music", async ({ page }) => {
  await page.route("**/*.mp4", (route) => route.abort());
  await page.goto("/?slide=3");
  await page.getByLabel("Pausar música").click();
  const launch = page.getByLabel("Reproducir video: Roman Cancel");
  await launch.click();
  await expect(page.locator(".video-error")).toContainText("video local");
  await page.unroute("**/*.mp4");
  await page.getByText("Reintentar").click();
  await expect(page.locator("video")).toHaveCount(1);
  await page.keyboard.press("Escape");
  await expect(launch).toBeFocused();
  await expect(page.getByLabel("Reproducir música")).toBeEnabled();
});
test("presenter controls stay in sync", async ({ page }) => {
  await page.goto("/?slide=2");
  const opened = page.waitForEvent("popup");
  await page.getByLabel("Modo presentador").click();
  const win = await opened;
  await expect(win.locator("h1")).toHaveText("¿Qué es Strive?");
  await win.getByRole("button", { name: /Siguiente/ }).click();
  await expect(page).toHaveURL(/slide=3/);
  await win.locator("select").selectOption(String(slides.length - 1));
  await expect(page.locator(".credits-slide")).toBeVisible();
  await expect(page.getByLabel("Siguiente diapositiva")).toBeDisabled();
  await win.close();
});
test("mobile swipe, fullscreen and layout", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto("/?slide=1");
  await page.getByLabel("Pantalla completa").click();
  await expect
    .poll(() => page.evaluate(() => !!document.fullscreenElement))
    .toBe(true);
  await page.keyboard.press("f");
  await expect
    .poll(() => page.evaluate(() => !!document.fullscreenElement))
    .toBe(false);
  await page.locator("h1").evaluate((el) => {
    const touch = (clientX: number) =>
      new Touch({ identifier: 1, target: el, clientX, clientY: 200 });
    el.dispatchEvent(
      new TouchEvent("touchstart", { bubbles: true, touches: [touch(300)] }),
    );
    el.dispatchEvent(
      new TouchEvent("touchend", {
        bubbles: true,
        changedTouches: [touch(80)],
      }),
    );
  });
  await expect(page).toHaveURL(/slide=2/);
  for (const slide of [2, 3, 4, 5, 6, 7]) {
    await page.goto("/?slide=" + slide);
    if (slide === 4) {
      await page.waitForFunction(
        () =>
          getComputedStyle(document.querySelector(".slide-shell")!).opacity ===
          "1",
      );
      await page.screenshot({ path: test.info().outputPath("mobile.png") });
    }
    await expect(page.locator("article")).toBeVisible();
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth),
    ).toBeLessThanOrEqual(375);
  }
});
for (const [index] of slides.entries())
  test("accessibility and timing on slide " + (index + 1), async ({ page }) => {
    const slide = index + 1;
    await page.goto("/?slide=" + slide);
    await page.waitForFunction(
      () =>
        document.fonts.status === "loaded" &&
        document.querySelector(".slide-shell")?.getBoundingClientRect().x === 0,
    );
    await page.waitForFunction(
      () =>
        getComputedStyle(document.querySelector(".slide-shell")!).opacity ===
        "1",
    );
    await page.screenshot({ path: test.info().outputPath("slide.png") });
    const { violations } = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
      .analyze();
    console.log(
      await page.evaluate(() => ({
        fcp: performance.getEntriesByName("first-contentful-paint")[0]
          ?.startTime,
        load: performance.getEntriesByType("navigation")[0].duration,
      })),
    );
    expect(
      violations.map((v) => [
        v.id,
        v.nodes[0].target,
        v.nodes[0].failureSummary,
      ]),
    ).toEqual([]);
  });
test("music controls leave the hero actions clear", async ({ page }) => {
  await page.goto("/?slide=1");
  await page.getByLabel("Pausar música").waitFor();
  for (const width of [1280, 1024, 768, 375]) {
    await page.setViewportSize({ width, height: 720 });
    await expect
      .poll(() =>
        page.locator(".music-player").evaluate((el) => {
          const a = el.getBoundingClientRect();
          return [
            ...document.querySelectorAll(".cta-row button,.topbar button"),
          ].every((b) => {
            const r = b.getBoundingClientRect();
            return (
              r.bottom <= a.top ||
              r.top >= a.bottom ||
              r.right <= a.left ||
              r.left >= a.right
            );
          });
        }),
      )
      .toBe(true);
  }
});
test("YouTube API pauses behind a video and resumes on close", async ({
  page,
}) => {
  await page.route("https://www.youtube.com/iframe_api", (route) =>
    route.fulfill({
      contentType: "application/javascript",
      body: `
 window.YT={Player:class{
 constructor(el,config){queueMicrotask(()=>config.events.onReady({target:this}))}
 setVolume(){}
 pauseVideo(){document.body.dataset.playback="paused"}
 playVideo(){document.body.dataset.playback="playing"}
 destroy(){}
 }}
 window.onYouTubeIframeAPIReady()
 `,
    }),
  );
  await page.goto("/?slide=1");
  const body = page.locator("body");
  await expect(body).toHaveAttribute("data-playback", "playing");
  await page.getByText("Ver tráiler").click();
  await expect(body).toHaveAttribute("data-playback", "paused");
  await expect(page.getByText("Ver en YouTube")).toHaveAttribute(
    "href",
    /RVd6vhFhYiM/,
  );
  await page.getByText("Reintentar").click();
  await page.getByLabel("Cerrar video").click();
  await expect(body).toHaveAttribute("data-playback", "playing");
});
