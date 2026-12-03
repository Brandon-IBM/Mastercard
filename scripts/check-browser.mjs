import assert from "node:assert/strict";
import { createServer } from "node:http";
import { readFile, mkdir } from "node:fs/promises";
import { resolve, extname } from "node:path";
import { chromium } from "playwright";
import AxeBuilder from "@axe-core/playwright";

const prefix = "/Mastercard/";
const root = resolve("dist");
const mime = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".svg": "image/svg+xml" };
const server = createServer(async (request, response) => {
  const pathname = new URL(request.url, "http://localhost").pathname;
  if (!pathname.startsWith(prefix)) {
    response.writeHead(404).end("Subpath required");
    return;
  }
  const file = resolve(root, pathname.slice(prefix.length) || "index.html");
  if (!file.startsWith(`${root}/`)) {
    response.writeHead(403).end("Forbidden");
    return;
  }
  try {
    const contents = await readFile(file);
    response.writeHead(200, { "Content-Type": mime[extname(file)] ?? "application/octet-stream" }).end(contents);
  } catch (error) {
    if (error.code !== "ENOENT") console.error(error);
    response.writeHead(404).end("Not found");
  }
});
await new Promise((done) => server.listen(0, "127.0.0.1", done));
const origin = `http://127.0.0.1:${server.address().port}`;
const browser = await chromium.launch({ channel: "chrome", headless: true });
await mkdir("test-results", { recursive: true });

