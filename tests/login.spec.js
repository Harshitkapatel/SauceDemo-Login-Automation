const { test, expect } = require('@playwright/test')
const loginPage = require('../pages/loginPage')

//Valid Test

test('valid login', async({page}) => {
    const login = new loginPage(page);

    await login.goto();
    await login.login('standard_user', 'secret_sauce')

    await expect(page).toHaveURL(/inventory/);
});


//Invalid Test

test('invalid login', async({page}) => {
    const login = new loginPage(page);

    await login.goto();
    await login.login('wronguser', 'wrongpass');

    await expect(page.locator('[data-test = "error"]')).toBeVisible()
});


//Invalid Test Without Username

test('Empty username', async({page}) => {
    const login = new loginPage(page);

    await login.goto();
    await login.login('','secret_sauce');

    await expect(page.locator('[data-test = "error"]')).toContainText('Username is required')
});


//Invalid Test Without Password

test('Empty password', async({page}) => {
    const login = new loginPage(page);

    await login.goto();
    await login.login('standard_user', '')

    await expect(page.locator('[data-test = "error"]')).toContainText('Password is required')
});