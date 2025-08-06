
# Cypress UI Automation Framework

[![Watch Test Run Video](https://img.youtube.com/vi/VIDEO_ID/0.jpg)](https://github.com/VivithaRajkumar/cypress_ui_framework/blob/main/cypress/videos/uk-weather.feature.mp4)

This project is a modular and scalable UI automation testing framework built using Cypress. It is designed to streamline the testing of modern web applications with easy-to-maintain scripts, reusable components, and structured test data management. The goal is to support fast, reliable, and maintainable end-to-end testing for agile teams.

## Project Overview

The framework provides automated UI testing capabilities for web applications, with an emphasis on clean test structure, page object model usage, and configuration-driven test execution. It supports both local and CI-based executions, enabling teams to integrate quality checks as part of their continuous delivery pipelines.

## Technology Stack

- Cypress (JavaScript-based end-to-end testing framework)
- Node.js and npm
- Page Object Model for maintainable test code
- Fixtures for test data management
- Cypress Dashboard or CLI-based reporting support
- Optional: mochawesome or custom HTML reports

## Getting Started

### Prerequisites

Ensure the following are installed before you begin:

- Node.js (version 14 or higher recommended)
- npm (Node package manager)

### Installation

1. Clone the repository to your local machine:

    ```bash
    git clone https://github.com/VivithaRajkumar/cypress_ui_framework.git
    ```

2. Navigate to the project directory:

    ```bash
    cd cypress_ui_framework
    ```

3. Install the required dependencies:

    ```bash
    npm install
    ```

## Running the Tests

### Run tests in headless mode:

Report: (Run Starting)

  ┌────────────────────────────────────────────────────────────────────────────────────────────────┐
  │ Cypress:        13.17.0                                                                        │
  │ Browser:        Electron 118 (headless)                                                        │
  │ Node Version:   v20.11.1 (C:\nvm4w\nodejs\node.exe)                                            │
  │ Specs:          1 found (uk-weather.feature)                                                   │
  │ Searched:       cypress/e2e/**/*.feature                                                       │
  └────────────────────────────────────────────────────────────────────────────────────────────────┘


────────────────────────────────────────────────────────────────────────────────────────────────────

  Running:  uk-weather.feature                                                              (1 of 1)


  UK Weather-Based Activity Ranking
    √ User enters a valid UK city and views 7-day activity rankings (7060ms)


  1 passing (9s)


  (Results)

  ┌────────────────────────────────────────────────────────────────────────────────────────────────┐
  │ Tests:        1                                                                                │
  │ Passing:      1                                                                                │
  │ Failing:      0                                                                                │
  │ Pending:      0                                                                                │
  │ Skipped:      0                                                                                │
  │ Screenshots:  0                                                                                │
  │ Video:        true                                                                             │
  │ Duration:     9 seconds                                                                        │
  │ Spec Ran:     uk-weather.feature                                                               │
  └────────────────────────────────────────────────────────────────────────────────────────────────┘


  (Video)

  -  Video output: https://github.com/VivithaRajkumar/cypress_ui_framework/blob/main/cypress/videos/uk-weather.feature.mp4 


====================================================================================================

  (Run Finished)


       Spec                                              Tests  Passing  Failing  Pending  Skipped  
  ┌────────────────────────────────────────────────────────────────────────────────────────────────┐
  │ √  uk-weather.feature                       00:09        1        1        -        -        - │
  └────────────────────────────────────────────────────────────────────────────────────────────────┘
    √  All specs passed!                        00:09        1        1        -        -        -

```bash
npx cypress run
