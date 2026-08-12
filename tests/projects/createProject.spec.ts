import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';
import { DashboardPage } from '../../pages/DashboardPage';
import { ProjectPage } from '../../pages/ProjectPage';

function generateProjectData() {
  const timestamp = Date.now().toString().slice(-3);
  const randomLetter = Math.random().toString(36).substring(2, 3).toUpperCase();
  
  return {
    name: `${randomLetter}${timestamp} Test Project`,
    identifier: `P${randomLetter}${timestamp}`
  };
}

test.describe('Plane Project Creation', () => {
  let loginPage: LoginPage;
  let dashboardPage: DashboardPage;
  let projectPage: ProjectPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    dashboardPage = new DashboardPage(page);
    projectPage = new ProjectPage(page);

    await loginPage.navigate('/sign-in');
    await loginPage.login('fara7.saleem@gmail.com', 'Farah123test@');
    await expect(page).toHaveURL(/.*farahtesting/);

    await page.goto('https://app.plane.so/farahtesting/projects/');
  });

  test('TC_PROJ_001: Create project with all valid fields', async ({ page }) => {
    const projectData = generateProjectData();

    await projectPage.createProject(
      projectData.name,
      'Project details description',
      '🚀',
      'public',
      projectData.identifier
    );

    await projectPage.openProject();
    await expect(page).toHaveURL(/.*\/issues/);
  });

  test('TC_PROJ_002: Negative - Empty project name', async ({ page }) => {
    await projectPage.createProject('', 'Desc', '🚀', 'public');

    await expect(page.getByText('Name is required')).toBeVisible();
    await expect(page.getByText('Project ID is required')).toBeVisible();
  });
});