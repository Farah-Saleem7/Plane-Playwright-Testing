import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

export interface WorkspaceData {
  name: string;
  companySize?: string;
  timezone?: string;
}

export class WorkspacePage extends BasePage {
  readonly settingsSidebarLink: Locator;
  readonly workspaceNameInput: Locator;
  readonly workspaceUrlInput: Locator;
  readonly companySizeDropdown: Locator;
  readonly timezoneDropdown: Locator;
  readonly saveChangesBtn: Locator;
  readonly successToast: Locator;

  // Validation Error Locators
  readonly nameValidationError: Locator;
  readonly invalidCharError: Locator;
  readonly maxLengthError: Locator;

  constructor(page: Page) {
    super(page);

    this.settingsSidebarLink = page.getByRole('link', { name: 'Settings', exact: true });
    
    // Main Settings Inputs & Selectors
    this.workspaceNameInput = page.locator('input[name="name"], input#name').first();
    // Locate URL field by value pattern or container
    this.workspaceUrlInput = page.locator('input[value*="app.plane.so"]').first();
    this.companySizeDropdown = page.locator('button').filter({ hasText: /Just myself|5-10|11-50|50\+/i }).first();
    this.timezoneDropdown = page.locator('button').filter({ hasText: /UTC|GMT|Timezone/i }).first();
    this.saveChangesBtn = page.getByRole('button', { name: /Update workspace|Save changes/i }).first();
    this.successToast = page.getByText(/workspace updated successfully|saved/i).first();

    // Specific Inline Errors
    this.nameValidationError = page.getByText(/name is required|cannot be empty/i).first();
    this.invalidCharError = page.getByText('Workspace name can only contain letters, numbers, spaces, hyphens, and underscores');
    this.maxLengthError = page.getByText('Workspace name must be 80 characters or less');
  }

  async navigateToSettings() {
    await this.settingsSidebarLink.click();
    await this.page.waitForURL(/.*settings.*/);
  }

  async selectCompanySize(size: string) {
    await this.companySizeDropdown.click();
    await this.page.getByRole('option', { name: size, exact: false }).first().click();
  }

  async selectTimezone(timezone: string) {
    await this.timezoneDropdown.click();
    await this.page.getByRole('option', { name: timezone, exact: false }).first().click();
  }

  async updateWorkspaceName(newName: string) {
    await this.workspaceNameInput.clear();
    await this.workspaceNameInput.fill(newName);
    await this.saveChangesBtn.click();
  }

  async updateWorkspaceDetails(data: WorkspaceData) {
    if (data.name) {
      await this.workspaceNameInput.clear();
      await this.workspaceNameInput.fill(data.name);
    }

    if (data.companySize) {
      await this.selectCompanySize(data.companySize);
    }

    if (data.timezone) {
      await this.selectTimezone(data.timezone);
    }

    await this.saveChangesBtn.click();
  }
}