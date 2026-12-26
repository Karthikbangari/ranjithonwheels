import { readFileSync } from "node:fs";
import { expect, test } from "@playwright/test";
import { countries } from "../src/content/journey";

const pages = ["/", "/story", "/journey", "/archive", "/record", "/contact", "/visa", "/support", "/journey/india", "/journey/united-arab-emirates"].flatMap((path) => [path, `/te${path === "/" ? "" : path}`]);

for (const path of pages) {
  test(`${path}: one h1, no sideways scroll, every image loads, no outside profiles`, async ({ page }) => {
    const failed: string[] = [];
    page.on("response", (response) => response.status() >= 400 && failed.push(response.url()));
    await page.goto(path);
    await expect(page.locator("h1")).toHaveCount(1);
    await expect(page).toHaveTitle(/Ranjith on Wheels|రంజిత్ ఆన్ వీల్స్/);
    await expect(page.locator("html")).toHaveAttribute("lang", path.startsWith("/te") ? "te" : "en");
    const width = await page.evaluate(() => [document.documentElement.scrollWidth, window.innerWidth]);
    expect(width[0]).toBeLessThanOrEqual(width[1]);
    await expect(page.locator('a[href*="youtu"], a[href*="instagram"], iframe')).toHaveCount(0);
    expect(failed).toEqual([]);
  });
}

test("all 34 country pages open with a real photograph and their story", async ({ page }) => {
  test.setTimeout(120_000);
  for (const country of countries) {
    await page.goto(`/journey/${country.slug}`);
    await expect(page.getByRole("heading", { level: 1, name: country.name })).toBeVisible();
    await expect(page.getByText(country.story[0])).toBeAttached();
    const cover = page.locator("main img").first();
    await expect
      .poll(() => cover.evaluate((img: HTMLImageElement) => img.complete && img.naturalWidth), { message: country.slug })
      .toBeTruthy();
    const box = await cover.boundingBox();
    expect(box!.width, country.slug).toBeGreaterThan(250);
    expect(box!.height, country.slug).toBeGreaterThan(200);
  }
});

test("the hero: both wheels turn, by click, by key and by hand", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Ranjith on Wheels: He lost his father. Then he picked up a bicycle.");
  const front = page.locator('[data-reel="hard"]'), back = page.locator('[data-reel="good"]');
  const up = (wheel: typeof front) => wheel.locator("[data-shot]").evaluateAll((all) => all.filter((el) => getComputedStyle(el).visibility === "visible").map((el) => (el as HTMLElement).dataset.shot).join());
  // They spin in by themselves, then rest on the first photograph.
  await expect.poll(() => up(front), { timeout: 9000 }).toBe("0");
  await expect.poll(() => up(back), { timeout: 9000 }).toBe("0");
  await back.click();
  await expect.poll(() => up(back)).toBe("1");
  await expect(page.locator("[data-lift]")).toContainText("Cherry blossom, Japan");
  await front.focus();
  await page.keyboard.press("Enter");
  await expect.poll(() => up(front)).toBe("1");
  const box = (await back.boundingBox())!;
  const x = box.x + box.width / 2, y = box.y + box.height / 2, r = box.width * 0.35;
  await page.mouse.move(x + r, y);
  await page.mouse.down();
  for (let i = 1; i <= 20; i++) await page.mouse.move(x + r * Math.cos(i * 0.1), y + r * Math.sin(i * 0.1));
  await page.mouse.up();
  await expect.poll(() => up(back)).toMatch(/^[2-5]$/);
});

test("one day: dawn, the cover, then the stone, forwards and back", async ({ page }) => {
  await page.goto("/");
  const stage = page.locator('[data-part="stage"]');
  // Counted from where the day begins, below the hero.
  const go = (screens: number) => stage.evaluate((el, s) => {
    // `s` counts the screens of a computer; a phone gets through the same day in fewer.
    const day = el.parentElement!;
    window.scrollTo({ top: day.offsetTop + (s / 13.95) * (day.offsetHeight - window.innerHeight), behavior: "instant" });
  }, screens);
  await go(0);
  await expect(stage).toHaveAttribute("data-scene", "dawn");
  await expect(stage.locator('[data-part="clock"]')).toHaveText("4:00");
  await go(3.2);
  await expect(stage).toHaveAttribute("data-scene", "cover");
  // How far down (in screens) each day stands still.
  const stops: [number, string][] = [[5.3, "Every hard day"], [6.5, "borrowed uniform"], [7.6, "bus fare"], [8.8, "made it"], [9.9, "drunk driver"], [11.1, "father"], [12.2, "Now live"], [13.6, "Made under pressure"]];
  for (const [screens, words] of [...stops, stops[1]]) {
    await go(screens);
    await expect(stage.locator("[data-on]")).toHaveCount(1);
    await expect(stage.locator("[data-on]")).toContainText(words);
  }
  await go(13.6);
  await expect(stage.locator("[data-shining]")).toHaveCount(24);
  await stage.getByRole("link", { name: "Read his whole story" }).click();
  await expect(page).toHaveURL(/story$/);
});

