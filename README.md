# Plane Playwright Testing

End-to-end test automation project for the **Plane project management platform**, built to validate critical user workflows and application behavior through browser-based testing.

The project focuses on creating reliable, maintainable automated tests using Playwright and TypeScript.

## Overview

This project covers automated testing of key Plane application workflows, with an emphasis on:

* User authentication
* Navigation and application workflows
* Project and workspace functionality
* Form interactions
* UI validation
* End-to-end user scenarios
* Assertions and test validation

The tests are designed to simulate real user interactions and help identify regressions across the application.

## Tech Stack

* **Playwright**
* **TypeScript**
* **Node.js**
* **Playwright Test**
* **Git & GitHub**

## Project Structure

```text
Plane-Playwright-Testing/
│
├── tests/
│   ├── ...
│
├── playwright.config.ts
├── package.json
├── tsconfig.json
├── README.md
└── .gitignore
```

> The exact test organization may evolve as the automation suite grows.

## Getting Started

### Prerequisites

Make sure the following are installed:

* Node.js
* npm
* Git

Check your versions:

```bash
node --version
npm --version
```

### Installation

Clone the repository:

```bash
git clone https://github.com/Farah-Saleem7/Plane-Playwright-Testing.git
```

Navigate to the project:

```bash
cd Plane-Playwright-Testing
```

Install dependencies:

```bash
npm install
```

Install Playwright browsers:

```bash
npx playwright install
```

## Running Tests

Run the complete test suite:

```bash
npx playwright test
```

Run tests with the browser visible:

```bash
npx playwright test --headed
```

Run a specific test file:

```bash
npx playwright test tests/example.spec.ts
```

## Test Reports

After execution, Playwright generates a test report that can be opened with:

```bash
npx playwright show-report
```

The report provides information about:

* Passed tests
* Failed tests
* Test duration
* Execution details
* Screenshots and traces when configured

## Testing Approach

The automation suite follows common QA automation practices:

1. Define the expected user workflow.
2. Navigate through the application as a real user would.
3. Interact with UI elements.
4. Validate expected results using assertions.
5. Capture useful execution information when a test fails.
6. Keep tests organized and maintainable.

## Configuration

Playwright configuration is managed through:

```text
playwright.config.ts
```

This file controls settings such as:

* Browser configuration
* Test directory
* Base URL
* Timeouts
* Retries
* Reporting
* Parallel execution

## Best Practices

The project aims to maintain:

* Clear and independent test cases
* Meaningful test names
* Stable element locators
* Reusable test logic
* Reliable assertions
* Maintainable test structure
* Clean separation between test logic and configuration

## Author

**Farah Saleem**

Quality Assurance | Manual Testing | Test Automation

* GitHub: https://github.com/Farah-Saleem7
* LinkedIn: https://www.linkedin.com/in/farah-a-saleem
* Email: [fara7.saleem@gmail.com](mailto:fara7.saleem@gmail.com)

---

This project is part of a practical QA automation portfolio focused on web application testing with Playwright and TypeScript.
