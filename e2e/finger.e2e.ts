import { expect, test } from "@playwright/test";
import { DIAGRAMM, finger, knoten, mitFinger, mitte, oeffneMitDiagramm, quelltext } from "./hilfen";

const VERBUNDEN = `${DIAGRAMM}\nKunde -- kauft : 1\n`;

test.describe("Finger, Sonderfälle @finger", () => {
  test("pointercancel beim Verschieben lässt Diagramm und Linien unverändert", async ({ page }) => {
    await oeffneMitDiagramm(page, VERBUNDEN);
    const start = await mitte(knoten(page, "Kunde"));
    const textVorher = await quelltext(page);
    const linie = page.locator('.edge-group[data-from="Kunde"] line').first();
    const linieVorher = [await linie.getAttribute("x1"), await linie.getAttribute("y1")];

    const sende = await finger(page);
    await sende("touchStart", [start]);
    await sende("touchMove", [{ x: start.x + 40, y: start.y + 80 }]);
    await sende("touchMove", [{ x: start.x + 60, y: start.y + 120 }]);
    expect((await mitte(knoten(page, "Kunde"))).y).toBeGreaterThan(start.y + 50);
    await sende("touchCancel", []);

    expect(await mitte(knoten(page, "Kunde"))).toEqual(start);
    expect([await linie.getAttribute("x1"), await linie.getAttribute("y1")]).toEqual(linieVorher);
    expect(await quelltext(page)).toBe(textVorher);

    // Danach geht es normal weiter
    await mitFinger(page, start, { x: start.x + 80, y: start.y + 120 });
    expect(await quelltext(page)).toContain("entity Kunde [pos: 280, 320]");
  });

  test("pointercancel beim Verbinden legt keine Verbindung an", async ({ page }) => {
    await oeffneMitDiagramm(page, DIAGRAMM);
    const von = await mitte(knoten(page, "Kunde").locator(".port-right"));
    const nach = await mitte(knoten(page, "kauft"));

    const sende = await finger(page);
    await sende("touchStart", [von]);
    await sende("touchMove", [{ x: von.x + 40, y: von.y }]);
    await sende("touchMove", [nach]);
    await expect(page.locator(".conn-guide-line")).toHaveCount(1);
    await sende("touchCancel", []);

    await expect(page.locator(".conn-guide-line")).toHaveCount(0);
    await expect(page.locator("#canvas-preview .edge-group[data-to='kauft']")).toHaveCount(0);
  });

  test("pointercancel beim Verschieben der Fläche beendet das Verschieben", async ({ page }) => {
    await oeffneMitDiagramm(page, DIAGRAMM);
    const entitaet = await mitte(knoten(page, "Kunde"));
    await page.locator("#tool-btn-pan").click();
    const sende = await finger(page);
    await sende("touchStart", [{ x: entitaet.x + 60, y: entitaet.y + 160 }]);
    await sende("touchMove", [{ x: entitaet.x + 90, y: entitaet.y + 200 }]);
    await expect(page.locator(".canvas-container")).toHaveClass(/is-panning/);
    await sende("touchCancel", []);
    await expect(page.locator(".canvas-container")).not.toHaveClass(/is-panning/);
  });

  test("ein zweiter Finger stört das Verschieben nicht", async ({ page }) => {
    await oeffneMitDiagramm(page, DIAGRAMM);
    const eins = await mitte(knoten(page, "Kunde"));
    const zwei = await mitte(knoten(page, "kauft"));

    const sende = await finger(page);
    await sende("touchStart", [eins]);
    await sende("touchMove", [{ x: eins.x + 40, y: eins.y + 60 }]);
    await sende("touchStart", [{ x: eins.x + 40, y: eins.y + 60 }, zwei]);
    await sende("touchMove", [{ x: eins.x + 80, y: eins.y + 120 }, { x: zwei.x, y: zwei.y + 100 }]);
    await sende("touchEnd", []);

    expect(await quelltext(page)).toContain("entity Kunde [pos: 280, 320]");
    expect(await mitte(knoten(page, "kauft"))).toEqual(zwei);
  });

  test("nach dem Anlegen per Finger lässt sich weiterarbeiten", async ({ page }) => {
    await oeffneMitDiagramm(page, DIAGRAMM);
    const start = await mitte(knoten(page, "Kunde"));
    await page.locator("#tool-btn-entity").tap();
    await page.touchscreen.tap(start.x + 100, start.y + 200);
    await expect(page.locator('.node-group[data-type="entity"]')).toHaveCount(2);

    await mitFinger(page, start, { x: start.x + 80, y: start.y + 120 });
    expect(await quelltext(page)).toContain("entity Kunde [pos: 280, 320]");
  });

  test("eine per Finger angelegte Notiz ist sofort beschreibbar", async ({ page }) => {
    await oeffneMitDiagramm(page, DIAGRAMM);
    const start = await mitte(knoten(page, "Kunde"));
    await page.locator("#tool-btn-note").tap();
    await page.touchscreen.tap(start.x + 100, start.y + 200);
    await expect(page.locator("#note-text-input")).toBeVisible();
    await page.waitForTimeout(300);
    await expect(page.locator("#note-text-input")).toBeFocused();
  });
});

test("touch-action ist nur auf der Zeichenfläche gesperrt", async ({ page }) => {
  await oeffneMitDiagramm(page, DIAGRAMM);
  const gesperrt = await page.evaluate(() =>
    Array.from(document.querySelectorAll("*"))
      .filter((el) => getComputedStyle(el).touchAction === "none")
      .map((el) => el.id)
  );
  expect(gesperrt).toEqual(["canvas-preview"]);
});
