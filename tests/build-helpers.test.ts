/** Unit tests for the small helpers the build is made of. Run: npm test */
import { test } from "node:test";
import assert from "node:assert/strict";

import { mkdtemp, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { pathToFileURL } from "node:url";

import { addAssetVersions, loadPage, stripComments } from "../src/build/build.js";
import { PHONE_TEL, whatsappLink, WHATSAPP } from "../src/build/config.js";
import { art, icon, scene, tel, whatsapp } from "../src/build/page.js";

const PAGE_KIT = join(import.meta.dirname, "..", "src", "build", "page.ts");

/** Writes a throwaway page file and loads it the way the build does. */
async function tryPage(source: string) {
  const dir = await mkdtemp(join(tmpdir(), "balm-page-"));
  const path = join(dir, "sample.ts");
  await writeFile(path, source.replace("PAGE_KIT", pathToFileURL(PAGE_KIT).href), "utf8");
  return loadPage(path);
}

test("loadPage reads a page file and names the HTML after it", async () => {
  const p = await tryPage(
    'import { page } from "PAGE_KIT";\nexport default page({ title: "Hello", description: "A page", nav: "about", body: "<main>Hi</main>" });',
  );
  assert.equal(p.file, "sample.html");
  assert.equal(p.meta.title, "Hello");
  assert.equal(p.meta.nav, "about");
  assert.equal(p.meta.robots, "index, follow");
  assert.equal(p.body, "<main>Hi</main>");
});

test("loadPage explains what is wrong with a broken page", async () => {
  await assert.rejects(tryPage("export const x = 1;"), /needs "export default page/);
  await assert.rejects(
    tryPage('export default { title: "", description: "A", nav: "about", body: "x" };'),
    /"title" is empty/,
  );
});

test("icon() draws a known icon and refuses an unknown one", () => {
  assert.match(icon("heart"), /^<svg class="icon icon-heart" viewBox="0 0 24 24" aria-hidden="true">/);
  assert.throws(() => icon("hart" as never), /Unknown icon "hart"/);
});

test("art() draws a coloured panel with a label", () => {
  assert.match(art("green", "bed", "Label"), /art-green.*frame-label">Label/s);
});

test("scenes draw a known picture with a description, and refuse unknown names", () => {
  const out = scene("basket", "Ongoing");
  assert.match(out, /<svg viewBox="0 0 400 300"[^>]*role="img" aria-label="Drawing of/);
  assert.match(out, /frame-label">Ongoing</);
  assert.throws(() => scene("garden" as never), /Unknown scene "garden"/);
});

test("contact details come from config", () => {
  assert.equal(tel, `tel:${PHONE_TEL}`);
  assert.ok(whatsapp().startsWith(`https://wa.me/${WHATSAPP}`));
});

test("WhatsApp links carry a ready-typed message, safely encoded", () => {
  assert.equal(whatsappLink("Hi & thanks"), `https://wa.me/${WHATSAPP}?text=Hi%20%26%20thanks`);
  assert.ok(whatsapp("Hello, I need help").includes("?text=Hello%2C%20I%20need%20help"));
});

test("stripComments removes editing notes", () => {
  assert.equal(stripComments("<p>a</p>\n  <!-- private\nnote -->\n<p>b</p>"), "<p>a</p>\n<p>b</p>");
});

test("addAssetVersions adds a fingerprint to CSS and JS links", () => {
  const html = '<link href="assets/css/style.css"><script src="assets/js/main.js"></script>';
  const out = addAssetVersions(html, { "assets/css/style.css": "abc", "assets/js/main.js": "def" });
  assert.equal(out, '<link href="assets/css/style.css?v=abc"><script src="assets/js/main.js?v=def"></script>');
});
