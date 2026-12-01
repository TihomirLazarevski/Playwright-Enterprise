# Framework Architecture

## Design Objectives

The framework prioritizes maintainability, test isolation,
reusability, deterministic assertions and reproducible evidence.

## Architectural Layers

| Layer      | Responsibility                                |
| ---------- | --------------------------------------------- |
| Tests      | Business scenarios and observable outcomes    |
| Fixtures   | Dependency injection and lifecycle management |
| Pages      | Navigation, selectors and page interactions   |
| Components | Reusable interface elements                   |
| API        | HTTP communication and typed responses        |
| Schemas    | Runtime contract validation                   |
| Factories  | Synthetic test data generation                |
| Config     | Centralized environment settings              |
| Auth       | Optional authentication lifecycle             |
| Utils      | Shared engineering utilities                  |
| Scripts    | Reporting and quality gates                   |

## Design Patterns

### Page Object Model

Encapsulates page-specific interactions and reduces selector
duplication across test scenarios.

### Component Object Model

Models reusable UI components independently of individual pages.

### Dependency Injection

Custom Playwright fixtures provide reusable dependencies
and manage their lifecycle.

### Factory Pattern

Test data factories generate synthetic datasets with controlled
overrides, reducing hardcoded data.

### API Client Abstraction

API communication is separated from business assertions.
Runtime schema validation detects malformed responses.

## Execution Lifecycle

```mermaid
sequenceDiagram
    participant Runner
    participant Fixture
    participant Test
    participant Application
    participant Reporter
    Runner->>Fixture: Initialize dependencies
    Fixture->>Test: Provide page and utilities
    Test->>Application: Execute scenario
    Application-->>Test: Observable response
    Test->>Test: Validate assertions
    Fixture->>Reporter: Attach diagnostics
    Reporter-->>Runner: Publish execution results
```

## Isolation Strategy

Each browser test receives an isolated browser context.
Tests should not depend on execution order.

Public demo execution remains serial by default.
Parallel workers and distributed execution are configurable
for suitable controlled environments.

## Authentication

Authentication is separated from the default regression suite.
Dedicated test credentials are supplied through environment variables.

Stored browser sessions must never be committed or published.

The authentication module requires runtime verification before use.

## Failure Diagnostics

Failure evidence can include:

- Structured JSON logs
- Browser diagnostics
- Screenshots
- Playwright traces
- JSON execution results
- JUnit reports
- Allure results

Sensitive credentials and session state must not be included
in public reports.

## Accessibility

Automated axe-core checks identify machine-detectable
accessibility violations.

Passing automated checks does not establish full WCAG compliance.

## Visual Testing

Visual baselines must be reviewed before approval.
Browser and operating system differences must be considered.

Never update snapshots simply to hide a regression.

## CI/CD Strategy

Independent workflows separate framework quality, application
verification, distributed execution and container validation.

This allows framework defects to be distinguished from
application failures and infrastructure problems.

## Engineering Trade-offs

- Serial execution is the default for the public demo.
- Retries are disabled to expose unstable behavior.
- Authentication is optional to avoid shared-account dependencies.
- Visual tests require approved environment-specific baselines.
- Docker configuration requires successful runtime validation.
- Automated accessibility coverage complements manual evaluation.

## Centralized Locator Management

The framework maintains a dedicated locator repository organized
by application domain.

- CatalogLocators
- LoginLocators
- HeaderLocators
- ProductLocators
- CartLocators

Locator definitions use TypeScript const assertions and barrel
exports to provide reusable, typed selector constants.

Page objects, component objects and data-driven tests consume
these definitions while preserving Playwright native locator APIs.

Stable test IDs are preferred over brittle CSS and XPath selectors.
CSS selectors are used where necessary.

Environment-specific authentication selectors remain configurable.

This approach reduces duplication and simplifies maintenance
when application selectors change.
