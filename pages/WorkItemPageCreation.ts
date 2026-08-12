import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

export class WorkItemPage extends BasePage {
  readonly newWorkItemBtn: Locator;
  readonly titleInput: Locator;
  readonly descriptionEditor: Locator;
  readonly submitBtn: Locator;
  readonly successToast: Locator;

  readonly stateDropdownBtn: Locator;
  readonly priorityDropdownBtn: Locator;
  readonly assigneesDropdownBtn: Locator;

  readonly draftHeading: Locator;
  readonly discardBtn: Locator;
  readonly saveToDraftsBtn: Locator;

  readonly titleValidationError: Locator;

  constructor(page: Page) {
    super(page);

    this.newWorkItemBtn = page.getByText('New work item', { exact: false }).first();
    this.titleInput = page.locator('input#name');
    this.descriptionEditor = page.locator('#editor-container-issue-modal-editor');
    this.submitBtn = page.getByRole('button', { name: 'Save', exact: true });
    this.successToast = page.getByText(/created successfully/i);

    this.stateDropdownBtn = page.locator('button').filter({ hasText: /State|Backlog|Todo|In Progress|Done|Cancelled/i }).first();
    this.priorityDropdownBtn = page.locator('button').filter({ hasText: /None|Urgent|High|Medium|Low/i }).first();
    this.assigneesDropdownBtn = page.locator('button').filter({ hasText: /Assignees/i }).first();

    this.draftHeading = page.getByRole('heading', { name: 'Save this draft?' });
    this.discardBtn = page.getByRole('button', { name: 'Discard', exact: true });
    this.saveToDraftsBtn = page.getByRole('button', { name: 'Save to Drafts', exact: true });

    this.titleValidationError = page.getByText('Title should be less than 255 characters');
  }

  async openCreateModal() {
    await this.newWorkItemBtn.click();
  }

  async selectState(stateName: string) {
    await this.stateDropdownBtn.click();
    await this.page.getByRole('option', { name: stateName, exact: false }).first().click();
  }

  async selectPriority(priorityLevel: string) {
    await this.priorityDropdownBtn.click();
    await this.page.getByRole('option', { name: priorityLevel, exact: false }).first().click();
  }
}