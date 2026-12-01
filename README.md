# Playwright Enterprise

### Advanced QA Automation & SDET Engineering Portfolio

![Version](https://img.shields.io/badge/version-5.0.0-blue)
![Playwright](https://img.shields.io/badge/Playwright-1.65.1-45ba4b)
![TypeScript](https://img.shields.io/badge/TypeScript-5.8-3178c6)
![Node.js](https://img.shields.io/badge/Node.js-24-339933)
![Docker](https://img.shields.io/badge/Docker-Configured-2496ED)
![Allure](https://img.shields.io/badge/Reporting-Allure-orange)
![License](https://img.shields.io/badge/License-MIT-blue)

[![Framework Quality](https://github.com/TihomirLazarevski/Playwright-Enterprise/actions/workflows/quality.yml/badge.svg)](https://github.com/TihomirLazarevski/Playwright-Enterprise/actions/workflows/quality.yml)
[![QA Verification](https://github.com/TihomirLazarevski/Playwright-Enterprise/actions/workflows/qa.yml/badge.svg)](https://github.com/TihomirLazarevski/Playwright-Enterprise/actions/workflows/qa.yml)
[![Docker Validation](https://github.com/TihomirLazarevski/Playwright-Enterprise/actions/workflows/docker.yml/badge.svg)](https://github.com/TihomirLazarevski/Playwright-Enterprise/actions/workflows/docker.yml)

## Overview

Playwright Enterprise is an independent engineering portfolio
demonstrating the design and implementation of a maintainable,
multi-layer test automation framework using Playwright and TypeScript.

The framework targets the public Toolshop practice application
and demonstrates practical QA automation, software engineering,
test architecture, quality gates and CI/CD concepts.

**Author:** Tihomir Lazarevski

## Engineering Highlights

| Capability             | Implementation                         |
| ---------------------- | -------------------------------------- |
| UI Automation          | Playwright and Page Object Model       |
| API Testing            | Typed API client and runtime contracts |
| Component Architecture | Reusable component objects             |
| Dependency Injection   | Custom Playwright fixtures             |
| Test Data              | Faker-based data factories             |
| Authentication         | Optional reusable storage state        |
| Environment Management | Centralized configuration              |
| Accessibility          | axe-core WCAG audits                   |
| Mobile Testing         | Responsive viewport validation         |
| Visual Regression      | Screenshot comparison                  |
| Network Mocking        | HTTP failure and recovery simulation   |
| Logging                | Structured JSON diagnostics            |
| Reporting              | HTML, JSON, JUnit and Allure           |
| Distributed Testing    | CI matrix and test sharding            |
| Containerization       | Docker and Docker Compose              |
| Code Quality           | ESLint, Prettier and TypeScript        |
| CI/CD                  | GitHub Actions                         |
| Dependency Management  | Dependabot and npm audit               |

## Framework Architecture

```mermaid
flowchart TD
    T[Test Suites] --> F[Custom Fixtures]
    F --> P[Page Objects]
    P --> C[Component Objects]
    P --> LOC[Centralized Locators]
    C --> LOC
    T --> LOC
    F --> L[Structured Logger]
    T --> A[API Client]
    A --> S[Runtime Schema Validation]
    T --> D[Test Data Factories]
    T --> M[Network Mocking]
    E[Environment Configuration] --> F
    E --> A
    E --> H[Authentication Setup]
    H --> SS[Reusable Storage State]
    T --> R[Reporting Layer]
    R --> HTML[HTML Report]
    R --> ALLURE[Allure Results]
    R --> JSON[JSON and JUnit]
    JSON --> Q[Quality Gate]
```

## Project Structure

```text
Playwright-Enterprise/
|-- .github/
|   |-- workflows/
|   |   |-- qa.yml
|   |   |-- quality.yml
|   |   |-- distributed.yml
|   |   |-- docker.yml
|   |-- dependabot.yml
|-- api/
|-- auth/
|-- components/
|-- config/
|-- docs/
|-- factories/
|-- fixtures/
|-- locators/
|-- pages/
|-- schemas/
|-- scripts/
|-- tests/
|-- utils/
|-- Dockerfile
|-- docker-compose.yml
|-- playwright.config.ts
|-- playwright.auth.config.ts
|-- eslint.config.mjs
|-- .prettierrc.json
|-- .env.example
|-- package.json
|-- tsconfig.json
|-- README.md
```

## Test Coverage

The default local configuration contains 78 Playwright test
definitions across multiple testing disciplines.

| Test Layer                 | Scenarios |
| -------------------------- | --------: |
| Functional UI              |        22 |
| End-to-End and Cross-Layer |         3 |
| Network Resilience         |         2 |
| Accessibility              |         3 |
| Mobile                     |         9 |
| API and Contract           |        32 |
| Visual Regression          |         2 |
| Framework Unit Tests       |         5 |
| **Total**                  |    **78** |

Seven additional Node.js unit tests validate the reporting utility.

Cross-browser execution can increase the total number of test
executions without duplicating test implementations.

## Technology Stack

- Playwright
- TypeScript
- Node.js
- Faker
- axe-core
- Allure
- ESLint
- Prettier
- Docker
- GitHub Actions
- Git

## Getting Started

### Prerequisites

- Node.js 24 recommended
- npm
- Google Chrome for local execution
- Java for optional Allure HTML generation
- Docker for optional container execution

### Installation

```bash
git clone https://github.com/TihomirLazarevski/Playwright-Enterprise.git
cd Playwright-Enterprise
npm ci
```

On Windows PowerShell, use npm.cmd or npx.cmd if required.

### Environment Configuration

Copy .env.example to .env and configure the target environment.

```env
TEST_ENV=demo
BASE_URL=https://practicesoftwaretesting.com
API_URL=https://api.practicesoftwaretesting.com
TEST_WORKERS=1
```

The default public demo configuration uses one worker.
Parallel execution is intended for controlled test environments.

## Available Commands

| Command                 | Description                  |
| ----------------------- | ---------------------------- |
| npm run quality         | Framework quality gate       |
| npm run typecheck       | TypeScript validation        |
| npm run lint            | Static code analysis         |
| npm run format          | Format source code           |
| npm run format:check    | Validate formatting          |
| npm run test:unit       | Framework unit tests         |
| npm run test:report     | Reporting utility tests      |
| npm run test:smoke      | Smoke testing                |
| npm run test:ui         | Functional UI tests          |
| npm run test:api        | API and contract tests       |
| npm run test:e2e        | End-to-end journeys          |
| npm run test:mock       | Network resilience           |
| npm run test:a11y       | Accessibility audits         |
| npm run test:functional | Functional regression        |
| npm run test:stability  | Repeated test execution      |
| npm run test:parallel   | Optional parallel execution  |
| npm run test:shard1     | First test shard             |
| npm run test:shard2     | Second test shard            |
| npm run visual:baseline | Generate candidate snapshots |
| npm run test:visual     | Visual comparison            |
| npm run report          | Open Playwright HTML report  |
| npm run summary         | Validate latest JSON results |
| npm run allure:generate | Generate Allure HTML report  |
| npm run allure:open     | Open Allure report           |
| npm run docker:build    | Build container image        |
| npm run docker:test     | Execute containerized tests  |
| npm run docker:quality  | Containerized quality gate   |

## Test Data Factory

Synthetic test data is generated through reusable factories.

```typescript
import { UserFactory } from './factories/user.factory';

const user = UserFactory.create({
  firstName: 'Test',
  country: 'Germany',
});

const dataset = UserFactory.createMany(10);
```

Factories support controlled overrides and unique synthetic
email addresses without requiring personal information.

## Network Resilience Testing

Network interception allows deterministic simulation of
HTTP 500 and HTTP 503 responses.

These scenarios validate application behavior and recovery
without modifying the target server.

## Authentication Strategy

An optional authentication configuration demonstrates reusable
Playwright storage state and dedicated authentication setup.

Credentials are provided through environment variables.
Authentication state is excluded from version control.

A dedicated test account, a verified success selector and
authenticated test scenarios are required before runtime use.

## CI/CD Architecture

```mermaid
flowchart TD
    G[GitHub Repository] --> Q[Framework Quality]
    G --> F[QA Verification]
    G --> D[Distributed Testing]
    G --> C[Docker Validation]
    Q --> U[Unit Tests and Static Analysis]
    U --> A[Allure Report]
    F --> B[Cross-Browser Regression]
    F --> W[Accessibility Audits]
    D --> S1[Shard 1]
    D --> S2[Shard 2]
    S1 --> M[Merged HTML Report]
    S2 --> M
    C --> I[Container Build]
    I --> V[Quality and Browser Smoke]
```

## Quality Gates

The framework quality pipeline validates:

- TypeScript compilation
- ESLint rules
- Prettier formatting
- Reporting utility unit tests
- Test data factory unit tests

Dependency auditing is performed separately.

## Reporting and Diagnostics

The framework supports:

- Playwright HTML reports
- Allure result collection
- JSON and JUnit output
- Failure screenshots
- Playwright traces
- Structured execution logs
- Browser diagnostic attachments
- Distributed blob report merging

Allure HTML generation requires Java.
Generated reports should be reviewed before public distribution.

## Validation Status

| Check                     | Status           |
| ------------------------- | ---------------- |
| TypeScript                | Locally passed   |
| ESLint                    | Locally passed   |
| Prettier                  | Locally passed   |
| Reporting utility tests   | 7/7 passed       |
| Factory unit tests        | 5/5 passed       |
| Browser smoke test        | Locally passed   |
| Structured logging        | Locally verified |
| Allure result collection  | Locally verified |
| Authentication runtime    | Pending          |
| Allure HTML generation    | Pending          |
| Distributed CI execution  | Pending          |
| Docker runtime            | Pending          |
| Approved visual baselines | Pending          |

The validation status describes observed checks during development.
It does not claim that all test scenarios passed in one execution.

## Documentation

- [Architecture](docs/architecture.md)
- [Test Strategy](docs/test-strategy.md)
- [Requirements Traceability](docs/traceability.md)
- [Known Issues](docs/KNOWN-ISSUES.md)
- [Release Checklist](docs/RELEASE-CHECKLIST.md)
- [Contributing](CONTRIBUTING.md)
- [Changelog](CHANGELOG.md)

## Scope and Limitations

This is an independent engineering portfolio, not a commercial
testing product or an official Toolshop project.

The public demo application may contain genuine defects and
changing test data. Accessibility failures are not suppressed.

Full checkout and payment validation, registration workflows,
authenticated business scenarios and approved visual baselines
are outside the currently validated scope.

Avoid load testing and intrusive testing against public systems.

## Author

**Tihomir Lazarevski**

QA Engineer | QA Automation | API Testing | Software Quality

GitHub: https://github.com/TihomirLazarevski

## License

MIT License. See [LICENSE](LICENSE) for details.
