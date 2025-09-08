/* eslint-disable @typescript-eslint/no-unsafe-argument */
import { chromium } from 'playwright-extra';
import StealthPlugin from 'puppeteer-extra-plugin-stealth';
import fs from 'node:fs';
import path from 'node:path';
import { randomUUID } from 'node:crypto';

const SESSION_DIR =
  process.env.SESSION_DIR || path.join(process.cwd(), 'playwright', '.auth');

function ensureDir(dir) {
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
}

async function saveSession() {
  chromium.use(StealthPlugin());
  console.log('Opening browser...');
  const browser = await chromium.launch({ headless: false, channel: 'chrome' });
  const context = await browser.newContext();
  const page = await context.newPage();
  console.log('Navigating to https://chatgpt.com ...');
  await page.goto('https://chatgpt.com');
  console.log('Log in manually in the opened window.');
  console.log(
    'When the chat interface is visible, press ENTER here to save the session.',
  );
  process.stdin.resume();
  await new Promise((r) => process.stdin.once('data', r));
  ensureDir(SESSION_DIR);

  // Generate UUID for filename and session
  const credentialId = randomUUID();
  const filename = `${credentialId}.json`;
  const filePath = path.join(SESSION_DIR, filename);

  // Get the storage state
  const storageState = await context.storageState();

  // Create session object with only required fields
  const sessionData = {
    credentialId: credentialId,
    provider: 'chat-gpt',
    storageState,
  };

  // Save session data to file
  fs.writeFileSync(filePath, JSON.stringify(sessionData, null, 2));

  console.log('Credential ID: ', credentialId);
  console.log(
    'Use the Credential ID and send a POST request to /api/v1/sessions to create a new session with this credentials.',
  );

  await browser.close();
}

saveSession().catch((err) => {
  console.error(
    'Error:',
    // eslint-disable-next-line @typescript-eslint/no-unsafe-member-access
    err && typeof err === 'object' ? err.message || err : err,
  );
  process.exit(1);
});
