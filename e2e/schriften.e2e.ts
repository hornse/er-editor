import { expect, test } from "@playwright/test";
import { DIAGRAMM, knoten, oeffneMitDiagramm } from "./hilfen";

test("beim Laden geht keine Anfrage an einen fremden Rechner", async ({ page, baseURL }) => {
  const fremd: string[] = [];
  page.on("request", (anfrage) => {
    const url = new URL(anfrage.url());
    if (url.protocol.startsWith("http") && url.origin !== new URL(baseURL!).origin) fremd.push(url.href);
  });

  await oeffneMitDiagramm(page, DIAGRAMM);
  await expect(knoten(page, "Kunde")).toBeVisible();
  await page.waitForLoadState("networkidle");

  expect(fremd).toEqual([]);
  // preconnect erscheint nicht als Anfrage, baut aber schon eine Verbindung auf
  await expect(page.locator('link[href^="http"], script[src^="http"]')).toHaveCount(0);
});
