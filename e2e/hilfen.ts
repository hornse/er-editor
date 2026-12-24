import { expect, type Locator, type Page } from "@playwright/test";

export interface Punkt {
  x: number;
  y: number;
}

/** Zieht von `von` nach `nach`, wahlweise mit der Maus oder mit einem echten Finger. */
export type Zieher = (page: Page, von: Punkt, nach: Punkt) => Promise<void>;

const SCHRITTE = 8;

function zwischenpunkte(von: Punkt, nach: Punkt): Punkt[] {
  return Array.from({ length: SCHRITTE }, (_, i) => ({
    x: von.x + ((nach.x - von.x) * (i + 1)) / SCHRITTE,
    y: von.y + ((nach.y - von.y) * (i + 1)) / SCHRITTE
  }));
}

export const mitMaus: Zieher = async (page, von, nach) => {
  await page.mouse.move(von.x, von.y);
  await page.mouse.down();
  for (const p of zwischenpunkte(von, nach)) await page.mouse.move(p.x, p.y);
  await page.mouse.up();
};

export type Beruehrung = "touchStart" | "touchMove" | "touchEnd" | "touchCancel";

/**
 * Berührungen über das Chromium-Protokoll. Der Browser macht daraus selbst
 * Pointer-Ereignisse und beachtet touch-action, anders als bei Ereignissen,
 * die ein Skript in der Seite erzeugt.
 */
export async function finger(page: Page) {
  const cdp = await page.context().newCDPSession(page);
  return (type: Beruehrung, punkte: Punkt[]) =>
    cdp.send("Input.dispatchTouchEvent", {
      type,
      touchPoints: punkte.map((p, id) => ({ x: p.x, y: p.y, id }))
    });
}

export const mitFinger: Zieher = async (page, von, nach) => {
  const sende = await finger(page);
  await sende("touchStart", [von]);
  for (const p of zwischenpunkte(von, nach)) await sende("touchMove", [p]);
  await sende("touchEnd", []);
};

export const DIAGRAMM = `chenER
theme default
notation chen
attribute_layout manual

entity Kunde [pos: 200, 200] {
  name [offset: 0, -100]
}
relationship kauft [pos: 460, 200]
`;

/** Öffnet die Seite ohne Begrüßung und lädt ein Diagramm über „Datei öffnen“. */
export async function oeffneMitDiagramm(page: Page, code: string) {
  await page.addInitScript(() => localStorage.setItem("neko_model_skip_welcome", "true"));
  await page.goto("/");
  await page.locator("#input-open-nkm").setInputFiles({
    name: "pruefung.nkm",
    mimeType: "text/plain",
    buffer: Buffer.from(code)
  });
}

export function knoten(page: Page, id: string): Locator {
  return page.locator(`#canvas-preview .node-group[data-id="${id}"]`);
}

export async function mitte(ziel: Locator): Promise<Punkt> {
  await expect(ziel).toBeVisible();
  const box = (await ziel.boundingBox())!;
  return { x: box.x + box.width / 2, y: box.y + box.height / 2 };
}

export function quelltext(page: Page): Promise<string> {
  return page.locator(".cm-content").evaluate((el) =>
    Array.from(el.querySelectorAll(".cm-line"), (z) => z.textContent).join("\n")
  );
}
