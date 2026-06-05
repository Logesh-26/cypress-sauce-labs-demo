const { defineConfig } = require("cypress");

module.exports = defineConfig({
  chromeWebSecurity: false,
  watchForFileChanges: false,
  requestTimeout: 4000,
  responseTimeout: 4000,
  pageLoadTimeout: 120000,
  viewportWidth: 1440,
  viewportHeight: 900,
  retries: {
    runMode: 1,
    openMode: 0,
  },
  numTestsKeptInMemory: 10,
  allowCypressEnv: false,
  video: true,
  projectId: "fzvhhx",

  e2e: {
    baseUrl: "https://www.saucedemo.com",
    setupNodeEvents(on, config) {
      // implement node event listeners here
      on("task", {
        log(message) {
          console.log(message);
          return null;
        }
      })
    },
  },
});
