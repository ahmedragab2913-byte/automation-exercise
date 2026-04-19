# 🚀 Playwright Automation Exercise

A professional test automation framework built with **Playwright**, using **TypeScript**, implementing the **Page Object Model (POM)** design pattern and **Allure Reports** for detailed test reporting.

---

## 🛠 Tech Stack
- **Language:** TypeScript  
- **Test Runner:** Playwright  
- **Design Pattern:** Page Object Model (POM)  
- **Reporting:** Allure Reports  
- **CI/CD:** GitHub Actions  

---

## ✨ Features
- 🌐 Cross-browser testing (Chromium, Firefox, WebKit)  
- 🧱 Scalable architecture using Page Object Model  
- 📊 Rich HTML reports with Allure (steps, logs, screenshots)  
- ⚙️ CI/CD integration via GitHub Actions  
- 🧪 Playwright UI Mode for interactive debugging  

---

## 📋 Prerequisites
Make sure you have installed:
- Node.js (v18 or higher)  
- Java JRE (required for Allure reports)  

---

## 🚀 Getting Started

 1. Clone the repository
```bash
git clone https://github.com/ahmedragab2913-byte/automation-exercise.git
cd automation-exercise
2. Install dependencies
npm install
3. Install Playwright browsers
npx playwright install



🧪 Running Tests
Command	Description
npx playwright test	Run all tests in headless mode
npx playwright test --ui	Open Playwright UI mode
npx playwright test --project=chromium	Run tests on Chromium only
npx playwright test tests/login.spec.ts	Run a specific test file


📊 Allure Reports
Generate report:
npx allure generate allure-results --clean
Open report:
npx allure open allure-report


📁 Project Structure

.github/workflows → CI/CD (GitHub Actions)
pages/ → Page Object Models
tests/ → Test cases (.spec.ts)
allure-results/ → Raw Allure data
playwright.config.ts→ Playwright configuration

👨‍💻 Maintainer

Ahmed Ragab