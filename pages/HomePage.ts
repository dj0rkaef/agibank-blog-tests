import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

export class HomePage extends BasePage {
readonly header: Locator;
readonly searchToggleButton: Locator;
readonly searchInput: Locator;

constructor(page: Page) {
  super(page);
  this.header = page.locator('header').first();

  // Seletor encontrado via Playwright Codegen
  this.searchToggleButton = page.getByRole('button', { name: 'Search button' });

  // Input do campo de busca (Astra theme)
  this.searchInput = page.locator('#search-field');
}

/**
 * Clica no ícone de lupa e aguarda a animação do Astra theme
 */
async openSearchField(): Promise<void> {
  await this.searchToggleButton.click();
  // Aguarda a animação CSS do Astra theme completar
  await this.page.waitForTimeout(1_500);
}

/**
 * Verifica se o ícone de busca está visível no header
 */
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

/**
 * Navega diretamente para a URL de busca
 * Ex: /?s=empréstimo
 */
async searchFor(term: string): Promise<void> {
await this.page.goto(`/?s=${encodeURIComponent(term)}`, {
  waitUntil: 'load',
  timeout: 30_000,
});
}
}