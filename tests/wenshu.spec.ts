import { test, expect } from '@playwright/test';

test('wenshu search and screenshot', async ({ page }) => {
  await page.goto('https://wenshu.court.gov.cn', { waitUntil: 'domcontentloaded' });

  // 尝试定位首页搜索框并输入关键词
  const query = '非法吸收公众存款 近亲属 扣除';
  const searchInput = page.locator('input[type="text"]').first();
  await expect(searchInput).toBeVisible({ timeout: 30_000 });
  await searchInput.fill(query);
  await searchInput.press('Enter');

  // 等待页面加载完成
  await page.waitForLoadState('networkidle');

  // 截图保存
  await page.screenshot({ path: 'test-results/wenshu-search.png', fullPage: true });

  // 输出页面标题
  const title = await page.title();
  console.log(`页面标题: ${title}`);
});
