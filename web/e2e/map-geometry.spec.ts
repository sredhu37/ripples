import { expect, test, type Page } from "@playwright/test";
import kit from "../src/kit/lessons.json" with { type: "json" };
import { CURRICULUM_GROUPS } from "../src/lessons";
import { fakeFamily, openTrail } from "./evidence";

// The map is one picture: the stage is scaled as a whole, so every stone must stay on the river and
// every overlay off the stones, at every window size and on every group map. These checks read the
// real page, so a stone placed at the wrong scale (the bug on main at 1728 x 1035) fails here.

const VIEWPORTS = [
  { width: 390, height: 844 },
  { width: 834, height: 1194 },
  { width: 1194, height: 834 },
  { width: 1440, height: 900 },
  { width: 1728, height: 1035 },
];

/** Blue at least this far above red counts as water: the river is 71, its dashes 18, sand -67. */
const WATER = 15;
const RING_POINTS = 16;
const RING_RADIUS = 16;
const RING_NEEDED = 9;

type Box = { x: number; y: number; width: number; height: number };

interface Measured {
  imageBox: Box;
  natural: { width: number; height: number };
  stageBox: Box;
  frameBox: Box;
  viewport: { width: number; height: number };
  stones: { box: Box; centreIsWater: boolean; ringWater: number; colour: string }[];
  labels: { box: Box; text: string; pointerEvents: string; background: string; shadow: string }[];
  labelProblems: string[];
  card: { box: Box; insideFrame: boolean } | null;
  otto: Box[];
  ottoCount: number;
  sheetTop: number | null;
  currentStone: Box | null;
}

const kitGroups = kit.groups as unknown as {
  id: string;
  lessons: { slug: string; map: { x: number; y: number }; mapPortrait: { x: number; y: number } }[];
}[];

const GROUP_KIDS = CURRICULUM_GROUPS.map((_, index) => ({
  nickname: `Group ${index + 1}`,
  lang: "en" as const,
  muted: true,
  // Every lesson of the earlier groups done: the map then shows group `index`.
  badges: CURRICULUM_GROUPS.slice(0, index).flatMap((group) => group.lessonIds),
}));

