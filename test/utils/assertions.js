// utils/assertions.js
import { expect } from "@wdio/globals";

export default class Assertions {
  //you need to pass a text element!! android.widget.TextView
  static async expectText(element, expected, exact = true) {
    const text = await element.getText();
    exact ? expect(text).toBe(expected) : expect(text).toContain(expected);
  }

  //you need to pass a text element!! android.widget.TextView
  //use this function when you have text attribute in android and value attribute in ios
  static async extractText(element, expected, exact = true) {
    if (driver.isAndroid) {
      const text = await element.getText();
      exact ? expect(text).toBe(expected) : expect(text).toContain(expected);
    } else {
      const textValue = await element.getAttribute("value");
      exact
        ? expect(textValue).toBe(expected)
        : expect(textValue).toContain(expected);
    }
  }

  static async expectDisplayed(element, timeout = 5000) {
    await element.waitForDisplayed({ timeout });
    expect(await element.isDisplayed()).toBe(true);
  }

  static async expectNumberOfElements(
    elements,
    numberOfElements,
    timeout = 5000
  ) {
    await elements.waitForDisplayed({ timeout });
    expect(await elements.isDisplayed()).toBe(true);

    console.log(`Number of celements: ${elements.length}`);
    expect(elements.length).toBe(numberOfElements);
  }
}

//All the different states of elements in Appium

// Use isDisplayed() to determine if the element is visible on the screen:
// const element = await driver.$("~loginButton");
// const isDisplayed = await element.isDisplayed();
// console.log("Is Login Button Displayed:", isDisplayed);

// Use isEnabled() to verify if an element is interactable:
// const element = await driver.$("~submitButton");
// const isEnabled = await element.isEnabled();
// console.log("Is Submit Button Enabled:", isEnabled);

// Use isSelected() to determine if an element, like a checkbox or radio button, is selected:
// const element = await driver.$("~agreeTermsCheckbox");
// const isSelected = await element.isSelected();
// console.log("Is Checkbox Selected:", isSelected);

// Use isExisting() to check if the element exists in the DOM, even if it’s not visible:
// const element = await driver.$("~promoBanner");
// const exists = await element.isExisting();
// console.log("Does Promo Banner Exist:", exists);

// For input fields, use isFocused() to check if the element is currently active:
// const element = await driver.$("~usernameField");
// const isFocused = await element.isFocused();
// console.log("Is Username Field Focused:", isFocused);
