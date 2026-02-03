import { chromium, webkit, Browser, BrowserContext, Page } from 'playwright';
import { searchGitHub } from './utils/github-search.js';

async function runChromeSafariDemo(): Promise<void> {
  let chromeBrowser: Browser | null = null;
  let safariBrowser: Browser | null = null;

  try {
    // Launch different browser engines
    chromeBrowser = await chromium.launch({
      headless: false,
      slowMo: 1000, // Add delay for better visibility
    });
    safariBrowser = await webkit.launch({
      headless: false,
      slowMo: 1000,
    });

    const chromeContext: BrowserContext = await chromeBrowser.newContext();
    const safariContext: BrowserContext = await safariBrowser.newContext();

    const chromePage: Page = await chromeContext.newPage();
    const safariPage: Page = await safariContext.newPage();

    // Navigate to GitHub
    await Promise.all([
      chromePage.goto('https://github.com'),
      safariPage.goto('https://github.com'),
    ]);

    console.log('Chrome → GitHub title:', await chromePage.title());
    console.log('Safari → GitHub title:', await safariPage.title());

    // Demo interaction in both browsers
    const searchQuery = 'playwright e2e testing';

    // Perform searches in parallel
    await Promise.all([
      searchGitHub(chromePage, searchQuery),
      searchGitHub(safariPage, searchQuery),
    ]);

    console.log('Both browsers completed search');

    // Take screenshots for comparison
    await Promise.all([
      chromePage.screenshot({
        path: 'screenshots/chrome-search.png',
        fullPage: true,
      }),
      safariPage.screenshot({
        path: 'screenshots/safari-search.png',
        fullPage: true,
      }),
    ]);

    console.log('Screenshots saved');

    // Wait a moment to see results
    await new Promise((resolve) => setTimeout(resolve, 3000));
  } catch (error) {
    console.error('Error in multi-browser demo:', error);
  } finally {
    // Clean up resources
    await Promise.all([chromeBrowser?.close(), safariBrowser?.close()]);
  }
}

runChromeSafariDemo().catch(console.error);
