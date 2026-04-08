import { test, expect } from '../src/fixtures/page-fixtures';
import { users } from '../src/data/users';

test.describe('Login Page', () => {
  test.beforeEach(async ({ loginPage }) => {
    await loginPage.goto();
  });

  test('should login successfully with valid credentials', async ({ loginPage, page }) => {
    await loginPage.login(users.standardUser.username, users.standardUser.password);
    await expect(page).toHaveURL(/inventory/);
  });

  test('should show error for locked out user', async ({ loginPage }) => {
    await loginPage.login(users.lockedOutUser.username, users.lockedOutUser.password);
    const error = await loginPage.getErrorMessage();
    expect(error).toContain('Sorry, this user has been locked out');
  });

  test('should show error for invalid username', async ({ loginPage }) => {
    await loginPage.login(users.invalidUser.username, users.invalidUser.password);
    const error = await loginPage.getErrorMessage();
    expect(error).toContain('Username and password do not match');
  });

  test('should show error for invalid password', async ({ loginPage }) => {
    await loginPage.login(users.invalidPassword.username, users.invalidPassword.password);
    const error = await loginPage.getErrorMessage();
    expect(error).toContain('Username and password do not match');
  });

  test('should show error for empty username', async ({ loginPage }) => {
    await loginPage.login('', users.standardUser.password);
    const error = await loginPage.getErrorMessage();
    expect(error).toContain('Username is required');
  });

  test('should show error for empty password', async ({ loginPage }) => {
    await loginPage.login(users.standardUser.username, '');
    const error = await loginPage.getErrorMessage();
    expect(error).toContain('Password is required');
  });

  test('should login with problem_user', async ({ loginPage, page }) => {
    await loginPage.login(users.problemUser.username, users.problemUser.password);
    await expect(page).toHaveURL(/inventory/);
  });

  test('should login with performance_glitch_user', async ({ loginPage, page }) => {
    await loginPage.login(users.performanceUser.username, users.performanceUser.password);
    await expect(page).toHaveURL(/inventory/);
  });
});
