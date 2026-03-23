# 🎭 Agibank Blog — Automação de Testes (Playwright + TypeScript)

Projeto de automação de testes E2E para a funcionalidade de *busca (lupa)* do
[Blog do Agi](https://blog.agibank.com.br), desenvolvido com *Playwright* e *TypeScript*,
seguindo o padrão *Page Object Model (POM)*.

---

## 📋 Cenários de Teste

### ✅ Cenário 1 — Busca com termo válido retorna resultados
*Justificativa:* Happy path — fluxo principal da funcionalidade de busca.

- Redireciona para URL com parâmetro ?s=<termo>
- Exibe ao menos um artigo nos resultados
- Os artigos possuem títulos não-vazios

### ✅ Cenário 2 — Busca com termo inválido exibe "sem resultados"
*Justificativa:* Edge case crítico — valida tratamento correto de estado vazio.

- Exibe mensagem de "nenhum resultado encontrado"
- Não exibe artigos
- Permanece na página de busca

### ➕ Cenários Complementares

| # | Cenário |
|---|---------|
| 3 | Ícone de lupa visível e campo de input acessível ao clicar |
| 4 | Clicar em resultado navega para a página do artigo |

---

## 🛠️ Tecnologias

| Ferramenta | Versão |
|---|---|
| [Playwright](https://playwright.dev/) | ^1.58.2 |
| TypeScript | ^5.3.3 |
| Node.js | >= 18 |

---

## ⚙️ Configuração e Execução

### Pré-requisitos

- Node.js >= 18 instalado ([download](https://nodejs.org/))
- Git instalado

### 1. Clone o repositório

bash
git clone https://github.com/dj0rkaef/agibank-blog-tests.git
cd agibank-blog-tests


### 2. Instale as dependências

bash
npm ci


### 3. Instale os browsers do Playwright

bash
# Todos os browsers
npx playwright install --with-deps

# Ou apenas um browser específico
npx playwright install --with-deps chromium


### 4. Execute os testes

bash
# Todos os testes (Chromium + Firefox + WebKit)
npm test

# Apenas Chromium
npm run test:chromium

# Apenas Firefox
npm run test:firefox

# Apenas WebKit (Safari)
npm run test:webkit

# Com interface visual (headed mode)
npm run test:headed

# Modo debug interativo
npm run test:debug


### 5. Visualize o relatório HTML

bash
npm run test:report


### Variável de Ambiente

bash
# Sobrescrever a URL base
BASE_URL=https://blog.agibank.com.br npm test


---

## 🏗️ Arquitetura do Projeto


agibank-blog-tests/
├── .github/
│   └── workflows/
│       └── playwright.yml      # Pipeline CI/CD (GitHub Actions)
├── fixtures/
│   └── searchData.ts           # Dados de teste centralizados
├── pages/                      # Page Object Model
│   ├── BasePage.ts             # Classe base com métodos comuns
│   ├── HomePage.ts             # Página inicial + busca
│   ├── SearchResultsPage.ts    # Página de resultados
│   └── ArticlePage.ts          # Página de artigo individual
├── tests/
│   └── search.spec.ts          # Especificações dos testes
├── playwright.config.ts        # Configuração do Playwright
├── package.json
├── tsconfig.json
└── README.md


### Padrões Utilizados

- *Page Object Model (POM):* Cada página possui sua própria classe com locators e métodos
- *Fixtures centralizadas:* Dados de teste em arquivo separado (fixtures/searchData.ts)
- *Seletores via Playwright Codegen:* Seletores capturados diretamente do browser para máxima precisão
- *Relatórios:* HTML + JUnit XML gerados automaticamente

---

## 🔄 Pipeline CI/CD

O projeto possui integração com *GitHub Actions*.  
A cada push/PR, os testes são executados em *Chromium, Firefox e WebKit* em paralelo.

Os relatórios HTML ficam disponíveis como *artefatos* por 30 dias após cada execução.

---

## 📊 Relatórios Gerados

| Arquivo | Descrição |
|---|---|
| playwright-report/index.html | Relatório visual com screenshots e traces |
| test-results/junit.xml | Relatório JUnit para integração com CI |