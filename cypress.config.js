const { defineConfig } = require("cypress");

module.exports = defineConfig({
  requestTimeout: 4000,
  responseTimeout: 4000,
  pageLoadTimeout: 120000,
  retries: {
    runMode: 1,
    openMode: 0,
  },
  allowCypressEnv: false,
  video: true,
  projectId: "fzvhhx",

  e2e: {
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
