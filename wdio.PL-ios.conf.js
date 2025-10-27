export const config = {
  runner: "local",

  specs: ["./test/specs/PL/*.js"],

  maxInstances: 1,

  capabilities: [
    {
      platformName: "iOS",
      "appium:platformVersion":
        process.env.BITRISE_IOS_PLATFORM_VERSION || "18.3",
      "appium:deviceName": process.env.BITRISE_IOS_DEVICE_NAME || "iPhone 16",
      "appium:automationName": "XCUITest",
      "appium:app": "./apps/PL.app",
      "appium:noReset": true,
      "appium:fullReset": false,
      "appium:bundleId":
        process.env.BITRISE_IOS_BUNDLE_ID || "com.pulselive.debug.pl25",
      "appium:usePrebuiltWDA": false,
      //"appium:useNewWDA": true,
      "appium:wdaStartupRetries": 8,
      "appium:wdaStartupRetryInterval": 20000,
      "appium:autoAcceptAlerts": true,
    },
  ],

  logLevel: "info",

  bail: 0,

  waitforTimeout: 10000,

  connectionRetryTimeout: 180000, // 3 minutes
  connectionRetryCount: 3,

  hostname: "localhost",
  port: 4723,
  path: "/",

  services: [], // no built-in Appium service

  // services: [
  //   [
  //     "appium",
  //     {
  //       args: {
  //         port: 4723,
  //         relaxedSecurity: true,
  //         basePath: "/",
  //       },
  //     },
  //   ],
  // ],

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
    timeout: 500000,
  },
  // afterTest: async function (
  //   test,
  //   context,
  //   { error, result, duration, passed }
  // ) {
  //   if (!passed) {
  //     const timestamp = new Date().toISOString().replace(/[:.]/g, "-");
  //     const filepath = `./allure-results/${test.title.replace(/\s+/g, "_")}_${timestamp}.png`;
  //     await browser.saveScreenshot(filepath);
  //     console.log(`📸 Screenshot captured for failed test: ${filepath}`);
  //   }
  // },
  onComplete: async function (exitCode, config, capabilities, results) {
    console.log("🏁 All specs completed — uninstalling app...");

    try {
      // Ensure driver session is still accessible
      const wdio = await import("webdriverio");
      const client = await wdio.remote({
        hostname: "localhost",
        port: 4723,
        path: "/",
        capabilities: capabilities[0], // assuming single capability
      });

      await client.removeApp("com.pulselive.debug.pl25");
      console.log("✅ App successfully uninstalled after full run.");

      await client.deleteSession();
    } catch (err) {
      console.warn("⚠️ Could not uninstall app after full run:", err.message);
    }
  },
};
