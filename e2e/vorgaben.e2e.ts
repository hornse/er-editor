import { expect, test } from "@playwright/test";
import { quelltext } from "./hilfen";

test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem("neko_model_skip_welcome", "true"));
  await page.goto("/");
});

for (const sprache of ["pt-br", "en"]) {
  test(`leeres Diagramm startet in Chen-Notation (${sprache})`, async ({ page }) => {
    await page.evaluate((s) => localStorage.setItem("neko_model_lang", s), sprache);
    await page.reload();
    await expect(page.locator("#canvas-conceptual-notation-select")).toHaveValue("chen");
    expect(await quelltext(page)).toMatch(/^nota(tion|cao) chen$/m);
  });
}

test("SQL-Dialekt steht ohne gespeicherte Wahl auf mysql", async ({ page }) => {
  await page.locator("#input-open-nkm").setInputFiles({
    name: "logisch.nkm",
    mimeType: "text/plain",
    buffer: Buffer.from("logicalER\ntable Kunde [pos: 200, 200] {\n  id: int [pk]\n}\n")
  });
  await expect(page.locator("#canvas-sql-dialect-select")).toHaveValue("mysql");
  await expect(page.locator("#sql-dialect-select")).toHaveValue("mysql");
});
