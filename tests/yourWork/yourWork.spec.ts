import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';
import { YourWorkPage } from '../../pages/YourWorkPage';

test.describe('Plane Your Work Dashboard Module', () => {
  let loginPage: LoginPage;
  let yourWorkPage: YourWorkPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    yourWorkPage = new YourWorkPage(page);

    await loginPage.navigate('/sign-in');
    await loginPage.login('fara7.saleem@gmail.com', 'Farah123test@');
    await expect(page).toHaveURL(/.*farahtesting/);

    await yourWorkPage.navigateToYourWork();
    await expect(page).toHaveURL(/.*profile/);
  });


  test('TC_YOURWORK_001: Verify default Summary tab loads with Overview widgets and Workload section', async ({ page }) => {
    await expect(yourWorkPage.summaryTab).toBeVisible();
    await expect(yourWorkPage.assignedTab).toBeVisible();
    await expect(yourWorkPage.createdTab).toBeVisible();
    await expect(yourWorkPage.subscribedTab).toBeVisible();
    await expect(yourWorkPage.activityTab).toBeVisible();

    await expect(yourWorkPage.overviewHeading).toBeVisible();
    await expect(yourWorkPage.workloadHeading).toBeVisible();

    await expect(yourWorkPage.workItemsCreatedCard).toBeVisible();
    await expect(yourWorkPage.workItemsAssignedCard).toBeVisible();
    await expect(yourWorkPage.workItemsSubscribedCard).toBeVisible();

    await expect(page.getByText('Backlog', { exact: true })).toBeVisible();
    await expect(page.getByText('Not started', { exact: true })).toBeVisible();
    await expect(page.getByText('Working on', { exact: true })).toBeVisible();
    await expect(page.getByText('Completed', { exact: true })).toBeVisible();
    await expect(page.getByText('Canceled', { exact: true })).toBeVisible();

    await expect(page.getByText('Work items by Priority')).toBeVisible();
    await expect(page.getByText('Work items by state')).toBeVisible();

    await expect(page.getByText('Farah Saleem')).toBeVisible();
    await expect(page.getByText(/Joined on/i)).toBeVisible();
    await expect(page.getByText(/Timezone/i)).toBeVisible();
  });

  test('TC_YOURWORK_002: Verify tab navigation across Assigned, Created, Subscribed, and Activity', async ({ page }) => {
    await yourWorkPage.switchTab('Subscribed');
    await expect(page).toHaveURL(/.*subscribed/);

    await yourWorkPage.switchTab('Created');
    await expect(page).toHaveURL(/.*created/);

    await yourWorkPage.switchTab('Assigned');
    await expect(page).toHaveURL(/.*assigned/);

    await yourWorkPage.switchTab('Activity');
    await expect(page).toHaveURL(/.*activity/);

    await yourWorkPage.switchTab('Summary');
    await expect(page).toHaveURL(/.*profile\/[^/]+\/?$/);
  });

 test('TC_YOURWORK_003: Verify Subscribed tab lists subscribed items and view controls', async ({ page }) => {
  await yourWorkPage.switchTab('Subscribed');
  await expect(page).toHaveURL(/.*subscribed/);

  await expect(page.getByText(/All work items/i)).toBeVisible();

  await expect(page.getByRole('button', { name: 'Display' })).toBeVisible();
});


  test('TC_YOURWORK_004: Verify empty state containers for unassigned work items', async () => {
    await yourWorkPage.switchTab('Summary');

    const emptyStates = yourWorkPage.emptyStateText;
    await expect(emptyStates.first()).toBeVisible({ timeout: 10000 });
    await expect(emptyStates.nth(1)).toBeVisible();
  });

  test('TC_YOURWORK_005: Validate direct path navigation to Subscribed sub-route', async ({ page }) => {
    const currentUrl = page.url().replace(/\/$/, '');
    await page.goto(`${currentUrl}/subscribed`);

    await expect(page).toHaveURL(/.*subscribed/);
    await expect(yourWorkPage.subscribedTab).toBeVisible();
  });
});