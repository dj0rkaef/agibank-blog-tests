import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

export class SearchResultsPage extends BasePage {
readonly articleItems: Locator;
readonly noResultsSection: Locator;
readonly pageHeading: Locator;

constructor(page: Page) {
  super(page);

  // Artigos retornados pela busca
  this.articleItems = page.locator([
    'article',
    '.post',
    '.type-post',
    '.search-result',
    '.hentry',
  ].join(', '));

  // Seção de "sem resultados"
  this.noResultsSection = page.locator([
    '.no-results',
    '.nothing-found',
    '.search-no-results',
    'section.no-results',
    '[class*="no-result"]',
  ].join(', '));

  this.pageHeading = page.locator('h1, .page-title, .archive-title').first();
}

async getResultsCount(): Promise<number> {
  return this.articleItems.count();
}

async hasResults(): Promise<boolean> {
  const count = await this.getResultsCount();
  return count > 0;
}

async hasNoResultsMessage(): Promise<boolean> {
  // Verifica tanto pelo elemento quanto pelo texto da página
  const elementVisible = await this.noResultsSection
    .isVisible()
    .catch(() => false);

  if (elementVisible) return true;

  const bodyText = (await this.page.locator('body').innerText()).toLowerCase();
  const noResultsKeywords = [
    'nenhum resultado',
    'nothing found',
    'no results',
    'não encontramos',
    'nada foi encontrado',
  ];

  return noResultsKeywords.some((keyword) => bodyText.includes(keyword));
}

/**
 * Verifica se a URL contém o parâmetro de busca esperado
 */
isOnSearchResultsPage(searchTerm?: string): boolean {
  const url = this.getCurrentUrl();
  const hasSearchParam = url.includes('?s=') || url.includes('&s=');
  if (!searchTerm) return hasSearchParam;

  const encodedTerm = encodeURIComponent(searchTerm).replace(/%20/g, '+');
  return url.includes(`s=${encodedTerm}`);
}

async getFirstResultTitle(): Promise<string> {
  const firstArticle = this.articleItems.first();
  const titleLocator = firstArticle.locator([
    'h2',
    'h3',
    '.entry-title',
    '.post-title',
    'a[rel="bookmark"]',
  ].join(', ')).first();

  return (await titleLocator.textContent())?.trim() ?? '';
}

async clickFirstResult(): Promise<void> {
  const firstLink = this.articleItems.first().locator('a').first();
  await firstLink.click();
  await this.page.waitForLoadState('domcontentloaded');
}
}