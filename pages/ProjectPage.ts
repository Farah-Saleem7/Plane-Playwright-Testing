import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from './BasePage';

export class ProjectPage extends BasePage {
  readonly addProjectButton: Locator;
  readonly projectNameInput: Locator;
  readonly descriptionInput: Locator;
  readonly createProjectButton: Locator;
  readonly openProjectLink: Locator;
  readonly validationError: Locator;

  constructor(page: Page) {
    super(page);
    this.addProjectButton = page.locator('button:has-text("Add Project")');
    this.projectNameInput = page.getByPlaceholder('Project name');
    this.descriptionInput = page.getByPlaceholder('Description');
    this.createProjectButton = page.getByRole('button', { name: 'Create project', exact: true });
    this.openProjectLink = page.getByRole('link', { name: 'Open project', exact: true });
this.validationError = page.locator('span:has-text("is required"), .text-red-500');  }

  async createProject(
    name: string,
    description: string = '',
    emoji?: string,
    visibility?: string,
    identifier?: string
  ) {
    await this.addProjectButton.click();
    await expect(this.projectNameInput).toBeVisible();

    if (name) {
      await this.projectNameInput.fill(name);
    } else {
      await this.projectNameInput.clear();
    }

    if (description) {
      const descCount = await this.descriptionInput.count();
      if (descCount > 0) {
        await this.descriptionInput.fill(description);
      }
    }

    const modal = this.page.locator('form, [role="dialog"]').first();
    if (await modal.isVisible()) {
      const modalHtml = await modal.innerHTML();
      console.log('\n--- BEGIN MODAL INNER HTML ---');
      console.log(modalHtml);
      console.log('--- END MODAL INNER HTML ---\n');
    }

    await expect(this.createProjectButton).toBeVisible();
    await expect(this.createProjectButton).toBeEnabled({ timeout: 5000 });
    await this.createProjectButton.click();
  }

  async openProject() {
    await expect(this.openProjectLink).toBeVisible();
    await this.openProjectLink.click();
  }
}