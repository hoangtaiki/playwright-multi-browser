import { chromium, Browser, BrowserContext, Page } from 'playwright';
import { searchGitHub } from './utils/github-search.js';

async function runSingleBrowserDemo() {
  // Launch single browser instance
  const browser: Browser = await chromium.launch({
    headless: false, // Set to true in CI/headless runs
    slowMo: 50, // Optional: slows down actions for demo visibility
  });

  try {
    // Create isolated context (like incognito)
    const context: BrowserContext = await browser.newContext();

    // Open multiple pages (tabs) in the same context
    const page1: Page = await context.newPage();
    const page2: Page = await context.newPage();
    const page3: Page = await context.newPage();

    // Demo: Navigate + basic interactions
    await page1.goto('https://example.com');
    console.log('Page 1 title:', await page1.title());

    await page2.goto('https://news.ycombinator.com');
    console.log('Page 2 title:', await page2.title());

    await page3.goto('https://github.com');
    await searchGitHub(page3, 'playwright typescript');
    console.log('Page 3 → searched for "playwright typescript"');

    // Optional: Take screenshots for GitHub README
    await page3.screenshot({ path: 'screenshots/github-search.png', fullPage: true });

    // Clean up
    await context.close();
  } catch (error) {
    console.error('Error in single browser demo:', error);
  } finally {
    await browser.close();
  }
}

runSingleBrowserDemo().catch(console.error);
