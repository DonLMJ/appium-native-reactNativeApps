export const config = {
  runner: "local",

  specs: ["./test/specs/PL/*.js"],

  maxInstances: 1,

  capabilities: [
    {
      platformName: "Android",
      "appium:deviceName": "emulator-5554",
      "appium:platformVersion":
        process.env.BITRISE_ANDROID_PLATFORM_VERSION || "16",
      "appium:automationName": "UiAutomator2",
      "appium:app": "./apps/PL.apk",
      "appium:appWaitPackage":
        process.env.BITRISE_ANDROID_BUNDLE_ID ||
        "com.pulselive.test.premierleague.dev",
      "appium:appWaitActivity":
        "com.pulselive.premierleague25.main.MainActivity",
      "appium:fullReset": false,
      "appium:noReset": true,
      "appium:autoAcceptAlerts": true,
      "appium:appWaitForLaunch": true,
      "appium:newCommandTimeout": 300,
      "appium:adbExecTimeout": 200000,
      "appium:uiautomator2ServerLaunchTimeout": 90000,
      "appium:uiautomator2ServerInstallTimeout": 90000,
      "appium:appWaitDuration": 60000,
      "appium:autoGrantPermissions": true,
      //"appium:disableWindowAnimation": true,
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

  services: [], // no built-in Appium service

  //This tells WDIO to spawn npx appium, which will pick up your local node_modules/appium...the beta, exactly what you want.
  // services: [
  //   [
  //     "appium",
  //     {
  //       args: {
  //         port: 4723,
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
        disableWebdriverStepsReporting: false,
        disableWebdriverScreenshotsReporting: false,
      },
    ],
  ],

  mochaOpts: {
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

      await client.removeApp("com.pulselive.test.premierleague.dev");
      console.log("✅ App successfully uninstalled after full run.");

      await client.deleteSession();
    } catch (err) {
      console.warn("⚠️ Could not uninstall app after full run:", err.message);
    }
  },
};
