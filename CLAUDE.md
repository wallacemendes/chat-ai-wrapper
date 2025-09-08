# CLAUDE.md

This file provides guidance to Claude when working with code in this repository. It outlines the project's purpose, architecture, and key technical patterns.

## Project Overview

This is a NestJS TypeScript application that acts as a RESTful API wrapper for various web-based AI chat services (like ChatGPT, Gemini, Claude, etc.). The core purpose is to enable interaction with these services through a single, standardized API without using their official, paid SDKs.

The system achieves this by using the **Playwright** framework to automate browser interactions in a headless environment, effectively simulating a human user to send prompts and scrape the generated responses. All interactions require a pre-authenticated session.

## Key Commands

### Development
- `npm run start:dev` - Start development server with hot reload
- `npm run start:debug` - Start with debugging enabled
- `npm run start` - Start production server
- `npm run build` - Build the application

### Code Quality
- `npm run lint` - Run ESLint with auto-fix
- `npm run format` - Format code with Prettier

### Testing
- `npm run test` - Run unit tests
- `npm run test:watch` - Run tests in watch mode
- `npm run test:cov` - Run tests with coverage
- `npm run test:e2e` - Run end-to-end tests
- `npm run test:debug` - Run tests in debug mode

## Architecture

The application follows the standard NestJS modular architecture to ensure a clear separation of concerns. [1, 2] It is built with a "plugin" approach, where each supported AI provider is encapsulated within its own dedicated NestJS module (e.g., `GptModule`, `GeminiModule`).

### The Automation Abstraction Layer

A key architectural pattern is the strict separation of business logic from the web scraping implementation. The data flow for an automation task follows this three-tiered pattern: **`Service -> ScraperRepository -> PageObject`**.

*   **Service (`*.service.ts`):** Contains high-level business logic (e.g., `getGptResponse(prompt, sessionId)`). It is completely unaware of Playwright or the details of browser automation. It calls the repository to get a result.
*   **ScraperRepository (`*.repository.ts`):** This is the data access layer where the "data source" is a live web page. It orchestrates the multi-step Playwright interactions (e.g., navigating, typing, clicking, waiting for a response, and scraping the resulting text). It uses one or more PageObjects to perform these actions.
*   **PageObject (`*.page.ts`):** Follows the Page Object Model (POM) pattern. [3, 4] Each class represents a specific web page or a reusable UI component. It contains Playwright `Locators` for UI elements and primitive methods to interact with them (e.g., `fillPromptInput(text)`). This layer isolates volatile UI selectors, making the application much easier to maintain when target websites change their layout.

### Session Management

The application requires users to be authenticated with the target AI services. **There is no automated login flow within the API itself.** The process is as follows:

1.  A user runs a local, standalone script to manually log in to a service (e.g., ChatGPT) in a browser window.
2.  After a successful login, the script exports the browser's authentication state (`storageState`) to a JSON file. [4, 5]
3.  The user then sends the content of this `storageState` JSON file to the `POST /api/v1/sessions` endpoint.
4.  The API saves this state and returns a unique `sessionId`.
5.  All subsequent requests to the main `POST /api/v1/chat` endpoint **must** include this `sessionId` to perform actions within that authenticated context.

### Concurrency & Performance

To handle concurrent requests efficiently without the high overhead of starting a new browser for every API call, a singleton `BrowserManagerService` is used. This service manages a pool of pre-launched, persistent Playwright browser instances and leases them out to handle incoming requests.

### API Endpoints

*   `POST /api/v1/sessions`: Creates a persistent session from a `storageState` file and returns a `sessionId`.
*   `GET /api/v1/sessions`: Lists all currently active sessions.
*   `POST /api/v1/chat`: The primary endpoint to send a prompt to a provider. Requires a valid `sessionId`.
*   `DELETE /api/v1/sessions/:sessionId`: Deletes a stored session.

### Testing Setup
- Unit tests: `*.spec.ts` files alongside source code. Focus on testing services and controllers with mocked repositories.
- E2E tests: `test/` directory with separate Jest configuration. These tests will interact with the live API endpoints.
- Coverage reports generated in `coverage/` directory.


### Rules

 - When importing any 'playwright' resource, use 'playwright-extra' instead.