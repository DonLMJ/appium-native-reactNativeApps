export const config = {
  runner: "local",

  specs: ["./test/specs/**/*.js"],

  maxInstances: 1,

  capabilities: [
    {
      platformName: "Android",
      "appium:deviceName": "emulator-5554",
      "appium:platformVersion": "16", // Or your emulator version
      "appium:automationName": "UiAutomator2",
      "appium:app":
        "/Users/donald.lamaj/workspace/appium-template/apps/thfcapp.apk",
      "appium:appWaitPackage": "com.pulselive.thfcApp",
      "appium:appWaitActivity": "com.pulselive.thfcApp.MainActivity",
      "appium:noReset": false,
      "appium:fullReset": true,
      "appium:autoAcceptAlerts": true,
      "appium:appWaitForLaunch": true,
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
