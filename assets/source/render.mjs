// Turns art.html into the PNG files of this repository. Needs Chrome: set CHROME if it is not in the usual place.
//   node assets/source/render.mjs
import { execFileSync } from "node:child_process";
import { existsSync, mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const chrome = [
  process.env.CHROME,
  "C:/Program Files/Google/Chrome/Application/chrome.exe",
  "C:/Program Files (x86)/Google/Chrome/Application/chrome.exe",
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  "/usr/bin/google-chrome",
].find((path) => path && existsSync(path));
if (!chrome) throw new Error("Chrome was not found. Set CHROME to its path.");

const root = new URL("../../", import.meta.url);
const profile = mkdtempSync(join(tmpdir(), "tidy-chats-art-"));
const images = [
  ["icon", 1024, 1024, "plugins/tidy-chats/.claude-plugin/icon.png"],
  ["compare", 1600, 760, "assets/before-after.png"],
  ["social", 1280, 640, "assets/social-preview.png"],
];
for (const [part, width, height, file] of images) {
  execFileSync(chrome, [
    "--headless=new", "--hide-scrollbars", "--force-device-scale-factor=1", `--user-data-dir=${profile}`,
    `--window-size=${width},${height}`, `--screenshot=${fileURLToPath(new URL(file, root))}`, `${new URL("art.html", import.meta.url)}#${part}`,
  ], { stdio: "ignore", timeout: 40_000 });
  console.log(file);
}
rmSync(profile, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 });
