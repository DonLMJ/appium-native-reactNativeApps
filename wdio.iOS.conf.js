export const config = {
  runner: "local",

  specs: ["./test/specs/**/*.js"],

  maxInstances: 1,

  capabilities: [
    {
      platformName: "iOS",
      "appium:platformVersion": "18.3",
      "appium:deviceName": "iPhone 16 Pro",
      "appium:automationName": "XCUITest",
      "appium:app":
        "/Users/donald.lamaj/workspace/appium-template/apps/thfcapp.app", // ✅ Use the full path
      "appium:noReset": false,
      "appium:fullReset": true,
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

  //This tells WDIO to spawn npx appium, which will pick up your local node_modules/appium...the beta, exactly what you want.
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

  reporters: ["spec"],

  mochaOpts: {
    ui: "bdd",
    timeout: 60000,
  },
};
