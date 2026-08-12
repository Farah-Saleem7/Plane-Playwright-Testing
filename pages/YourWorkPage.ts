import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

export class YourWorkPage extends BasePage {
  readonly yourWorkSidebarLink: Locator;

  // Tabs
  readonly summaryTab: Locator;
  readonly assignedTab: Locator;
  readonly createdTab: Locator;
  readonly subscribedTab: Locator;
  readonly activityTab: Locator;

  // Overview Widgets & Headings
  readonly overviewHeading: Locator;
  readonly workloadHeading: Locator;
  readonly workItemsCreatedCard: Locator;
  readonly workItemsAssignedCard: Locator;
  readonly workItemsSubscribedCard: Locator;
  readonly emptyStateText: Locator;

  constructor(page: Page) {
    super(page);

    // Sidebar navigation target
    this.yourWorkSidebarLink = page.locator('a[href*="/profile/"]').first();

    // Tab links filtered by text anchors
    this.summaryTab = page.locator('a').filter({ hasText: /^Summary$/i }).first();
    this.assignedTab = page.locator('a').filter({ hasText: /^Assigned$/i }).first();
    this.createdTab = page.locator('a').filter({ hasText: /^Created$/i }).first();
    this.subscribedTab = page.locator('a').filter({ hasText: /^Subscribed$/i }).first();
    this.activityTab = page.locator('a').filter({ hasText: /^Activity$/i }).first();

    // Widget Elements
    this.overviewHeading = page.getByText('Overview', { exact: true });
    this.workloadHeading = page.getByText('Workload', { exact: true });
    this.workItemsCreatedCard = page.getByText('Work items created', { exact: true });
    this.workItemsAssignedCard = page.getByText('Work items assigned', { exact: true });
    this.workItemsSubscribedCard = page.getByText('Work items subscribed', { exact: true });

    // Empty state container message
    this.emptyStateText = page.getByText(/No work item assigned yet/i);
  }

  async navigateToYourWork() {
    await this.yourWorkSidebarLink.click();
    await this.page.waitForURL(/.*profile.*/);
  }

  async switchTab(tabName: 'Summary' | 'Assigned' | 'Created' | 'Subscribed' | 'Activity') {
    switch (tabName) {
      case 'Summary':
        await this.summaryTab.click();
        break;
      case 'Assigned':
        await this.assignedTab.click();
        break;
      case 'Created':
        await this.createdTab.click();
        break;
      case 'Subscribed':
        await this.subscribedTab.click();
        break;
      case 'Activity':
        await this.activityTab.click();
        break;
    }
  }
}