test("would you turn back: every choice gets a true answer, then a score", async ({ page }) => {
  await page.goto("/");
  const stage = page.locator("[data-turn] [aria-live]"), now = stage.locator("article[data-on]");
  const answers: [string, string][] = [["Keep going", "So did he."], ["Turn back", "Then you never see this."], ["Keep going", "First, he waited."], ["Keep going", "So did he."], ["Turn back", "Then you never see this."], ["Turn back", "He had to. But he came back."]];
  for (const [choice, answer] of answers) {
    await now.getByRole("button", { name: choice }).click();
    await expect(now.getByRole("heading", { name: answer })).toBeVisible();
    await now.getByRole("button", { name: /next moment|how it ends/ }).click();
  }
  await expect(stage.getByRole("heading", { name: "You kept going 3 times out of six." })).toBeVisible();
  // Nothing may slip sideways inside the stage.
  expect(await stage.evaluate((el) => [el.scrollLeft, el.scrollTop])).toEqual([0, 0]);
  await stage.getByRole("button", { name: "Choose again" }).click();
  await expect(now).toContainText("Day 1");
});

test("six worlds: one is open at a time, and leads to its countries", async ({ page }) => {
  await page.goto("/");
  const worlds = page.locator("#worlds");
  await worlds.getByRole("button", { name: "Europe" }).click();
  await expect(worlds.locator("li[data-open]")).toHaveCount(1);
  await worlds.getByRole("link", { name: "Italy" }).click();
  await expect(page).toHaveURL(/journey\/italy$/);
});

test("the one-page file fits one sheet of A4", async ({ page, browserName }) => {
  test.skip(browserName !== "chromium", "only Chromium can print to PDF");
  for (const path of ["/visa", "/te/visa"]) {
    await page.goto(path);
    const pdf = (await page.pdf({ preferCSSPageSize: true, printBackground: true })).toString("latin1");
    expect(pdf.match(/\/Type\s*\/Page\b(?!s)/g), path).toHaveLength(1);
  }
});

test("on a phone, the strips and the worlds move with a finger, and photographs come in a tall crop", async ({ page, isMobile }) => {
  test.skip(!isMobile, "touch screens only");
  await page.goto("/");
  const strips = page.locator("[data-window]");
  await expect.poll(() => strips.first().evaluate((el) => el.scrollWidth > el.clientWidth * 2 && getComputedStyle(el).overflowX)).toBe("auto");
  await strips.first().evaluate((el) => el.scrollTo({ left: 300, behavior: "instant" }));
  expect(await strips.first().evaluate((el) => el.scrollLeft)).toBeGreaterThan(100);
  const list = page.locator("#worlds ul").first();
  await list.scrollIntoViewIfNeeded();
  const swipe = (dx: number) => list.evaluate((el, dx) => {
    for (const [type, x] of [["pointerdown", 200], ["pointerup", 200 + dx]] as const) el.dispatchEvent(new PointerEvent(type, { bubbles: true, pointerType: "touch", clientX: x, clientY: 300 }));
  }, dx);
  await swipe(-120);
  await expect(page.locator("#worlds li[data-open]")).toContainText("Into the smoke");
  await swipe(120);
  await expect(page.locator("#worlds li[data-open]")).toContainText("Over the high passes");
  expect(await page.locator("#turn img").first().evaluate((img: HTMLImageElement) => { img.loading = "eager"; return img.decode().then(() => img.currentSrc); })).toContain("tall");
});