try {
  const context = await browser.newContext();
  const page = await context.newPage();
  const errors = [];
  const external = [];
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("request", (request) => {
    if (!request.url().startsWith(origin)) external.push(request.url());
  });
  const next = page.getByRole("button", { name: "Next", exact: true });
  const previous = page.getByRole("button", { name: "Previous", exact: true });
  const layout = async () => page.evaluate(() => ({
    width: innerWidth, height: innerHeight,
    documentWidth: document.documentElement.scrollWidth,
    documentHeight: document.documentElement.scrollHeight,
    headerHeight: document.querySelector(".command-bar").getBoundingClientRect().height,
    frameHeight: document.querySelector(".demo-frame").getBoundingClientRect().height,
    footerHeight: document.querySelector(".app-footer").getBoundingClientRect().height,
    shellPadding: getComputedStyle(document.querySelector(".app-shell")).padding,
    elements: ["body", "#root", ".app-shell", ".command-bar", ".demo-frame", ".app-footer"].map((selector) => {
      const element = document.querySelector(selector);
      const rect = element.getBoundingClientRect();
      return { selector, top: rect.top, bottom: rect.bottom, height: rect.height, box: getComputedStyle(element).boxSizing, margin: getComputedStyle(element).margin };
    }),
    outside: [...document.querySelectorAll("body *")].filter((element) => element.getBoundingClientRect().bottom > innerHeight)
      .slice(0, 12).map((element) => ({ tag: element.tagName, className: element.getAttribute("class"), bottom: element.getBoundingClientRect().bottom })),
  }));
  async function accessible(label) {
    const results = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21aa"]).analyze();
    assert.equal(results.violations.length, 0, `${label}: ${JSON.stringify(results.violations.map(({ id, nodes }) => ({ id, nodes: nodes.map((node) => node.target) })))}`);
  }

  for (const [width, height] of [[1366, 768], [1440, 900], [1024, 768]]) {
    await page.setViewportSize({ width, height });
    await page.goto(`${origin}${prefix}`);
    assert.equal(await page.title(), "Mastercard International Demo");
    await page.getByText("Step 1 of 6", { exact: true }).waitFor();
    const bounds = await layout();
    await page.screenshot({ path: `test-results/desktop-${width}.png`, fullPage: true });
    assert.equal(bounds.documentWidth, width, "No horizontal desktop overflow");
    assert.ok(bounds.documentHeight <= height, `No desktop page scrolling: ${JSON.stringify(bounds)}`);
    const frame = await page.locator(".demo-frame").boundingBox();
    const controls = await page.locator(".toolbar").boundingBox();
    assert.ok(controls.y + controls.height <= frame.y, "All command controls above frame");
    await accessible(`${width} initial`);
    await page.screenshot({ path: `test-results/desktop-${width}.png`, fullPage: true });
  }
  await page.setViewportSize({ width: 1366, height: 768 });
  await page.getByRole("tab", { name: "Integration readiness" }).focus();
  await page.keyboard.press("ArrowRight");
  assert.equal(await page.getByRole("tab", { name: "Settlement exceptions" }).getAttribute("aria-selected"), "true");
  await page.keyboard.press("End");
  assert.equal(await page.getByRole("tab", { name: "Change impact Proposed" }).getAttribute("aria-selected"), "true");
  await page.keyboard.press("Home");

  for (const name of ["Integration readiness", "Settlement exceptions", "Change impact Proposed"]) {
    await page.getByRole("tab", { name, exact: true }).click();
    for (let i = 0; i < 5; i++) await next.click();
    const terminal = page.getByRole("heading", { name: "Ready for human review" });
    await terminal.waitFor();
    const terminalBounds = await terminal.boundingBox();
    assert.ok(terminalBounds.y + terminalBounds.height < 768, "Human review remains visible on desktop");
    assert.equal(await next.isEnabled(), false);
    assert.equal(await page.getByRole("dialog").count(), 0);
    await accessible(`${name} final`);
    if (name === "Integration readiness") {
      await page.screenshot({ path: "test-results/human-review.png", fullPage: true });
    }
    await previous.click();
    assert.equal(await terminal.count(), 0);
    await next.click();
    await page.getByRole("button", { name: "Replay", exact: true }).click();
    await page.getByText("Step 1 of 6", { exact: true }).waitFor();
    await page.getByRole("button", { name: "Pause", exact: true }).click();
  }

  await page.getByRole("tab", { name: "Integration readiness" }).click();
  for (let i = 0; i < 3; i++) await next.click();
  await page.getByRole("button", { name: /Inspect TEST-101/ }).click();
  await page.getByRole("heading", { name: "REQ-01 test record" }).waitFor();
  await page.getByText("Step 4 of 6", { exact: true }).waitFor();
  await page.getByRole("button", { name: /Inspect missing IR-MISSING/ }).click();
  await page.getByRole("heading", { name: "Evidence missing" }).waitFor();
  await page.getByText("Demo partner A / commercial-payment sandbox", { exact: true }).waitFor();

  const discussion = page.getByRole("button", { name: "Let’s discuss", exact: true });
  await discussion.click();
  assert.equal(await page.getByRole("dialog").getByRole("listitem").count(), 3);
  const closeDiscussion = page.getByRole("button", { name: "Close Let’s discuss", exact: true });
  await closeDiscussion.focus();
  await page.keyboard.press("Tab");
  assert.equal(await closeDiscussion.evaluate((element) => element === document.activeElement), true);
  await page.keyboard.press("Shift+Tab");
  assert.equal(await closeDiscussion.evaluate((element) => element === document.activeElement), true);
  await accessible("discovery dialog");
  await page.keyboard.press("Escape");
  assert.equal(await discussion.evaluate((element) => element === document.activeElement), true);
  await page.getByRole("button", { name: "Sources & assumptions" }).click();
  await page.getByText("Supplied references · 13 sources", { exact: true }).click();
  assert.equal(await page.getByRole("dialog").getByRole("link").count(), 13);
  await accessible("research dialog");
  await page.keyboard.press("Escape");

  await page.setViewportSize({ width: 390, height: 844 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.reload();
  const mobile = await layout();
  assert.equal(mobile.documentWidth, 390, "No horizontal mobile overflow");
  assert.equal(await page.getByRole("button", { name: "Play", exact: true }).isVisible(), true);
  const transition = await page.locator(".play-button").evaluate((element) => getComputedStyle(element).transitionDuration);
  assert.equal(transition, "0s", "Reduced-motion transitions disabled");
  await accessible("390px reduced-motion mobile");
  await page.screenshot({ path: "test-results/mobile-390.png", fullPage: true });
  for (const name of ["Settlement exceptions", "Change impact Proposed"]) {
    await page.getByRole("tab", { name, exact: true }).click();
    for (let i = 0; i < 5; i++) await next.click();
    assert.equal((await layout()).documentWidth, 390);
    await accessible(`${name} mobile final`);
  }
  assert.deepEqual(errors, [], "No browser runtime errors");
  assert.deepEqual(external, [], "No external runtime requests");
  console.log("Passed: subpath assets, 1366/1440/1024 desktop fit, 390px mobile, all workflows, keyboard, dialogs, focus restoration, reduced motion, WCAG AA axe scans, no external requests.");
} finally {
  await browser.close();
  await new Promise((done) => server.close(done));
}
