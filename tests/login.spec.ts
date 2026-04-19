import { test, expect } from '@playwright/test';    
import {  LoginsignupPage } from '../pages/login-signup.page';

test.describe('Login and Signup Tests', () => {
    let loginPage: LoginsignupPage;       
    test.beforeEach(async ({ page }) => {
        loginPage = new LoginsignupPage(page);
        await loginPage.goto(); 
    });
    test('user can login with valid credentials', async ({page}) => {
        await loginPage.login('johofig933@sixoplus.com', 'testtest123');
        // Add assertions for successful login
        await expect.soft(page).toHaveURL('/'); // Assuming successful login redirects to /dashboard
        await expect.soft(page.getByText('Logged in as john')).toBeVisible(); // Assuming a welcome message is shown after login
        
    });
    test('should display error message for invalid login', async () => {
        await loginPage.login('ahmed@test.com', 'wrongpassword');
        await expect(loginPage.loginErrorMessage).toBeVisible();
    }); 
});
