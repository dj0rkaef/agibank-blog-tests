import { Page, Locator } from '@playwright/test';

export abstract class BasePage {
constructor(protected readonly page: Page) {}

async navigate(path = '/'): Promise<void> {
  await this.page.goto(path, { waitUntil: 'domcontentloaded' });
}

async getTitle(): Promise<string> {
  return this.page.title();
}

getCurrentUrl(): string {
  return this.page.url();
}

async waitForNavigation(): Promise<void> {
  await this.page.waitForLoadState('networkidle');
}

/**
 * Dismiss cookie consent banners if present
 */
async dismissCookieBannerIfPresent(): Promise<void> {
  const cookieSelectors = [
    'button:has-text("Aceitar")',
    'button:has-text("Aceitar todos")',
    'button:has-text("Accept")',
    '[id*="cookie"] button',
    '[class*="cookie"] button',
    '#onetrust-accept-btn-handler',
    '.lgpd-accept',
  ];

  for (const selector of cookieSelectors) {
    const button = this.page.locator(selector).first();
    const isVisible = await button.isVisible().catch(() => false);
    if (isVisible) {
      await button.click();
      await this.page.waitForTimeout(500);
      break;
    }
  }
}
}