test("nothing on the site mentions a book", async ({ page }) => {
  for (const path of ["/", "/te", "/story", "/record", "/te/record", "/archive", "/journey/india", "/te/journey/india", "/contact"]) {
    await page.goto(path);
    expect(await page.locator("html").innerHTML(), path).not.toMatch(/\bbook\b|Indian Cyclist|పుస్తక/i);
  }
});

test("the language switch keeps the page, both ways", async ({ page }) => {
  await page.goto("/journey/japan");
  await page.getByRole("link", { name: "తెలుగు" }).click();
  await expect(page).toHaveURL(/\/te\/journey\/japan$/);
  await expect(page.getByRole("heading", { level: 1, name: "జపాన్" })).toBeVisible();
  await page.getByRole("link", { name: "English" }).click();
  await expect(page).toHaveURL(/localhost:3000\/journey\/japan$/);
});

test("every link on a Telugu page stays in Telugu", async ({ page }) => {
  await page.goto("/te");
  const strays = await page.locator('a[href^="/"]:not([hreflang])').evaluateAll((all) => all.map((a) => a.getAttribute("href")!).filter((href) => !/^\/te(\/|$)/.test(href)));
  expect(strays).toEqual([]);
});

test("the wheel at the top of a page opens until its photograph fills the screen", async ({ page }) => {
  await page.goto("/journey/mongolia");
  const p = () => page.locator("main section").first().evaluate((el) => Number(getComputedStyle(el).getPropertyValue("--p")));
  await expect.poll(p).toBeLessThan(0.05);
  await page.evaluate(() => window.scrollTo({ top: window.innerHeight * 1.3, behavior: "instant" }));
  await expect.poll(p).toBeGreaterThan(0.95);
});

test("the wheel turns to a country, and the photograph opens it", async ({ page }) => {
  await page.goto("/");
  const wheel = page.locator("#journey");
  await wheel.evaluate((el) => {
    const top = el.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({ top: top + (el.clientHeight - window.innerHeight) * (0.13 + (9 / 33) * 0.75), behavior: "instant" });
  });
  await expect(wheel.locator("[data-plate]")).toContainText("Japan");
  await wheel.getByRole("link", { name: "Japan" }).click();
  await expect(page).toHaveURL(/journey\/japan$/);
  await expect(page.getByRole("heading", { level: 1, name: "Japan" })).toBeVisible();
});

test("the map: choosing, stepping and looking closer", async ({ page }) => {
  await page.goto("/journey");
  const card = page.locator("[aria-live]").first();
  await page.getByRole("button", { name: "Mongolia" }).click();
  await expect(card.getByRole("heading", { name: "Mongolia" })).toBeVisible();
  await card.getByRole("button", { name: "Next country" }).click();
  await expect(card.getByRole("heading", { name: "Australia" })).toBeVisible();
  await page.getByRole("radio", { name: "Europe" }).check();
  await expect(card.getByRole("heading", { name: "France" })).toBeVisible();
  await page.waitForTimeout(1300);
  await page.getByRole("button", { name: "Slovenia" }).click();
  await card.getByRole("link", { name: "Step into Slovenia" }).click();
  await expect(page).toHaveURL(/slovenia$/);
});

test("the archive: filter, open, step with the keys, close", async ({ page }) => {
  await page.goto("/archive");
  await page.getByRole("radio", { name: "Australia" }).check();
  await expect(page.locator("main li")).toHaveCount(5);
  await page.locator("main li button").first().click();
  const viewer = page.getByRole("dialog");
  await expect(viewer).toContainText("Two loaded bicycles");
  await page.keyboard.press("ArrowRight");
  await expect(viewer).toContainText("Sydney Opera House");
  await page.keyboard.press("Escape");
  await expect(viewer).toBeHidden();
});

test("the menu opens, closes with Escape, and navigates", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Menu" }).click();
  await expect(page.locator("#site-nav").getByRole("link", { name: "The record" })).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(page.locator("#site-nav")).toBeHidden();
  await page.getByRole("button", { name: "Menu" }).click();
  await page.locator("#site-nav").getByRole("link", { name: "34 country stories" }).click();
  await expect(page).toHaveURL(/\/journey$/);
  await expect(page.locator("#site-nav")).toBeHidden();
});

test("a wrong address says so, and leads back", async ({ page }) => {
  expect((await page.goto("/journey/atlantis"))!.status()).toBe(404);
  await page.getByRole("link", { name: "Back to the start" }).click();
  await expect(page.getByRole("heading", { level: 1 })).toContainText("Ranjith");
});

