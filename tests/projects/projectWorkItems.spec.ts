import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';
import { ProjectWorkItemsPage } from '../../pages/ProjectWorkItemsPage';

test.describe('Plane Project Work Items Module - Combined Test Suite', () => {
  let loginPage: LoginPage;
  let projectWorkItemsPage: ProjectWorkItemsPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    projectWorkItemsPage = new ProjectWorkItemsPage(page);

    await loginPage.navigate('/sign-in');
    await loginPage.login('fara7.saleem@gmail.com', 'Farah123test@');
    await expect(page).toHaveURL(/.*farahtesting/);

    await projectWorkItemsPage.selectProjectAndNavigateToWorkItems('Testing');
  });


  test('TC_PROJECT_WORKITEMS_001: Verify header UI, state group counters, and work item cards', async () => {
    
    await expect(projectWorkItemsPage.projectBreadcrumb).toBeVisible();
    await expect(projectWorkItemsPage.pageBreadcrumb).toBeVisible();
    await expect(projectWorkItemsPage.totalCountBadge).toBeVisible();
    await expect(projectWorkItemsPage.displayMenuButton).toBeVisible();
    await expect(projectWorkItemsPage.analyticsButton).toBeVisible();
    await expect(projectWorkItemsPage.addWorkItemButton).toBeVisible();

    await expect(projectWorkItemsPage.backlogGroupHeader).toBeVisible();
    await expect(projectWorkItemsPage.todoGroupHeader).toBeVisible();
    await expect(projectWorkItemsPage.inProgressGroupHeader).toBeVisible();
    await expect(projectWorkItemsPage.doneGroupHeader).toBeVisible();

    await expect(projectWorkItemsPage.getGroupHeaderWithCount('Backlog', 3)).toBeVisible();
    await expect(projectWorkItemsPage.getGroupHeaderWithCount('Todo', 1)).toBeVisible();
    await expect(projectWorkItemsPage.getGroupHeaderWithCount('In Progress', 2)).toBeVisible();
    await expect(projectWorkItemsPage.getGroupHeaderWithCount('Done', 1)).toBeVisible();

    await expect(projectWorkItemsPage.getWorkItemByKey('TESTI-3')).toBeVisible();
    await expect(projectWorkItemsPage.getWorkItemByKey('TESTI-6')).toBeVisible();
    await expect(projectWorkItemsPage.getWorkItemByKey('TESTI-7')).toBeVisible();
    await expect(projectWorkItemsPage.getWorkItemByKey('TESTI-2')).toBeVisible();
    await expect(projectWorkItemsPage.getWorkItemByKey('TESTI-4')).toBeVisible();
    await expect(projectWorkItemsPage.getWorkItemByKey('TESTI-5')).toBeVisible();

    await expect(projectWorkItemsPage.getWorkItemByTitle('2. Invite your team')).toBeVisible();
    await expect(projectWorkItemsPage.getWorkItemByTitle('5. Use Cycles to time box tasks')).toBeVisible();
    await expect(projectWorkItemsPage.getWorkItemByTitle('6. Customize your settings')).toBeVisible();

    await expect(projectWorkItemsPage.getPriorityBadge('High').first()).toBeVisible();
    await expect(projectWorkItemsPage.getPriorityBadge('Low').first()).toBeVisible();
    await expect(projectWorkItemsPage.getPriorityBadge('None').first()).toBeVisible();
  });


  test('TC_PROJECT_WORKITEMS_002: Verify Display options panel structure, property toggles, and layout options', async () => {
    await projectWorkItemsPage.openDisplayMenu();

    await expect(projectWorkItemsPage.displayPropertiesHeading).toBeVisible();
    await expect(projectWorkItemsPage.groupByHeading).toBeVisible();
    await expect(projectWorkItemsPage.orderByHeading).toBeVisible();

    const expectedProperties = [
      'ID', 'Assignee', 'Start date', 'Due date', 'Labels', 'Priority',
      'State', 'Sub-work item count', 'Attachment count', 'Link',
      'Estimate', 'Module', 'Cycle', 'Created by'
    ];
    for (const prop of expectedProperties) {
      await expect(projectWorkItemsPage.getDisplayPropertyButton(prop)).toBeVisible();
    }

    const expectedGroupByOptions = ['States', 'Priority', 'Cycle', 'Module', 'Labels', 'Assignees', 'Created by', 'None'];
    for (const option of expectedGroupByOptions) {
      await expect(projectWorkItemsPage.getGroupByOption(option)).toBeVisible();
    }

    const expectedOrderByOptions = ['Manual - Rank', 'Created at', 'Updated at', 'Start date', 'Due date', 'Priority'];
    for (const option of expectedOrderByOptions) {
      await expect(projectWorkItemsPage.getOrderByOption(option)).toBeVisible();
    }
  });


  test('TC_PROJECT_WORKITEMS_003: Execute Display panel customizations (toggling properties, re-grouping, and sorting)', async () => {
    await projectWorkItemsPage.openDisplayMenu();

    const startDateButton = projectWorkItemsPage.getDisplayPropertyButton('Start date');
    await expect(startDateButton).toBeVisible();
    await startDateButton.click();

    const priorityGroupOption = projectWorkItemsPage.getGroupByOption('Priority');
    await expect(priorityGroupOption).toBeVisible();
    await priorityGroupOption.click();

    const createdAtOrderOption = projectWorkItemsPage.getOrderByOption('Created at');
    await expect(createdAtOrderOption).toBeVisible();
    await createdAtOrderOption.click();
  });
});