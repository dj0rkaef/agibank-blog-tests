import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { SearchResultsPage } from '../pages/SearchResultsPage';
import { ArticlePage } from '../pages/ArticlePage';
import { SearchTerms } from '../fixtures/searchData';

test.describe('Blog do Agi — Funcionalidade de Busca (Lupa)', () => {

test.beforeEach(async ({ page }) => {
  const home = new HomePage(page);
  await home.navigate('/');
  await home.dismissCookieBannerIfPresent();
});

// ─────────────────────────────────────────────
// CENÁRIO 1 — BUSCA COM TERMO VÁLIDO
// ─────────────────────────────────────────────
test.describe('Cenário 1: Busca com termo válido retorna resultados', () => {

  test('deve redirecionar para a página de resultados com o parâmetro correto na URL', async ({ page }) => {
    const home = new HomePage(page);
    const results = new SearchResultsPage(page);

    // Act
    await home.searchFor(SearchTerms.valid.financial);

    // Assert
    expect(results.isOnSearchResultsPage(SearchTerms.valid.financial)).toBeTruthy();
  });

  test('deve exibir ao menos um artigo quando o termo de busca é válido', async ({ page }) => {
    const home = new HomePage(page);
    const results = new SearchResultsPage(page);

    // Act
    await home.searchFor(SearchTerms.valid.financial);

    // Assert
    const count = await results.getResultsCount();
    expect(count).toBeGreaterThan(0);
  });

  test('deve exibir artigos com título não-vazio nos resultados', async ({ page }) => {
    const home = new HomePage(page);
    const results = new SearchResultsPage(page);

    // Act
    await home.searchFor(SearchTerms.valid.openFinance);

    // Assert
    const hasResults = await results.hasResults();
    if (hasResults) {
      const firstTitle = await results.getFirstResultTitle();
      expect(firstTitle.length).toBeGreaterThan(0);
    }
  });

});

// ─────────────────────────────────────────────
// CENÁRIO 2 — BUSCA SEM RESULTADOS
// ─────────────────────────────────────────────
test.describe('Cenário 2: Busca com termo inválido exibe mensagem de "sem resultados"', () => {

  test('deve exibir mensagem de "nenhum resultado encontrado" para termo inexistente', async ({ page }) => {
    const home = new HomePage(page);
    const results = new SearchResultsPage(page);

    // Act
    await home.searchFor(SearchTerms.invalid.nonsense);

    // Assert
    const noResultsDisplayed = await results.hasNoResultsMessage();
    expect(noResultsDisplayed).toBeTruthy();
  });

  test('não deve exibir artigos para um termo completamente inválido', async ({ page }) => {
    const home = new HomePage(page);
    const results = new SearchResultsPage(page);

    // Act
    await home.searchFor(SearchTerms.invalid.gibberish);

    // Assert
    const hasResults = await results.hasResults();
    expect(hasResults).toBeFalsy();
  });

  test('deve permanecer na página de busca mesmo sem resultados', async ({ page }) => {
    const home = new HomePage(page);
    const results = new SearchResultsPage(page);

    // Act
    await home.searchFor(SearchTerms.invalid.nonsense);

    // Assert
    expect(results.isOnSearchResultsPage()).toBeTruthy();
  });

});

// ─────────────────────────────────────────────
// CENÁRIO 3 — ACESSIBILIDADE DO CAMPO DE BUSCA
// ─────────────────────────────────────────────
test.describe('Cenário 3: Visibilidade e acessibilidade do ícone de busca', () => {

  test('o ícone de lupa deve estar visível no header da página', async ({ page }) => {
    const home = new HomePage(page);

    await page.waitForLoadState('domcontentloaded')

    // Assert
    const isVisible = await home.isSearchIconVisible();
    expect(isVisible).toBeTruthy();
  });

  test('ao clicar no ícone de lupa, o campo de input deve se tornar visível', async ({ page }) => {
    const home = new HomePage(page);

    // Act
    await home.openSearchField();

    // Assert
    const inputVisible = await home.isSearchInputVisible();
    expect(inputVisible).toBeTruthy();
  });

});

// ─────────────────────────────────────────────
// CENÁRIO 4 — NAVEGAÇÃO A PARTIR DOS RESULTADOS
// ─────────────────────────────────────────────
test.describe('Cenário 4: Clicar em resultado navega para o artigo correto', () => {

  test('deve navegar para uma página de artigo ao clicar no primeiro resultado', async ({ page }) => {
    const home = new HomePage(page);
    const results = new SearchResultsPage(page);
    const article = new ArticlePage(page);

    // Act
    await home.searchFor(SearchTerms.valid.card);

    const hasResults = await results.hasResults();

    // Pula o teste se não houver resultados (problema no ambiente/dado)
    test.skip(!hasResults, 'Sem resultados para navegar');

    await results.clickFirstResult();

    // Assert
    expect(article.isOnArticlePage()).toBeTruthy();

    const title = await article.getArticleTitle();
    expect(title.length).toBeGreaterThan(0);
  });

});

});