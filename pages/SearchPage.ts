import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

export class SearchPage extends BasePage {
  readonly searchInput: Locator;
  readonly searchResults: Locator;
  readonly noResultsMessage: Locator;

  constructor(page: Page) {
    super(page);
    this.searchInput = page.getByPlaceholder('Search').first();

    // Specific locator for search result items, excluding navigation headers
    this.searchResults = page.locator('[data-command-item="true"]');

    // Matches the "No matching results" container/text
    this.noResultsMessage = page.getByText('No matching results');
  }

  async openSearchModal() {
    await this.searchInput.click();
    await this.page.waitForTimeout(300);
  }

  async searchFor(query: string) {
    await this.searchInput.focus();
    await this.searchInput.pressSequentially(query, { delay: 50 });
  }
}