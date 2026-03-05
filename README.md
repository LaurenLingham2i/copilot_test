# Simple Website with Cypress Tests

This is a simple website with automated tests using Cypress.

## Website

The website is a basic HTML page with a heading and a button that changes text when clicked.

## Running the Website

To serve the website locally:

```bash
npm run serve
```

The website will be available at http://localhost:3000

## Running Tests

To run the Cypress tests:

```bash
npm test
```

This runs the tests in headless mode.

## Files

- `index.html`: The main HTML page
- `script.js`: JavaScript for button interaction
- `cypress.config.js`: Cypress configuration
- `cypress/e2e/test.cy.js`: The test file