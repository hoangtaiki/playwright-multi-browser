# Playwright Multi-Browser Demo (TypeScript)

A comprehensive TypeScript demonstration showcasing Playwright's multi-browser and multi-page capabilities. Perfect for learning browser automation, cross-browser testing, and modern async patterns.

## Features

- 🎭 **Multiple Browser Engines**: Chromium, WebKit (Safari), and Firefox support
- 🪟 **Multiple Pages/Tabs**: Isolated contexts and concurrent operations
- 📸 **Screenshot Comparison**: Visual regression testing across browsers  
- 🛡️ **Type Safety**: Full TypeScript support with proper types
- 🚀 **Modern Async**: Promise-based patterns with error handling

## Project Structure

```
playwright-multi-browser/
├── package.json
├── tsconfig.json
├── single-browser.ts    # Demo: Multiple tabs in single Chromium browser
├── chrome-safari.ts     # Demo: Chrome vs Safari comparison
├── triple-browser.ts    # Demo: Chrome vs Safari vs Firefox
├── multi-page.ts        # Demo: Single browser, multiple documentation pages
└── README.md
```

## Installation

1. **Clone and setup**:
   ```bash
   npm install
   ```

2. **Install Playwright browsers** (one-time setup):
   ```bash
   npx playwright install
   ```

## Running the Demos

### Single Browser Demo
Opens multiple tabs in Chromium and performs different actions:

```bash
npm run start:single
```

**What it does:**
- Opens 3 tabs in the same browser context
- Navigates to different websites (example.com, Hacker News, GitHub)
- Performs search on GitHub using improved selectors
- Takes screenshots for documentation

### Chrome vs Safari Demo
Compares the same actions across Chrome and Safari browsers:

```bash
npm run start:chrome-safari
```

**What it does:**
- Launches both Chromium and WebKit (Safari)
- Performs identical GitHub searches in both browsers
- Takes comparative screenshots
- Demonstrates cross-browser compatibility testing


### Multi-Page Documentation Demo
Simulate multiple users with isolated browser contexts:

```bash
npm run start:multi-page
```

**What it does:**
- Launches a single browser instance
- Creates a separate browser context and page for each user (simulating real user isolation)
- Navigates each user to a different documentation site (GitHub, Playwright, TypeScript, Node.js)
- (Extendable) Each user can perform their own login and actions independently
- Takes screenshots for each user session
- Demonstrates best practices for multi-user automation and parallel flows

**Why this matters:**
- Each user is fully isolated (separate cookies, sessions, storage)
- Perfect for testing multi-user scenarios, login flows, or collaborative features
- Easily extend to add login, user-specific actions, or assertions for each user

### Triple-Browser Demo
**ADVANCED!** Tests across all three major browser engines:

```bash
npm run start:triple
```

**What it does:**
- Launches Chromium, WebKit (Safari), AND Firefox
- Tests the same website across all three engines
- Compares user agents and browser-specific features
- Takes screenshots from all three browsers
- Perfect for comprehensive cross-browser testing

## Key Concepts Demonstrated

### 1. Browser Isolation
Each browser instance is completely isolated with separate:
- Cookies and sessions
- Local storage
- Cache
- User agent

### 2. Context Management
```typescript
const context: BrowserContext = await browser.newContext();
// Creates isolated "incognito-like" sessions
```

### 3. Concurrent Operations
```typescript
await Promise.all([
  page1.goto('https://site1.com'),
  page2.goto('https://site2.com'),
  page3.goto('https://site3.com'),
]);
```

### 4. Error Handling & Cleanup
Proper resource management with try/catch/finally blocks to ensure browsers are closed.

## Use Cases

### Development & Testing
- **Cross-browser compatibility**: Test the same user flow across different engines
- **Performance testing**: Compare page load times across browsers
- **Visual regression**: Screenshot comparison to catch UI changes
- **Parallel testing**: Run tests concurrently to save time

### Web Scraping & Automation
- **Multi-session scraping**: Simulate multiple users simultaneously
- **Rate limit handling**: Distribute requests across browser instances
- **A/B testing**: Compare different user experiences

## Advanced Features You Can Add

### Device Emulation
```typescript
const context = await browser.newContext({
  ...devices['iPhone 12'],
});
```

### Network Interception
```typescript
await page.route('**/*.{png,jpg,jpeg}', route => route.abort());
```

### Video Recording
```typescript
const context = await browser.newContext({
  recordVideo: { dir: 'videos/' }
});
```

## Screenshots

The demos automatically generate screenshots:
- `github-search.png` - Single browser search results
- `chrome-search.png` - Chrome browser search results  
- `safari-search.png` - Safari browser search results
- `chrome-playwright-site.png`, `safari-playwright-site.png`, `firefox-playwright-site.png` - Triple browser comparison
- `github-docs.png`, `playwright-docs.png`, `typescriptlang-docs.png`, `nodejs-docs.png` - Multi-page documentation screenshots

## Requirements

- Node.js 16+ 
- TypeScript 4.5+
- Playwright browsers (auto-installed)

## Contributing

Feel free to add more demo scenarios:
- Firefox integration
- Mobile device emulation  
- Form automation examples
- API testing integration

## License

MIT License - Feel free to use this for learning and portfolios!

---

**Happy Browser Automation!** 🚀