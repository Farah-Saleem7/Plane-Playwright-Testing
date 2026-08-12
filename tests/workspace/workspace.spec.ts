import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';
import { WorkspacePage } from '../../pages/WorkspacePage';

test.describe('Plane Workspace Settings Module', () => {
  let loginPage: LoginPage;
  let workspacePage: WorkspacePage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    workspacePage = new WorkspacePage(page);

    await loginPage.navigate('/sign-in');
    await loginPage.login('fara7.saleem@gmail.com', 'Farah123test@');
    await expect(page).toHaveURL(/.*farahtesting/);

    await page.goto('https://app.plane.so/farahtesting/');
    await workspacePage.navigateToSettings();
  });


  test('TC_WORKSPACE_001: Verify Workspace Settings UI controls and field initial states', async () => {
    await expect(workspacePage.workspaceNameInput).toBeVisible();
    await expect(workspacePage.workspaceNameInput).toBeEditable();

    await expect(workspacePage.workspaceUrlInput).toBeVisible();
    await expect(workspacePage.workspaceUrlInput).toBeDisabled();

    await expect(workspacePage.companySizeDropdown).toBeVisible();
    await expect(workspacePage.companySizeDropdown).toBeEnabled();

    await expect(workspacePage.timezoneDropdown).toBeVisible();
    await expect(workspacePage.timezoneDropdown).toBeEnabled();

    await expect(workspacePage.saveChangesBtn).toBeVisible();
    await expect(workspacePage.saveChangesBtn).toBeEnabled();
  });

  test('TC_WORKSPACE_002: Successfully update workspace name and verify persistence', async () => {
    const updatedName = `Farah_Workspace_${Date.now()}`;

    await workspacePage.updateWorkspaceName(updatedName);

    await expect(workspacePage.workspaceNameInput).toHaveValue(updatedName);
    await expect(workspacePage.successToast).toBeVisible();
  });

  test('TC_WORKSPACE_003: Successfully update company size and timezone settings', async () => {
    const updatedName = `Workspace_${Date.now()}`;

    await workspacePage.updateWorkspaceDetails({
      name: updatedName,
      companySize: 'Just myself',
      timezone: 'UTC',
    });

    await expect(workspacePage.workspaceNameInput).toHaveValue(updatedName);
    await expect(workspacePage.companySizeDropdown).toContainText(/Just myself/i);
    await expect(workspacePage.timezoneDropdown).toContainText(/UTC/i);
    await expect(workspacePage.successToast).toBeVisible();
  });


  test('TC_WORKSPACE_004: Prevent updating workspace with an empty name', async () => {
    await workspacePage.workspaceNameInput.clear();
    await expect(workspacePage.workspaceNameInput).toHaveValue('');

    await workspacePage.saveChangesBtn.click();

    await expect(workspacePage.successToast).toBeHidden();
    await expect(workspacePage.workspaceNameInput).toBeVisible();
  });

  test('TC_WORKSPACE_005: Reject workspace name containing invalid special characters', async () => {
    const invalidName = `QA Workspace @#$%^&*()_+~|{} ${Date.now()}`;

    await workspacePage.updateWorkspaceName(invalidName);

    await expect(workspacePage.invalidCharError).toBeVisible();
    await expect(workspacePage.successToast).toBeHidden();
  });


  test('TC_WORKSPACE_006: Allow exactly 80 characters for workspace name upper boundary', async () => {
    const valid80CharName = 'W'.repeat(80);

    await workspacePage.updateWorkspaceName(valid80CharName);

    await expect(workspacePage.workspaceNameInput).toHaveValue(valid80CharName);
    await expect(workspacePage.successToast).toBeVisible();
  });

  test('TC_WORKSPACE_007: Reject workspace name exceeding 80 characters boundary', async () => {
    const invalid81CharName = 'W'.repeat(81);

    await workspacePage.updateWorkspaceName(invalid81CharName);

    await expect(workspacePage.maxLengthError).toBeVisible();
    await expect(workspacePage.successToast).toBeHidden();
  });
});