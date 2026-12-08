import { expect, test } from '@playwright/test';

test('@smoke 已配置的健康检查接口可访问', async ({ request }) => {
  const healthPath = process.env.TEST_HEALTH_PATH;

  test.skip(!healthPath, '未配置 TEST_HEALTH_PATH，跳过接口健康检查');

  const response = await request.get(healthPath!);

  expect(
    response.ok(),
    `健康检查失败：${response.status()} ${response.statusText()}`,
  ).toBeTruthy();
});
