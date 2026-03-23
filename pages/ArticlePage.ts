import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

export class ArticlePage extends BasePage {
readonly articleTitle: Locator;
readonly articleContent: Locator;

constructor(page: Page) {
  super(page);

  this.articleTitle = page
    .locator([
      'h1.entry-title',
      'h1.post-title',
      'article h1',
      '.single-post-title',
      'h1',
    ].join(', '))
    .first();

  this.articleContent = page
    .locator([
      '.entry-content',
      '.post-content',
      'article .content',
      '.single-content',
    ].join(', '))
    .first();
}

async getArticleTitle(): Promise<string> {
  return (await this.articleTitle.textContent())?.trim() ?? '';
}

/**
 * Uma página de artigo não deve ter o parâmetro ?s= na URL
 */
isOnArticlePage(): boolean {
  const url = this.getCurrentUrl();
  return !url.includes('?s=') && !url.includes('/search/');
}

async isContentVisible(): Promise<boolean> {
  return this.articleContent.isVisible().catch(() => false);
}
}