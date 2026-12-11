export default {
  testDir: "./tests",
  timeout: 20000,
  use: {
    browserName: "chromium",
    headless: true,
  },
  webServer: {
    command: "node server.mjs",
    port: 4173,
    reuseExistingServer: false,
  },
};
