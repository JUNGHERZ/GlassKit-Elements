// ============================================================
// GlassKit Elements – Tests in the browser
//
// What check:glass and check:package cannot tell: how the elements behave
// under a finger, a mouse and the keyboard. test/ holds a page and its specs.
//
// Usage:  npm run build && npm test
//         npm test -- --project=webkit
//         The browsers come with `npx playwright install`, once.
// ============================================================
import { defineConfig } from '@playwright/test';
import { mkdirSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const PORT = 4751;
const URL = `http://127.0.0.1:${PORT}`;
const TOUCH = '**/*-touch.spec.js';           // real touches: only Chromium takes them from a test

// macOS 27 keeps a program out of the data of another, and Playwright's
// Firefox looks for the data of the Firefox that is installed: it would not
// start. With a home of its own it does.
const firefox = {};
if (process.platform === 'darwin') {
  const home = join(tmpdir(), 'glasskit-elements-firefox');
  mkdirSync(home, { recursive: true });
  firefox.env = { ...process.env, CFFIXED_USER_HOME: home };
}

export default defineConfig({
  testDir: 'test',
  fullyParallel: true,
  reporter: 'line',
  use: { baseURL: URL, viewport: { width: 393, height: 780 } },
  webServer: { command: `node test/server.mjs ${PORT}`, url: `${URL}/test/swipe.html` },
  projects: [
    { name: 'chromium', use: { browserName: 'chromium' } },
    { name: 'webkit', use: { browserName: 'webkit' }, testIgnore: TOUCH },
    { name: 'firefox', use: { browserName: 'firefox', launchOptions: firefox }, testIgnore: TOUCH },
  ],
});
