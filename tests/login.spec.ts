import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/login.page.js'
import { users } from '../utils/users.js'

test.describe('Login', () => {
  let loginPage: LoginPage;

  test.beforeEach(async ({page}) => {
    loginPage = new LoginPage(page);
    await loginPage.goto();
  });

  test('valid user reaches inventory', async ({page}) => {
    await loginPage.login(users.standard.username, users.standard.password);
    //https://www.saucedemo.com/inventory.html
    await expect(page).toHaveURL(/inventory\.html/);
  });

  test('invalid user sees error', async ({page}) => {
    await loginPage.login(users.invalid.username, users.invalid.password);
    await expect(loginPage.error).toBeVisible();
    // ErrorMessage: Epic sadface: Username and password do not match any user in this service
    await expect(loginPage.error).toContainText('Username and password do not match');
  })

  test('locked out user sees error', async ({page}) => {
    await loginPage.login(users.lockedOut.username, users.lockedOut.password);
    await expect(loginPage.error).toContainText('locked out');
  })
})