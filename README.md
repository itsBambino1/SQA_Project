# OrangeHRM Website Testing Using Playwright

## 1. Project Overview

This project focuses on the Software Quality Assurance (SQA) testing of the OrangeHRM demo website. It includes manual and automated functional testing to verify different website features and identify potential issues.
A total of 25 test cases have been automated using Playwright with JavaScript.

**Website Under Test:** https://opensource-demo.orangehrmlive.com

## 2. Tools and Technologies

The following tools and technologies were used:

- **Playwright:** Browser automation and functional testing.
- **JavaScript:** Programming language for automated test scripts.
- **Node.js:** Runtime environment for executing JavaScript.
- **Visual Studio Code:** Code editor.
- **Git and GitHub:** Version control and project hosting.
- **HTML Reporter:** Test execution reports.

## 3. Prerequisites

Before running the project, install:

1. Node.js
2. Visual Studio Code
3. Git

## 4. Installation and Setup

Follow these steps to set up the project.

### Step 1: Clone the Repository

```bash
git clone https://github.com/itsBambino1/SQA_Project
```

### Step 2: Navigate to the Project Folder

```bash
cd SQA_Project-1>
```

### Step 3: Install Dependencies

```bash
npm install
```

### Step 4: Install Playwright Chromium Browser

```bash
npx playwright install chromium
```

## 5. How to Run Tests

To execute all 25 automated test cases:

```bash
npx playwright test
```

To run a specific test file:

```bash
npx playwright test tests/login.spec.js
```

To view all detected test cases without executing them:

```bash
npx playwright test --list
```

## 6. Viewing the HTML Report

After test execution, open the HTML report using:

```bash
npx playwright show-report reports/html-report
```

The report displays test execution results, including passed and failed test cases.

## 7. Project Folder Structure

```text
SQA_Project/
│
├── config/
│   └── environment.js
│
├── fixtures/
│   └── testFixtures.js
│
├── pages/
│   ├── AdminPage.js
│   ├── DashboardPage.js
│   ├── LeavePage.js
│   ├── LoginPage.js
│   ├── PIMPage.js
│   └── RecruitmentPage.js
│
├── reports/
│   ├── html-report/
│   └── test-results/
│
├── test-data/
│   ├── employees.json
│   ├── searchData.json
│   └── users.json
│
├── tests/
│   ├── admin.spec.js
│   ├── dashboard.spec.js
│   ├── leave.spec.js
│   ├── login.spec.js
│   ├── pim.spec.js
│   └── recruitment.spec.js
│
├── utils/
│   └── helpers.js
│
├── .gitignore
├── package.json
├── package-lock.json
├── playwright.config.js
└── README.md
```

### Purpose of Main Folders

| Folder/File | Purpose |
|---|---|
| `config/` | Stores environment configuration. |
| `fixtures/` | Contains reusable Playwright fixtures and page object initialization. |
| `pages/` | Contains page classes, locators, and methods following the Page Object Model (POM). |
| `reports/` | Stores HTML execution reports and test results. |
| `test-data/` | Stores test data in JSON files. |
| `tests/` | Contains automated test scripts for different OrangeHRM modules. |
| `utils/` | Contains reusable helper functions for login and module navigation. |
| `playwright.config.js` | Defines Playwright test configuration and execution settings. |
| `package.json` | Contains project dependencies and scripts. |
| `.gitignore` | Specifies files and folders excluded from Git tracking. |

## 8. Test Execution Summary

The latest complete test execution produced the following results:

| Metric | Result |
|---|---:|
| Total Test Cases | 25 |
| Passed | 25 |
| Failed | 0 |

**Overall Status: All 25 automated test cases passed successfully.**

## 9. GitHub Repository

The complete project source code is available at:

https://github.com/itsBambino1/SQA_Project
