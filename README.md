# Clue Playwright Demo
# Patrick Ivan


This project contains Playwright tests (TypeScript) for Clue interview assessment


### Prerequisites
Ensure a relatively new version of Node.js (and Npm) are installed on your system https://nodejs.org/en/download/current


### Setup
In a command line window (CMD/Bash/Powershell) navigate to the root of the project folder (same level with the package.json file ) and run the following commands:
```
npm install
npm run install-playwright
```

### Running tests (from command line)

run all tests
```
npm run test
```

Run the UI tests but with headed browser
```
npm run test:headed
```

### Results

test results will appear in a html file (can be viewed in any browser) generated inside this folder: playwright-report


### Project Structure

- **components/** → Reusable UI elements (menus, loaders)
- **data/** → Test data location
- **fixtures/** → Setup/Teardown + Dependency injection
- **pages/** → Page Object Models (UI abstraction layer)
- **tests/** → Playwright test specs
- **utils/** → Reusable helper methods
- **playwright-report** → test execution resuls
- **package.json** → contains all teh dependencies and available scripts in this project
- **playwright.config.ts** → contains all the playwright test configuration

### Thought process

I used the Page-Object Model design approach to segregate out and encapsulate all logic related to website pages into their own files then can then be referenced into the test files.

I created a class for the Login page and initially i was using it in my test directly, but then i thought any future tests would need to duplicate the login steps and so i decided to move it into a fixture and do the log in steps as part of test setup (before each).

I notice that the side menu was always on screen and I moved it into its own class under /components so that it can be instantiated and used in any other class as needed

The Leave class contains all the logic i used to test the page. All locators are at the top of the page. I chose to wait for specific network responses in order to asses when the page has loaded and later on, when the search for leave entries has completed

My test is is easy top read because I encapsulated all the logic and assertions in inside the POM class. If follows a test driven approach setup, where the same test will be ran multiple times against all the scenarios stores in the appropriate test data file form /data folder. I only did one scenario for this exercise but the test can easily be expanded with multiple scenarios and better expected results. In this case because i was getting random results  and because I can't control the system under test I opted to only assert that the search is being executed with the input parameters and that the results table displays, regardless of how many results appear.

It was unclear from the requirements if the test results were expected to be included in the repo so I opted to commit in the last test execution even though normally that file would be gitignored

Other things that I would do to expand the usability of this project: 
- create a global setup file and store the login state so that we only test the log in functionality once and then any subsequent test execution skips login steps
- add some screenshot/tracing capabilities in case of failure
- implement environment configuration support (dev, staging, prod)
- enable test parallelization and multi-user log in pool
- add BDD layer with cucumber library