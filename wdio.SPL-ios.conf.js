export const config = {
  runner: "local",

  specs: ["./test/specs/SPL/*.js"],

  maxInstances: 1,

  capabilities: [
    {
      platformName: "iOS",
      "appium:platformVersion":
        process.env.BITRISE_IOS_PLATFORM_VERSION || "17.5",
      "appium:deviceName":
        process.env.BITRISE_IOS_DEVICE_NAME || "iPhone 15 Pro",
      "appium:automationName": "XCUITest",
      "appium:app": "./apps/SPL.app",
      "appium:noReset": false,
      "appium:fullReset": false,
      "appium:autoAcceptAlerts": true,
      "appium:useNewWDA": true,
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
          logLevel: "debug",
          logTimestamp: true,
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
