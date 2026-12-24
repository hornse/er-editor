import { expect, test } from "@playwright/test";
import { DIAGRAMM, knoten, mitFinger, mitMaus, mitte, oeffneMitDiagramm, quelltext } from "./hilfen";

const EINGABEN = [
  { name: "Maus", marke: "@maus", ziehe: mitMaus },
  { name: "Finger", marke: "@finger", ziehe: mitFinger }
];

for (const { name, marke, ziehe } of EINGABEN) {
  test.describe(`${name} ${marke}`, () => {
    test.beforeEach(({ page }) => oeffneMitDiagramm(page, DIAGRAMM));

    test("verschiebt eine Entität samt Attribut", async ({ page }) => {
      const vorher = await mitte(knoten(page, "Kunde"));
      const attributVorher = await mitte(knoten(page, "Kunde_attr_name"));

      await ziehe(page, vorher, { x: vorher.x + 80, y: vorher.y + 120 });

      const nachher = await mitte(knoten(page, "Kunde"));
      const attributNachher = await mitte(knoten(page, "Kunde_attr_name"));
      expect(nachher.x - vorher.x).toBeCloseTo(80, 0);
      expect(nachher.y - vorher.y).toBeCloseTo(120, 0);
      expect(attributNachher.x - attributVorher.x).toBeCloseTo(80, 0);
      expect(attributNachher.y - attributVorher.y).toBeCloseTo(120, 0);
      expect(await quelltext(page)).toContain("entity Kunde [pos: 280, 320]");
    });

    test("verschiebt ein Attribut, die Entität bleibt stehen", async ({ page }) => {
      const entitaet = await mitte(knoten(page, "Kunde"));
      const vorher = await mitte(knoten(page, "Kunde_attr_name"));

      await ziehe(page, vorher, { x: vorher.x + 100, y: vorher.y + 40 });

      const nachher = await mitte(knoten(page, "Kunde_attr_name"));
      expect(nachher.x - vorher.x).toBeCloseTo(100, 0);
      expect(nachher.y - vorher.y).toBeCloseTo(40, 0);
      expect(await mitte(knoten(page, "Kunde"))).toEqual(entitaet);
      expect(await quelltext(page)).toContain("name [offset: 100, -60]");
    });

    test("verbindet zwei Elemente", async ({ page }) => {
      const kante = page.locator('#canvas-preview .edge-group[data-from="Kunde"][data-to="kauft"]');
      await expect(knoten(page, "Kunde")).toBeVisible();
      await expect(kante).toHaveCount(0);

      await ziehe(
        page,
        await mitte(knoten(page, "Kunde").locator(".port-right")),
        await mitte(knoten(page, "kauft"))
      );

      await expect(kante).toHaveCount(1);
      await expect(page.locator(".conn-guide-line")).toHaveCount(0);
      expect(await quelltext(page)).toContain("Kunde -- kauft");
    });

    test("verschiebt die Fläche mit dem Hand-Werkzeug", async ({ page }) => {
      const vorher = await mitte(knoten(page, "Kunde"));
      const textVorher = await quelltext(page);
      await page.locator("#tool-btn-pan").click();

      const frei = { x: vorher.x + 60, y: vorher.y + 160 };
      await ziehe(page, frei, { x: frei.x + 90, y: frei.y + 70 });

      const nachher = await mitte(knoten(page, "Kunde"));
      expect(nachher.x - vorher.x).toBeCloseTo(90, 0);
      expect(nachher.y - vorher.y).toBeCloseTo(70, 0);
      expect(await quelltext(page)).toBe(textVorher);
    });
  });
}
