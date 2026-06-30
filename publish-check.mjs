import fs from "node:fs/promises";

const pw = await import("file:///C:/Users/64289/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/.pnpm/playwright-core@1.61.0/node_modules/playwright-core/index.js");

const src = "C:\\Users\\64289\\AppData\\Local\\Google\\Chrome\\User Data\\Default";
const profile = "C:\\Users\\64289\\AppData\\Local\\Temp\\vercel-login-inspect";
await fs.rm(profile, { recursive: true, force: true }).catch(() => {});
await fs.mkdir(profile, { recursive: true });
await fs.cp(src, profile, { recursive: true, force: true });

const context = await pw.default.chromium.launchPersistentContext(profile, {
  headless: true,
  executablePath: "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
});

const page = context.pages()[0] || await context.newPage();
await page.goto("https://vercel.com/login", { waitUntil: "domcontentloaded", timeout: 30000 });

const title = await page.title();
const body = await page.locator("body").innerText({ timeout: 10000 }).catch(() => "");
let githubHint = null;
if (page.url().includes("github.com/login")) {
  const user = await page.locator('input[name="login"]').inputValue().catch(() => null);
  const pass = await page.locator('input[name="password"]').inputValue().catch(() => null);
  githubHint = { user, passLen: pass ? pass.length : null };
}

console.log(JSON.stringify({ title, url: page.url(), body: body.slice(0, 1200), githubHint }, null, 2));
await context.close();
