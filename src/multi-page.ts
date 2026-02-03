import { chromium, Browser, BrowserContext, Page } from 'playwright';

// Example users (replace with real credentials for login flows)
const users = [
  { username: 'user1', password: 'pass1', url: 'https://docs.github.com' },
  { username: 'user2', password: 'pass2', url: 'https://playwright.dev/docs/intro' },
  { username: 'user3', password: 'pass3', url: 'https://www.typescriptlang.org/docs/' },
  { username: 'user4', password: 'pass4', url: 'https://nodejs.org/en/docs/' },
];

async function runMultiUserDemo() {
  console.log('🚀 Starting multi-user, multi-context demo...\n');

  // Launch single browser instance
  const browser: Browser = await chromium.launch({
    headless: false,
    slowMo: 30,
  });

  const contexts: BrowserContext[] = [];
  const pages: Page[] = [];

  try {
    // Create a separate context and page for each user
    for (const {} of users) {
      const context = await browser.newContext();
      const page = await context.newPage();
      contexts.push(context);
      pages.push(page);
    }

    // Navigate each page to its user's URL
    await Promise.all(users.map((user, i) => pages[i].goto(user.url)));

    // Print page titles
    console.log('📋 Page titles loaded:');
    const titles = await Promise.all(pages.map((page) => page.title()));
    titles.forEach((title, i) => {
      console.log(`  ${i + 1}. ${title} (User: ${users[i].username})`);
    });

    // Example: Each user could log in here (replace with real login logic)
    // for (let i = 0; i < users.length; i++) {
    //   await pages[i].fill('input[name="username"]', users[i].username);
    //   await pages[i].fill('input[name="password"]', users[i].password);
    //   await pages[i].click('button[type="submit"]');
    // }

    // Take screenshots for each user
    console.log('\n📸 Taking screenshots for each user...');
    await Promise.all(
      pages.map(async (page, i) => {
        const filename = `user${i + 1}-page.png`;
        await page.screenshot({ path: `screenshots/${filename}`, fullPage: true });
        console.log(`  📷 Saved: ${filename}`);
      }),
    );

    // Clean up all contexts
    await Promise.all(contexts.map((ctx) => ctx.close()));
    console.log('\n📈 Multi-user demo completed successfully!');
  } catch (error) {
    console.error('❌ Error in multi-user demo:', error);
  } finally {
    await browser.close();
    console.log('✅ Browser closed');
  }
}

runMultiUserDemo().catch(console.error);
