import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

export class ProjectWorkItemsPage extends BasePage {
  readonly workItemsSubMenu: Locator;
  readonly overviewSubMenu: Locator;
  readonly viewsSubMenu: Locator;
  readonly pagesSubMenu: Locator;
  readonly projectBreadcrumb: Locator;
  readonly pageBreadcrumb: Locator;

  readonly pageHeaderTitle: Locator;
  readonly totalCountBadge: Locator;
  readonly addWorkItemButton: Locator;
  readonly analyticsButton: Locator;
  readonly displayMenuButton: Locator;

  readonly listViewButton: Locator;
  readonly kanbanViewButton: Locator;
  readonly calendarViewButton: Locator;
  readonly spreadsheetViewButton: Locator;
  readonly ganttViewButton: Locator;

  readonly backlogGroupHeader: Locator;
  readonly todoGroupHeader: Locator;
  readonly inProgressGroupHeader: Locator;
  readonly doneGroupHeader: Locator;

  readonly displayPropertiesHeading: Locator;
  readonly groupByHeading: Locator;
  readonly orderByHeading: Locator;

  constructor(page: Page) {
    super(page);

    // Breadcrumb locators
    this.projectBreadcrumb = page.locator('div').filter({ hasText: /^Testing$/ }).first();
    this.pageBreadcrumb = page.locator('div').filter({ hasText: /^Work items$/ }).first();

    this.workItemsSubMenu = page.locator('a[href$="/issues/"]').filter({ hasText: /^Work items$/i });
    this.overviewSubMenu = page.locator('a[href$="/overview/"]').filter({ hasText: /^Overview$/i });
    this.viewsSubMenu = page.locator('a[href$="/views/"]').filter({ hasText: /^Views$/i });
    this.pagesSubMenu = page.locator('a[href$="/pages/"]').filter({ hasText: /^Pages$/i });

    this.pageHeaderTitle = page.getByRole('heading', { name: 'Work items' }).or(page.getByText('Work items', { exact: true }));
    this.totalCountBadge = page.locator('span').filter({ hasText: /^7$/ });
    this.addWorkItemButton = page.getByRole('button', { name: 'Add work item' });
    this.analyticsButton = page.getByRole('button', { name: 'Analytics' });
    this.displayMenuButton = page.locator('button').filter({ hasText: /^Display$/i }).first();

    this.listViewButton = page.locator('button').filter({ hasText: /^List$/i }).or(page.getByRole('button', { name: /list/i })).first();
    this.kanbanViewButton = page.locator('button').filter({ hasText: /^Kanban$/i }).or(page.getByRole('button', { name: /kanban/i })).first();
    this.calendarViewButton = page.locator('button').filter({ hasText: /^Calendar$/i }).or(page.getByRole('button', { name: /calendar/i })).first();
    this.spreadsheetViewButton = page.locator('button').filter({ hasText: /^Spreadsheet$/i }).or(page.getByRole('button', { name: /spreadsheet/i })).first();
    this.ganttViewButton = page.locator('button').filter({ hasText: /^Gantt$/i }).or(page.getByRole('button', { name: /gantt/i })).first();

    this.backlogGroupHeader = page.getByText(/^Backlog/i).first();
    this.todoGroupHeader = page.getByText(/^Todo/i).first();
    this.inProgressGroupHeader = page.getByText(/^In Progress/i).first();
    this.doneGroupHeader = page.getByText(/^Done/i).first();

    this.displayPropertiesHeading = page.getByText('Display Properties', { exact: true });
    this.groupByHeading = page.getByText('Group by', { exact: true });
    this.orderByHeading = page.getByText('Order by', { exact: true });
  }

 
  async openDisplayMenu() {
    await this.displayMenuButton.click();
    await this.displayPropertiesHeading.waitFor({ state: 'visible', timeout: 5000 });
  }

 
  getDisplayPropertyButton(propertyName: string): Locator {
    return this.page
      .locator('div')
      .filter({ has: this.displayPropertiesHeading })
      .locator('button')
      .filter({ hasText: new RegExp(`^${propertyName}$`, 'i') })
      .first();
  }

  
  getGroupByOption(optionName: string): Locator {
    return this.page
      .locator('div')
      .filter({ has: this.groupByHeading })
      .locator('span, label, div')
      .filter({ hasText: new RegExp(`^${optionName}$`, 'i') })
      .first();
  }

  
  getOrderByOption(optionName: string): Locator {
    return this.page
      .locator('div')
      .filter({ has: this.orderByHeading })
      .locator('span, label, div')
      .filter({ hasText: new RegExp(`^${optionName}$`, 'i') })
      .first();
  }

 
  getGroupHeaderWithCount(groupName: string, count: number): Locator {
    return this.page
      .locator('div, header, section')
      .filter({ hasText: new RegExp(groupName, 'i') })
      .filter({ hasText: count.toString() })
      .first();
  }


  async selectProjectAndNavigateToWorkItems(projectName: string) {
    const projectLink = this.page
      .locator('a[href*="/projects/"]')
      .filter({ hasText: projectName })
      .first();

    await projectLink.waitFor({ state: 'visible', timeout: 15000 });
    await projectLink.scrollIntoViewIfNeeded();
    await projectLink.click();

    const workItemsSubLink = this.page
      .locator('a[href$="/issues/"]')
      .filter({ hasText: /^Work items$/i })
      .first();

    await workItemsSubLink.waitFor({ state: 'visible', timeout: 10000 });
    await workItemsSubLink.click();
    await this.page.waitForURL(/.*issues/, { timeout: 15000 });
  }

  getWorkItemByKey(key: string): Locator {
    return this.page.getByText(key, { exact: true });
  }

  getWorkItemByTitle(title: string): Locator {
    return this.page.getByText(title, { exact: false });
  }

  getPriorityBadge(priority: string): Locator {
    return this.page.getByText(priority, { exact: true });
  }
}