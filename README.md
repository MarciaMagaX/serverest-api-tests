# ServeRest API Tests

Projeto de automação de testes de API utilizando Cypress.

## Tecnologias

- Cypress
- JavaScript
- Faker
- GitHub

## Estrutura

```text
cypress/
├── e2e
├── support
├── fixtures
└── docs
```

## Automated Test Cases

### Users

- CT-USU-001 - Register user successfully
- CT-USU-003 - Prevent duplicate email registration

### Login

- CT-LOGIN-001 - Login successfully
- CT-LOGIN-002 - Reject invalid credentials

## Documentation

API analysis available in:

```text
docs/api-analysis
```

Test cases available in:

```text
docs/test-cases
```

## How to Run

Install dependencies:

```bash
npm install
```

Run Cypress:

```bash
npx cypress open
```

Run tests in headless mode:

```bash
npx cypress run
```