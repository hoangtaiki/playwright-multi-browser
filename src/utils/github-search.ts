import { Page } from 'playwright';

/**
 * Performs a robust search on GitHub using the main header search input.
 * @param page Playwright Page instance already navigated to https://github.com
 * @param query The search query string
 */
export async function searchGitHub(page: Page, query: string): Promise<void> {
  const headerMenu = page.locator('.HeaderMenu');
  await headerMenu.waitFor({ state: 'visible', timeout: 5000 });
  const searchInput = headerMenu.getByPlaceholder('Search or jump to...');
  await searchInput.click();
  const searchSuggestions = page.locator('.search-suggestions');
  const searchInputField = searchSuggestions.locator('input#query-builder-test');
  await searchInputField.fill(query);
  await page.press('input#query-builder-test', 'Enter');
}
