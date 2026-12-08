// Screenshots land in test-results/<test-name>/, the same layout Atlas uses
// for proof artifacts. Playwright clears test-results/ at the start of each run.
const { defineConfig } = require('@playwright/test');

module.exports = defineConfig({
  testDir: 'tests',
  outputDir: 'test-results',
  use: { screenshot: 'on', viewport: { width: 800, height: 600 } },
  reporter: [['list']],
});
