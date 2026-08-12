import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

export class DashboardPage extends BasePage {
  readonly searchInput: Locator;

  constructor(page: Page) {
    super(page);
    // Target the global search input bar which is always present on the home page
    this.searchInput = page.locator('input[placeholder="Search"]');
  }
}