async function measure(page: Page): Promise<Measured> {
  await page.locator(".map-stone").first().waitFor();
  await page.waitForFunction(
    () => document.querySelector<HTMLImageElement>(".map-background")?.complete,
  );
  // The map measures itself with a ResizeObserver and a phone scrolls to the current stone.
  await page.waitForTimeout(400);
  return page.evaluate(
    async ({ water, ringPoints, ringRadius }) => {
      const box = (el: Element): Box => {
        const r = el.getBoundingClientRect();
        return { x: r.x, y: r.y, width: r.width, height: r.height };
      };
      const image = document.querySelector<HTMLImageElement>(".map-background")!;
      const scale = image.getBoundingClientRect().width / image.naturalWidth;

      // The same background, drawn at its natural size, is the ground truth for the pixels.
      const canvas = document.createElement("canvas");
      canvas.width = image.naturalWidth;
      canvas.height = image.naturalHeight;
      const ctx = canvas.getContext("2d")!;
      const copy = new Image();
      copy.src = image.src;
      await copy.decode();
      ctx.drawImage(copy, 0, 0, canvas.width, canvas.height);
      const pixels = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
      const pixel = (x: number, y: number) => {
        const cx = Math.min(canvas.width - 1, Math.max(0, Math.round(x)));
        const cy = Math.min(canvas.height - 1, Math.max(0, Math.round(y)));
        const i = (cy * canvas.width + cx) * 4;
        return { r: pixels[i], g: pixels[i + 1], b: pixels[i + 2] };
      };
      const isWater = (x: number, y: number) => {
        const p = pixel(x, y);
        return p.b - p.r >= water;
      };

      const imageBox = box(image);
      const stones = [...document.querySelectorAll(".map-stone")].map((el) => {
        const b = box(el);
        const kx = (b.x + b.width / 2 - imageBox.x) / scale;
        const ky = (b.y + b.height / 2 - imageBox.y) / scale;
        let ringWater = 0;
        for (let a = 0; a < ringPoints; a += 1) {
          const angle = (a * 2 * Math.PI) / ringPoints;
          if (isWater(kx + ringRadius * Math.cos(angle), ky + ringRadius * Math.sin(angle))) {
            ringWater += 1;
          }
        }
        const p = pixel(kx, ky);
        return {
          box: b,
          kitX: kx,
          kitY: ky,
          centreIsWater: isWater(kx, ky),
          ringWater,
          colour: `rgb(${p.r}, ${p.g}, ${p.b})`,
        };
      });

      const labels = [...document.querySelectorAll<HTMLElement>(".map-place-label")].map((el) => {
        const style = getComputedStyle(el);
        return {
          box: box(el),
          text: el.textContent ?? "",
          pointerEvents: style.pointerEvents,
          background: style.backgroundColor,
          shadow: style.boxShadow,
        };
      });
      const labelProblems = [...document.querySelectorAll<HTMLElement>(".map-place-label")].flatMap(
        (el) => {
          const out: string[] = [];
          if (el.tabIndex !== -1) out.push(`"${el.textContent}" is in the tab order`);
          if (el.querySelector("svg, img, button, a, .kit-icon, [tabindex]")) {
            out.push(`"${el.textContent}" holds an icon or a control`);
          }
          return out;
        },
      );

      const frame = document.querySelector(".map-frame")!;
      const card = document.querySelector(".map-stone-card");
      const sheet = document.querySelector(".map-sheet");
      const current = document.querySelector(".map-stone-next");
      return {
        imageBox,
        natural: { width: image.naturalWidth, height: image.naturalHeight },
        stageBox: box(document.querySelector(".map-stage")!),
        frameBox: box(frame),
        viewport: { width: window.innerWidth, height: window.innerHeight },
        stones,
        labels,
        labelProblems,
        card: card ? { box: box(card), insideFrame: frame.contains(card) } : null,
        otto: [...document.querySelectorAll(".map-otto .otto, .map-otto .bubble")].map(box),
        ottoCount: document.querySelectorAll("main.screen .otto").length,
        sheetTop: sheet ? sheet.getBoundingClientRect().top : null,
        currentStone: current ? box(current) : null,
      };
    },
    { water: WATER, ringPoints: RING_POINTS, ringRadius: RING_RADIUS },
  ) as Promise<Measured>;
}

const within = (inner: Box, outer: Box, slack = 1) =>
  inner.x >= outer.x - slack &&
  inner.y >= outer.y - slack &&
  inner.x + inner.width <= outer.x + outer.width + slack &&
  inner.y + inner.height <= outer.y + outer.height + slack;

const intersects = (a: Box, b: Box) =>
  a.x < b.x + b.width && b.x < a.x + a.width && a.y < b.y + b.height && b.y < a.y + a.height;

