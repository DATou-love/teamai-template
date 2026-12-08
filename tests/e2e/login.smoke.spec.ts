import { expect, test } from '@playwright/test';

test.describe('登录页冒烟测试', () => {
  test('@smoke 未登录用户可以打开登录页', async ({ page }) => {
    await page.goto('/#/user/login', { waitUntil: 'domcontentloaded' });

    await expect(page).toHaveURL(/#\/user\/login/);
    await expect(page.getByPlaceholder('账户名')).toBeVisible();
    await expect(page.getByPlaceholder('密码')).toBeVisible();
    await expect(page.getByRole('button', { name: '登录' })).toBeVisible();
  });
});
