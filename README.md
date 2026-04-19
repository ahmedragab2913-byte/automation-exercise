🚀 Playwright Automation ExerciseA professional test automation framework built with Playwright, utilizing the Page Object Model (POM) design pattern and Allure Reports for comprehensive test visualization.🛠 Tech StackLanguage: TypeScriptTest Runner: PlaywrightDesign Pattern: Page Object Model (POM)Reporting: Allure ReportCI/CD: GitHub Actions✨ FeaturesCross-browser testing: Configured for Chromium, Firefox, and WebKit.Page Object Model: Robust architecture for maintainable and reusable code.Allure Integration: Detailed HTML reports including execution steps and screenshots.CI/CD Ready: Automated test execution via GitHub Actions.UI Mode: Real-time test debugging and execution.📋 PrerequisitesBefore you begin, ensure you have the following installed:Node.js (v18 or higher)Java JRE (Required to generate Allure Reports)🚀 Getting StartedClone the repository:Bashgit clone https://github.com/ahmedragab2913-byte/automation-exercise.git
cd automation-exercise
Install dependencies:Bashnpm install
Install Playwright browsers:Bashnpx playwright install
🧪 Running TestsCommandDescriptionnpx playwright testRun all tests in headless modenpx playwright test --uiOpen Playwright UI Mode (Interactive)npx playwright test --project=chromiumRun tests only on Chromenpx playwright test tests/login.spec.tsRun a specific test file📊 Generating ReportsThis project uses Allure for advanced reporting. After running your tests, use these commands to view the results:Generate the report:Bashnpx allure generate allure-results --clean
Open the report in your browser:Bashnpx allure open allure-report
📁 Project StructurePlaintext├── .github/workflows   # GitHub Actions CI configuration
├── pages/              # Page Object classes (POM)
├── tests/              # Test specification files (.spec.ts)
├── allure-results/     # Raw data for Allure reports
├── playwright.config.ts # Framework configuration
└── package.json        # Project dependencies and scripts
Maintained by Ahmed Ragab
