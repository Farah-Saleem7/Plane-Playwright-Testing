import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';
import { SearchPage } from '../../pages/SearchPage';

test.describe('Plane Global Search Component', () => {
  let loginPage: LoginPage;
  let searchPage: SearchPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    searchPage = new SearchPage(page);

    await loginPage.navigate('/sign-in');
    await loginPage.login('fara7.saleem@gmail.com', 'Farah123test@');
    await expect(page).toHaveURL(/.*farahtesting/);

    await page.goto('https://app.plane.so/farahtesting/');
    await expect(searchPage.searchInput).toBeVisible();
    await expect(searchPage.searchInput).toBeEnabled();
    await expect(searchPage.searchInput).toHaveAttribute('placeholder', 'Search');
  });

  test('TC_SEARCH_001: Open search modal and query project', async ({ page }) => {
    await searchPage.openSearchModal();
    await expect(searchPage.searchInput).toBeFocused();

    await searchPage.searchFor('Test Project');
    await expect(searchPage.searchInput).toHaveValue('Test Project');
  });

  test('TC_SEARCH_002: Close search modal using Escape key', async ({ page }) => {
    await searchPage.openSearchModal();
    await expect(searchPage.searchInput).toBeVisible();

    await page.keyboard.press('Escape');
    await expect(searchPage.noResultsMessage).toBeHidden();
  });

  test('TC_SEARCH_003: Search for non-existent item and verify empty state', async ({ page }) => {
    await searchPage.openSearchModal();
    await expect(searchPage.searchInput).toBeFocused();

    await searchPage.searchFor('pizzaaaaaa');
    await expect(searchPage.searchInput).toHaveValue('pizzaaaaaa');

    await expect(searchPage.noResultsMessage).toBeVisible();
    await expect(page.getByText('Remove the search criteria to see all results')).toBeVisible();

    await expect(searchPage.searchResults).toHaveCount(0);
  });
});