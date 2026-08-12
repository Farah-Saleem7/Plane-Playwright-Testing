import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';
import { DashboardPage } from '../../pages/DashboardPage';

test.describe('1 Authentication Suite', () => {
  let loginPage: LoginPage;
  let dashboardPage: DashboardPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    dashboardPage = new DashboardPage(page);
    await loginPage.navigate('/sign-in'); 
  });

  test.describe('Positive Scenarios', () => {
    test('TC_AUTH_001: Login using valid credentials', async ({ page }) => {
      await loginPage.login('fara7.saleem@gmail.com', 'Farah123test@');
      
      await expect(page).toHaveURL(/.*farahtesting/);
      await expect(dashboardPage.searchInput).toBeVisible();
    }); 
  });

  test.describe('Negative Scenarios', () => {
    test('TC_AUTH_004: Wrong password', async ({ page }) => {
      await loginPage.login('fara7.saleem@gmail.com', 'Admin');
      await expect(loginPage.errorMessage).toBeVisible();
    });

    test('TC_AUTH_005: Unregistered email redirects to sign-up code screen', async ({ page }) => {
      await loginPage.emailInput.fill('wrong@email.com');
      await loginPage.continueButton.click();
      
      await expect(page.locator('text=Create your Plane account')).toBeVisible();
      await expect(page.locator('input[placeholder="123456"]')).toBeVisible();
    });

    test('TC_AUTH_008: Both empty fields keep Continue button disabled', async ({ page }) => {
      await loginPage.emailInput.clear();
      
      await expect(loginPage.continueButton).toBeDisabled();
    });

    test('TC_AUTH_009: SQL Injection in email field', async ({ page }) => {
      await loginPage.emailInput.fill("' OR 1=1--");
      await expect(loginPage.continueButton).toBeDisabled();
    });

    test('TC_AUTH_0010: XSS script in email field', async ({ page }) => {
      await loginPage.emailInput.fill("<script>alert(1)</script>");
      await expect(loginPage.continueButton).toBeDisabled();
    });
  });

  test.describe('Edge Cases', () => {
    const edgeEmails = [
      'a'.repeat(250) + '@test.com', 
      'test@測試.com',                 
      ' test@email.com',                
      'test@email.com '                 
    ];

    for (const email of edgeEmails) {
      test(`Login handles edge case email: ${email}`, async ({ page }) => {
        await loginPage.emailInput.fill(email);
        await expect(loginPage.continueButton).toBeVisible();
      });
    }
  });
});