for (const viewport of VIEWPORTS) {
  test(`map geometry at ${viewport.width} x ${viewport.height}: stones on the river, nothing hidden`, async ({
    page,
  }) => {
    await page.setViewportSize(viewport);
    await fakeFamily(page, { kids: GROUP_KIDS });
    const phone = viewport.width < 600;
    const problems: Record<string, string[]> = {
      river: [],
      kit: [],
      inside: [],
      overlap: [],
      card: [],
      otto: [],
      labels: [],
      current: [],
    };

    for (const [g, group] of CURRICULUM_GROUPS.entries()) {
      await page.goto("./");
      await openTrail(page, `Group ${g + 1}`);
      const m = await measure(page);
      const where = `group ${g + 1} at ${viewport.width} x ${viewport.height}`;
      const kitGroup = kitGroups[g];
      const scale = m.imageBox.width / m.natural.width;

      // 2. The background keeps the SVG's shape, so kit coordinates match the art 1:1.
      const aspect = m.imageBox.width / m.imageBox.height;
      const natural = m.natural.width / m.natural.height;
      if (Math.abs(aspect - natural) / natural > 0.005) {
        problems.kit.push(
          `${where}: background is ${aspect.toFixed(3)}, the SVG is ${natural.toFixed(3)}`,
        );
      }

      for (const [i, stone] of m.stones.entries()) {
        const id = group.lessonIds[i];
        const point = kitGroup.lessons.find((l) => l.slug === id)![phone ? "mapPortrait" : "map"];
        const kx = (stone.box.x + stone.box.width / 2 - m.imageBox.x) / scale;
        const ky = (stone.box.y + stone.box.height / 2 - m.imageBox.y) / scale;

        // 1. Every stone is on the river.
        if (!stone.centreIsWater || stone.ringWater < RING_NEEDED) {
          problems.river.push(
            `${where}: ${id} at kit ${point.x},${point.y}: stone is at ${kx.toFixed(0)},${ky.toFixed(0)}, ` +
              `centre ${stone.colour} (${stone.centreIsWater ? "water" : "not water"}), ` +
              `${stone.ringWater} of ${RING_POINTS} ring points are water, needs ${RING_NEEDED}`,
          );
        }
        // 2. Every stone is where the kit says.
        if (Math.hypot(kx - point.x, ky - point.y) > 0.01 * m.natural.width) {
          problems.kit.push(
            `${where}: ${id} is at ${kx.toFixed(0)},${ky.toFixed(0)}, the kit says ${point.x},${point.y}`,
          );
        }
        // 3. Nothing falls off the map.
        if (!within(stone.box, m.stageBox))
          problems.inside.push(`${where}: stone ${id} is outside the map`);
      }
      for (const label of m.labels) {
        if (!within(label.box, m.stageBox)) {
          problems.inside.push(`${where}: label "${label.text}" is outside the map`);
        }
        // 7. Place names are plain text.
        if (label.pointerEvents !== "none")
          problems.labels.push(`${where}: "${label.text}" takes taps`);
        if (label.background !== "rgba(0, 0, 0, 0)") {
          problems.labels.push(`${where}: "${label.text}" has a background (${label.background})`);
        }
        if (label.shadow !== "none") problems.labels.push(`${where}: "${label.text}" has a shadow`);
      }
      problems.labels.push(...m.labelProblems.map((p) => `${where}: ${p}`));
      if (m.stageBox.x < -1 || m.stageBox.x + m.stageBox.width > m.viewport.width + 1) {
        problems.inside.push(`${where}: the map is wider than the window`);
      }

      // 4. The card and Otto never hide a stone or a label. A phone map scrolls under the sheet and
      // under Otto standing on its edge, so any stone can be scrolled clear; what must hold is that
      // the stone the child is meant to tap (the current one) is clear when the map opens.
      const hidden = phone
        ? m.currentStone
          ? [m.currentStone]
          : []
        : [...m.stones.map((s) => s.box), ...m.labels.map((l) => l.box)];
      for (const [name, box] of [
        ["the card", m.card?.box],
        ...m.otto.map((b) => ["Otto", b] as const),
      ] as const) {
        if (!box) continue;
        const hit = hidden.find((b) => intersects(box, b));
        if (hit) {
          problems.overlap.push(
            `${where}: ${name} at ${Math.round(box.x)},${Math.round(box.y)} ${Math.round(box.width)}x${Math.round(box.height)} ` +
              `covers a stone or label at ${Math.round(hit.x)},${Math.round(hit.y)}`,
          );
        }
      }

      // 5. The card is inside the map frame.
      if (!m.card) problems.card.push(`${where}: no stone card`);
      else {
        if (!m.card.insideFrame)
          problems.card.push(`${where}: the card is not inside the map frame`);
        const bounds = phone
          ? { x: 0, y: 0, width: m.viewport.width, height: m.viewport.height }
          : m.frameBox;
        if (!within(m.card.box, bounds))
          problems.card.push(`${where}: the card is outside ${phone ? "the window" : "the frame"}`);
      }

      // 6. One Otto.
      if (m.ottoCount !== 1) problems.otto.push(`${where}: ${m.ottoCount} Ottos on the map screen`);

      // 8. On a phone the current stone is above the sheet after the first scroll.
      if (phone && m.sheetTop !== null && m.currentStone) {
        const stoneBottom = m.currentStone.y + m.currentStone.height;
        if (stoneBottom > m.sheetTop || m.currentStone.y < 0) {
          problems.current.push(
            `${where}: the current stone is at ${Math.round(m.currentStone.y)} to ${Math.round(stoneBottom)}, the sheet starts at ${Math.round(m.sheetTop)}`,
          );
        }
      }
    }

    for (const [name, list] of Object.entries(problems)) {
      expect(list, `map geometry: ${name}`).toEqual([]);
    }
  });
}
