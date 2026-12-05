import { test, expect } from '@playwright/test';
test("Play a tapped phrase and its aligned counterpart", async ({ page }) => {
  await page.goto('/');
  await expect(
    page.getByRole('heading', { name: 'Tape Measure Orchestra', exact: true }),
  ).toBeVisible();
  for (let i = 0; i < 4; i++) {
    await page.keyboard.press('Space');
    await expect(page.getByText(i + 1 + ' / 12 taps')).toBeVisible();
  }
  await page.getByText('Hear original').click();
  await page.getByText('Hear aligned').click();
  await expect(page.getByText(/Typical beat:/)).toBeVisible();
  if (process.env.CAPTURE_PREVIEW && test.info().project.name === 'desktop')
    await page.screenshot({ path: 'docs/preview.png', fullPage: true });
  const width = page.viewportSize()!.width;
  await expect
    .poll(() => page.evaluate(() => document.documentElement.scrollWidth))
    .toBeLessThanOrEqual(width);
  await page.goto('/');
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
  await page.keyboard.press('Tab');
  await expect(page.locator(':focus')).toHaveCount(1);
});
