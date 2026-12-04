//import { createInterface } from 'node:readline/promises';
//import { stdin as input, stdout as output } from 'node:process';
import { chromium } from 'playwright';
import { PlaywrightPracticePage } from '../src/pages/playwright-practice.page.js';

async function main(): Promise<void> {
  // channel: 'chrome' launches the locally installed Google Chrome browser.
  const browser = await chromium.launch({ channel: 'chrome', headless: false });

  try {
    const page = await browser.newPage();
    const practicePage = new PlaywrightPracticePage(page);

    await practicePage.open();
    console.log(`Opened: ${page.url()}`);
    console.log('The PlaywrightPractice page is ready in Chrome.');

   // const prompt = createInterface({ input, output });
    //await prompt.question('Press Enter to close the browser...');
    //prompt.close();

  } finally {
    await browser.close();
  }
}

main().catch((error: unknown) => {
  console.error('Could not launch the Playwright practice page:', error);
 // process.exitCode = 1;
});
