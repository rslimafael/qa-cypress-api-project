# qa-cypress-api-project

Projeto de testes de **API com Cypress** (cy.request), gerado pelo QA Portfolio Builder (Qazando).
Aplicação sob teste: [https://automationpratice.com.br](https://automationpratice.com.br)

## Tecnologias

- Cypress 13
- @faker-js/faker
- GitHub Actions (CI/CD)

## Instalação

```bash
npm install
```

## Executar os testes

```bash
npm test
```

## Estrutura

```text
cypress/e2e/       # suites de API (login, cadastro, requisições básicas)
cypress/support/   # comandos customizados (apiGet, apiPost, novoUsuario)
cypress/fixtures/  # massa de dados estática
```

## CI/CD

Workflow `.github/workflows/cypress-api.yml` executa a suíte a cada push e pull request.

_Nível do projeto: intermediate_
