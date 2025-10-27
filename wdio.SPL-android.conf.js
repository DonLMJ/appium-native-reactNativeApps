export const config = {
  runner: "local",

  specs: ["./test/specs/SPL/*.js"],

  maxInstances: 1,

  capabilities: [
    {
      platformName: "Android",
      "appium:deviceName": process.env.BITRISE_EMULATOR_NAME || "emulator-5554",
      "appium:automationName": "UiAutomator2",
      "appium:app": process.env.BITRISE_APK_PATH || "./apps/SPL.apk",
      "appium:noReset": false,
      "appium:fullReset": false,
      "appium:autoAcceptAlerts": true,
      "appium:appWaitForLaunch": false,
    },
  ],

  logLevel: "info",
  bail: 0,
  waitforTimeout: 10000,
  connectionRetryTimeout: 120000,
  connectionRetryCount: 3,

  hostname: "localhost",
  port: 4723,
  path: "/",

  services: [
    [
      "appium",
      {
        args: {
          port: 4723,
          basePath: "/",
        },
      },
    ],
  ],

  framework: "mocha",

  reporters: [
    "spec",
    [
      "allure",
      {
        outputDir: "allure-results",
        disableWebdriverStepsReporting: true,
        disableWebdriverScreenshotsReporting: false,
      },
    ],
  ],

  mochaOpts: {
    ui: "bdd",
    timeout: 60000,
  },

  afterTest: async function (test, context, { error }) {
    if (error) {
      await driver.takeScreenshot();
    }
  },
};
