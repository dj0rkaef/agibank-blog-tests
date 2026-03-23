import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

export class HomePage extends BasePage {
readonly header: Locator;
readonly searchToggleButton: Locator;
readonly searchInput: Locator;

constructor(page: Page) {
  super(page);
  this.header = page.locator('header').first();

  this.searchToggleButton = page.getByRole('button', { name: 'Search button' });

  this.searchInput = page.locator('#search-field');
}

async openSearchField(): Promise<void> {
  await this.searchToggleButton.click();

  await this.page.waitForTimeout(1_500);
}

async isSearchIconVisible(): Promise<boolean> {
  return this.searchToggleButton.isVisible();
}

/**
 * Verifica visibilidade do input via bounding rect (necessário para
 * temas que usam CSS transform/animation como o Astra)
 */
async isSearchInputVisible(): Promise<boolean> {
  return this.page.evaluate(() => {
    const el = document.querySelector('#search-field') as HTMLElement | null;
    if (!el) return false;
    const rect = el.getBoundingClientRect();
    return (
      rect.width > 0 &&
      rect.height > 0 &&
      rect.top < window.innerHeight &&
      rect.left < window.innerWidth
    );
  });
}

async searchFor(term: string): Promise<void> {
await this.page.goto(`/?s=${encodeURIComponent(term)}`, {
  waitUntil: 'load',
  timeout: 30_000,
});
}
}