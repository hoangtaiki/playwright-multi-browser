import { chromium, webkit, firefox, Browser, BrowserContext, Page } from 'playwright';
import { searchGitHub } from './utils/github-search.js';

async function runTripleBrowserDemo() {
  console.log('🚀 Launching three browser engines...\n');

  // Launch all three major browser engines
  const chromeBrowser: Browser = await chromium.launch({ headless: false });
  const safariBrowser: Browser = await webkit.launch({ headless: false });
  const firefoxBrowser: Browser = await firefox.launch({ headless: false });

  try {
    // Create contexts for each browser
    const chromeContext: BrowserContext = await chromeBrowser.newContext();
    const safariContext: BrowserContext = await safariBrowser.newContext();
    const firefoxContext: BrowserContext = await firefoxBrowser.newContext();

    // Create pages
    const chromePage: Page = await chromeContext.newPage();
    const safariPage: Page = await safariContext.newPage();
    const firefoxPage: Page = await firefoxContext.newPage();

    // Demo: Test a responsive website across all browsers
    const testUrl = 'https://playwright.dev';

    console.log('📱 Testing Playwright website across all browsers...\n');

    // Navigate all browsers simultaneously
    await Promise.all([
      chromePage.goto(testUrl),
      safariPage.goto(testUrl),
      firefoxPage.goto(testUrl),
    ]);

    // Get titles from all browsers
    const [chromeTitle, safariTitle, firefoxTitle] = await Promise.all([
      chromePage.title(),
      safariPage.title(),
      firefoxPage.title(),
    ]);

    console.log('📊 Results:');
    console.log(`Chrome (Chromium): ${chromeTitle}`);
    console.log(`Safari (WebKit):   ${safariTitle}`);
    console.log(`Firefox (Gecko):   ${firefoxTitle}`);

    // Test search functionality across browsers
    console.log('\n🔍 Testing search functionality on GitHub...');
    const searchTerm = 'API testing';
    // Navigate all browsers to GitHub for search demo
    await Promise.all([
      chromePage.goto('https://github.com'),
      safariPage.goto('https://github.com'),
      firefoxPage.goto('https://github.com'),
    ]);
    // Perform search in all browsers using the improved GitHub search logic
    const browsers = [
      { page: chromePage, name: 'Chrome' },
      { page: safariPage, name: 'Safari' },
      { page: firefoxPage, name: 'Firefox' },
    ];

    for (const { page, name } of browsers) {
      try {
        await searchGitHub(page, searchTerm);
        console.log(`✅ ${name}: Search completed successfully`);
      } catch (error) {
        if (error instanceof Error) {
          console.log(`❌ ${name}: Search interaction failed - ${error.message}`);
        } else {
          console.log(`❌ ${name}: Search interaction failed -`, error);
        }
      }
    }

    // Take comparative screenshots
    console.log('\n📸 Taking screenshots for comparison...');

    await Promise.all([
      chromePage.screenshot({
        path: 'screenshots/chrome-playwright-site.png',
        fullPage: true,
      }),
      safariPage.screenshot({
        path: 'screenshots/safari-playwright-site.png',
        fullPage: true,
      }),
      firefoxPage.screenshot({
        path: 'screenshots/firefox-playwright-site.png',
        fullPage: true,
      }),
    ]);

    console.log('📷 Screenshots saved: chrome-*, safari-*, firefox-*.png');

    // Demonstrate browser-specific features
    console.log('\n🔧 Testing browser-specific features...');

    const userAgents = await Promise.all([
      chromePage.evaluate(() => navigator.userAgent),
      safariPage.evaluate(() => navigator.userAgent),
      firefoxPage.evaluate(() => navigator.userAgent),
    ]);

    console.log('\n🌐 User Agents:');
    userAgents.forEach((ua, index) => {
      const browserName = ['Chrome', 'Safari', 'Firefox'][index];
      console.log(`${browserName}: ${ua.substring(0, 80)}...`);
    });
  } catch (error) {
    if (error instanceof Error) {
      console.error('❌ Error in triple browser demo:', error.message);
    } else {
      console.error('❌ Error in triple browser demo:', error);
    }
  } finally {
    console.log('\n🧹 Cleaning up browsers...');
    // Clean up all browsers
    await Promise.all([chromeBrowser.close(), safariBrowser.close(), firefoxBrowser.close()]);
    console.log('✅ All browsers closed successfully');
  }
}

runTripleBrowserDemo().catch(console.error);
