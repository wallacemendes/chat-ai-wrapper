# ChatAiWrapper API

<p align="center">
<a href="[http://nestjs.com/](http://nestjs.com/)" target="blank"><img src="https://nestjs.com/img/logo-small.svg" width="200" alt="Nest Logo" /></a>
</p>

<p align="center">
<strong>Logo Concept: <code>{Ai}</code></strong> (The letters 'Ai' are enclosed within a speech bubble icon, which is then framed by curly braces)
</p>

## Description

The **ChatAiWrapper API** is a middleware service designed to standardize interaction with various web-based AI chat interfaces (such as OpenAI's ChatGPT, Google's Gemini, and Anthropic's Claude). Instead of relying on official, often costly, paid APIs, this project leverages the **Playwright** browser automation framework to programmatically interact with the free web versions of these services.

It exposes a single, unified RESTful API, allowing client applications to send prompts to a specified AI provider and receive its response, abstracting away the complexity of web scraping and browser automation.

## Core Problem Solved

This project provides a cost-free alternative for development, prototyping, and low-volume use cases by automating the web interfaces that are freely available. It solves two main problems:

1.  **Cost:** Eliminates the direct cost of using official AI APIs.
2.  **Standardization:** Provides a single, consistent API interface for multiple, disparate AI chat services.

## Technology Stack

  * **Backend Framework:**([https://nestjs.com/](https://nestjs.com/))
  * **Language:** TypeScript
  * **Browser Automation:** [Playwright](https://playwright.dev/)
  * **API:** REST

## Features

  * **Unified API:** A single set of endpoints to interact with multiple AI providers.
  * **Modular Architecture:** Each AI provider is a self-contained NestJS module, making it easy to extend and maintain.
  * **Persistent Sessions:** Manages authenticated sessions to interact with services that require a login.
  * **Scalable Design:** Utilizes a pool of managed browser instances to handle concurrent requests efficiently.
  * **Resilient Scraping:** Implements the Page Object Model (POM) to isolate UI selectors, making the system easier to update when target websites change. [4, 5, 6]

## Getting Started

### Prerequisites

  * Node.js (LTS version recommended)
  * npm or yarn

### Installation

1.  Clone the repository:

    ```bash
    git clone https://github.com/your-username/chataiwrapper-api.git
    cd chataiwrapper-api
    ```

2.  Install dependencies:

    ```bash
    npm install
    ```

3.  Install Playwright browsers:

    ```bash
    npx playwright install
    ```

4.  Set up environment variables by creating a `.env` file in the root directory. You can copy the `example.env` file if it exists.

### Running the Application

```bash
# Development mode with hot-reload
npm run start:dev
```

The application will be running on `http://localhost:3000`.

## Authentication Flow

This API **does not handle the login process directly**. Instead, it relies on a pre-authenticated session state that you generate manually on your local machine. This approach is more secure and bypasses the complexities of automated logins and Multi-Factor Authentication (MFA). 

### How to Generate a Session File

1.  **Run the Session Script:** A script will be provided in the `/scripts` directory (e.g., `save-session.js`). Run it for the desired provider:

    ```bash
    node scripts/save-chatgpt-session.js
    ```

2.  **Manual Login:** The script will open a browser window. In this window, manually log in to the target service (e.g., `chat.openai.com`). Complete all steps, including entering your password and any MFA codes.

3.  **Save the State:** After you have successfully logged in, return to your terminal and press `Enter`.

4.  **Get the Session File:** The script will save your browser's authentication state (cookies and local storage) into a JSON file (e.g., `chatgpt-session.json`). 

The content of this JSON file is what you will use to create a persistent session in the API.

## API Endpoints

All endpoints are prefixed with `/api/v1`.

### Session Management

#### `POST /sessions`

Creates a persistent session on the server from a `storageState` file.

**Request Body:**

```json
{
  "provider": "chat-gpt",
  "storageState": {
    "cookies": [
      /*... content from your session.json file... */
    ],
    "origins": [
      /*... content from your session.json file... */
    ]
  }
}
```

**Success Response (201 Created):**

```json
{
  "status": "success",
  "data": {
    "sessionId": "a1b2c3d4-e5f6-7890-1234-567890abcdef",
    "status": "created"
  }
}
```

#### `GET /sessions`

Lists all currently active sessions managed by the API.

**Success Response (200 OK):**

```json
{
  "status": "success",
  "data": {
    "sessions":
  }
}
```

#### `DELETE /sessions/:sessionId`

Deletes a stored session from the server.

**Success Response:** `204 No Content`

### Chat Interaction

#### `POST /chat`

Submits a prompt to the specified AI provider using an active session.

**Request Body:**

```json
{
  "provider": "chat-gpt",
  "prompt": "Explain the theory of relativity in simple terms.",
  "sessionId": "a1b2c3d4-e5f6-7890-1234-567890abcdef"
}
```

**Success Response (200 OK):**

```json
{
  "status": "success",
  "data": {
    "response": "The theory of relativity, developed by Albert Einstein, is based on two main ideas...",
    "sessionId": "a1b2c3d4-e5f6-7890-1234-567890abcdef",
    "metadata": {
      "provider": "chat-gpt",
      "timestamp": "2025-09-07T20:01:00.000Z"
    }
  }
}
```

## Architectural Overview

The application is built on a robust, layered architecture to ensure maintainability and separation of concerns.

**`Controller -> Service -> ScraperRepository -> PageObject`**

  * **Controller:** Handles incoming HTTP requests, validates data using DTOs, and calls the appropriate service.
  * **Service:** Contains the high-level business logic. It is completely unaware of Playwright and orchestrates the process by calling the repository.
  * **ScraperRepository:** This is where the Playwright automation logic lives. It uses Page Objects to perform a sequence of actions (e.g., fill input, click button, wait for response) and scrapes the result.
  * **PageObject (POM):** Each `PageObject` class represents a web page or component. It contains all the Playwright `Locators` (selectors) and primitive interaction methods. This pattern isolates the part of the code most likely to break from UI changes, making maintenance significantly easier.

## Stay in touch

  * Author -([https://your-website.com](https://your-website.com))
  * Project repository - [https://github.com/your-username/chataiwrapper-api](https://www.google.com/search?q=https://github.com/your-username/chataiwrapper-api)

## License

This project is(LICENSE).