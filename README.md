# Appium + WDIO Automation Template

This project can be used to write automations for native ios, android apps and react native apps as well. Yaml files of the pipelines demonstrate how run in the pipeline for the different platoform is device and os version agnostic, from the pipelune env var we can decide the device and the version of the operating system.

---

## Prerequisites

- Node.js (at least v20.19.0 recommended)
- npm
- Java JDK 11+
- Xcode and Xcode Command Line Tools (for iOS simulator support)
- Adroid studio
- Appium CLI (installed locally via npm)
- An iOS `.ipa` file for real device or `.app` bundle for simulator which you can simply drag and drop in /apps
- Appium Inspector for debugging at https://github.com/appium/appium-inspector/releases

---

## Installation

1. Clone this repository

2. Install all dependencies:

```bash
npm install
```

---

## WDIO Configuration

The WDIO config files (`wdio.android.conf.js`,`wdio.iOS.conf.js`) are set up to run tests locally for the different platforms with:

- One instance
- Real device or simulator
- XCUITest and UiAutomator2
- WDIO Mocha framework type of assertions

---

## Running Tests

Run your WDIO tests using:

```bash
npm run PL-android

npm run PL-ios

```

This will produce the allure report and automatically open it in chrome.

## Debugging

Open Appium inspector and use these capabilities to conneect to your simulator, change device and os accordingly:

iOS

```bash
{
  "platformName": "Android",
  "appium:deviceName": "Android Emulator",
  "appium:platformVersion": "16.0",
  "appium:automationName": "UiAutomator2"
}

```

Android

```bash
{
  "platformName": "iOS",
  "appium:deviceName": "iPhone 16 Pro",
  "appium:platformVersion": "18.3",
  "appium:automationName": "XCUITest",
  "appium:noReset": true,
}

```

Then you will be able to inspect your apps installed in the simulator

## References

- [Appium Documentation](https://appium.io/docs/en/about-appium/intro/)
- [WebdriverIO Appium Service](https://webdriver.io/docs/appiumservice)
- [Apple Developer Documentation](https://developer.apple.com/documentation)
