import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';
import { WorkItemPage } from '../../pages/WorkItemPageCreation';

test.describe('Plane Work Items Module', () => {
  let loginPage: LoginPage;
  let workItemPage: WorkItemPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    workItemPage = new WorkItemPage(page);

    await loginPage.navigate('/sign-in');
    await loginPage.login('fara7.saleem@gmail.com', 'Farah123test@');
    await expect(page).toHaveURL(/.*farahtesting/);

    await page.goto('https://app.plane.so/farahtesting/');
    await expect(workItemPage.newWorkItemBtn).toBeVisible();
  });


  test('TC_WORKITEM_001: Open work item creation modal and verify UI controls', async () => {
    await workItemPage.openCreateModal();

    await expect(workItemPage.titleInput).toBeVisible();
    await expect(workItemPage.titleInput).toBeEditable();
    await expect(workItemPage.descriptionEditor).toBeVisible();
    await expect(workItemPage.stateDropdownBtn).toBeVisible();
    await expect(workItemPage.priorityDropdownBtn).toBeVisible();
    await expect(workItemPage.assigneesDropdownBtn).toBeVisible();
    await expect(workItemPage.submitBtn).toBeVisible();
    await expect(workItemPage.submitBtn).toBeEnabled();
  });

  test('TC_WORKITEM_002: Create a complete work item with title, description, state, and priority', async () => {
    const itemTitle = `Automated Work Item ${Date.now()}`;
    const itemDesc = 'Automated work item test description with full metadata parameters.';

    await workItemPage.openCreateModal();

    await workItemPage.titleInput.fill(itemTitle);
    await workItemPage.descriptionEditor.click();
    await workItemPage.page.keyboard.type(itemDesc);

    await workItemPage.selectState('Backlog');
    await workItemPage.selectPriority('High');

    await expect(workItemPage.titleInput).toHaveValue(itemTitle);
    await expect(workItemPage.descriptionEditor).toContainText(itemDesc);
    await expect(workItemPage.stateDropdownBtn).toHaveText(/Backlog/i);
    await expect(workItemPage.priorityDropdownBtn).toHaveText(/High/i);

    await workItemPage.submitBtn.click();
    await expect(workItemPage.titleInput).toBeHidden();
    await expect(workItemPage.successToast).toBeVisible();
  });


  test('TC_WORKITEM_003: Verify form submission fails when title is empty', async () => {
    await workItemPage.openCreateModal();

    await workItemPage.titleInput.clear();
    await expect(workItemPage.titleInput).toHaveValue('');

    await workItemPage.submitBtn.click();

    await expect(workItemPage.titleInput).toBeVisible();
    await expect(workItemPage.successToast).toBeHidden();
  });

  test('TC_WORKITEM_004: Dismiss creation modal using Escape key without saving data', async ({ page }) => {
    await workItemPage.openCreateModal();
    await workItemPage.titleInput.fill('Unsaved Draft Item');
    await expect(workItemPage.titleInput).toHaveValue('Unsaved Draft Item');

    await page.keyboard.press('Escape');

    await expect(workItemPage.draftHeading).toBeVisible();

    await workItemPage.discardBtn.click();

    await expect(workItemPage.titleInput).toBeHidden();
    await expect(workItemPage.draftHeading).toBeHidden();
  });


  test('TC_WORKITEM_005: Create work item with special characters and HTML strings in title', async () => {
    const specialTitle = `!<script>alert('xss')</script> @#$%^&*()_+~\`|{}[]:;<>,.?/ ${Date.now()}`;

    await workItemPage.openCreateModal();
    await workItemPage.titleInput.fill(specialTitle);
    await expect(workItemPage.titleInput).toHaveValue(specialTitle);

    await workItemPage.submitBtn.click();

    await expect(workItemPage.titleInput).toBeHidden();
    await expect(workItemPage.successToast).toBeVisible();
  });

  test('TC_WORKITEM_006: Display validation error when title exceeds 255 characters', async () => {
    const overLimitTitle = 'A'.repeat(256);

    await workItemPage.openCreateModal();
    await workItemPage.titleInput.fill(overLimitTitle);
    await expect(workItemPage.titleInput).toHaveValue(overLimitTitle);

    await workItemPage.submitBtn.click();

    await expect(workItemPage.titleValidationError).toBeVisible();
    await expect(workItemPage.titleInput).toBeVisible();
    await expect(workItemPage.successToast).toBeHidden();
  });

  test('TC_WORKITEM_007: Accept work item title at max length boundary (255 characters)', async () => {
    const maxBoundaryTitle = 'A'.repeat(255);

    await workItemPage.openCreateModal();
    await workItemPage.titleInput.fill(maxBoundaryTitle);
    await expect(workItemPage.titleInput).toHaveValue(maxBoundaryTitle);

    await workItemPage.submitBtn.click();

    await expect(workItemPage.titleInput).toBeHidden();
    await expect(workItemPage.successToast).toBeVisible();
  });
});