test("old addresses still lead somewhere", async ({ page }) => {
  for (const [from, to] of [["/stories/taiwan", /\/journey\/taiwan$/], ["/donate", /\/support$/], ["/about", /\/story$/], ["/book", /\/story$/], ["/support/success", /\/support$/]] as const) {
    await page.goto(from);
    await expect(page).toHaveURL(to);
  }
});

for (const mode of ["reduced motion", "no JavaScript"] as const) {
  test.describe(mode, () => {
    test.use(mode === "no JavaScript" ? { javaScriptEnabled: false } : { contextOptions: { reducedMotion: "reduce" } });
    test("every picture, word and link is simply there", async ({ page }) => {
      await page.goto("/");
      for (const words of ["He lost his father", "A borrowed uniform", "He never left", "Made under pressure", "Would you turn back?", "Your dog falls ill", "Into the desert wind", "The same road gave him both", "Kakatiya Puraskaram", "The next photo"])
        await expect(page.getByRole("heading", { name: words }).first()).toBeVisible();
      await expect(page.getByText("At six in the morning on 25 July, his father died")).toBeVisible();
      await expect(page.locator("#journey li:visible")).toHaveCount(34);
      const faded = await page.locator("main h1, main h2, main h3, main p, main img").evaluateAll(
        (all) => all.filter((el) => Number(getComputedStyle(el).opacity) < 0.7).map((el) => el.textContent),
      );
      expect(faded).toEqual([]);
    });
  });
}

test("his photographs are kept at 4K", async ({ request }) => {
  const sizes = JSON.parse(readFileSync("src/content/photo-sizes.json", "utf8")) as Record<string, [number, number]>;
  for (const [src, size] of Object.entries(sizes)) expect(Math.max(...size), src).toBeGreaterThanOrEqual(3800);
  expect((await request.get(Object.keys(sizes)[0])).ok()).toBe(true);
});

test("his name fits the cover, and the small rider leaves when the page is still", async ({ page }) => {
  await page.goto("/");
  const stage = page.locator('[data-part="stage"]');
  await stage.evaluate((el) => {
    const day = el.parentElement!;
    window.scrollTo({ top: day.offsetTop + (3.2 / 13.95) * (day.offsetHeight - window.innerHeight), behavior: "instant" });
  });
  await expect(stage).toHaveAttribute("data-scene", "cover");
  await page.waitForTimeout(1500);
  const [left, right, width] = await stage.locator('[data-part="picture"] > span').first().evaluate((el) => {
    const text = document.createRange();
    text.selectNodeContents(el);
    const box = text.getBoundingClientRect();
    return [box.left, box.right, window.innerWidth];
  });
  expect(left).toBeGreaterThan(0);
  expect(right).toBeLessThan(width);
  await expect(page.locator("[data-rider] img").locator("..")).toHaveCSS("opacity", "0");
});

test("your turn: a push rolls the wheel, the metres climb, and the facts are there without it", async ({ page }) => {
  await page.goto("/");
  const section = page.locator("#your-turn");
  await section.scrollIntoViewIfNeeded();
  const you = section.locator("[data-you] dd span");
  await expect(you).toHaveText("0");
  await expect(section).toContainText("times around the Earth");
  await section.getByRole("button", { name: "Spin the wheel" }).focus();
  await page.keyboard.press("Enter");
  await expect.poll(async () => Number(await you.textContent())).toBeGreaterThan(2);
  // It slows down and stops by itself, and says how far it went.
  await expect(section.locator("[aria-live]")).toContainText("turns still to go", { timeout: 15000 });
});

test("come closer: one press goes in to him, another steps back, and a new place starts wide", async ({ page }) => {
  await page.goto("/");
  const section = page.locator("#closer");
  await section.scrollIntoViewIfNeeded();
  const scale = () => section.locator("figure[data-on] img").evaluate((el) => new DOMMatrix(getComputedStyle(el).transform).a);
  expect(await scale()).toBe(1);
  await section.getByRole("button", { name: "Come closer" }).click();
  await expect.poll(scale).toBeGreaterThan(1.7);
  await expect(section.getByRole("heading", { name: "There he is." })).toBeVisible();
  await section.getByRole("button", { name: "Vietnam" }).click();
  await expect.poll(scale).toBe(1);
  await expect(section.locator("figure[data-on]")).toHaveCount(1);
});
