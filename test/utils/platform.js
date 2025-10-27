export default class Platform {
  /**
   * Returns the correct selector for the current platform.
   * @param {{android: string, ios: string}} selector
   * @returns {string}
   */
  static platformSelector(selector) {
    return driver.isAndroid ? selector.android : selector.ios;
  }

  /**
   * Returns the platform name.
   * @returns {string}
   */

  static getName() {
    return driver.isAndroid ? "Android" : "iOS";
  }

  /**
   * Returns the device and os names.
   * @returns {string}
   */

  static getDetails() {
    const caps = driver.capabilities || {};
    const platformVersion =
      caps["appium:platformVersion"] ||
      caps.platformVersion ||
      "unknownVersion";
    const deviceName =
      caps["appium:deviceName"] || caps.deviceName || "unknownDevice";
    const platformName =
      caps.platformName || (driver.isAndroid ? "Android" : "iOS");

    return `${platformName} ${platformVersion} - ${deviceName}`;
  }

  /**
   * Returns the selector string for the current platform.
   * @param {string} androidSel
   * @param {string} iosSel
   * @returns {string}
   */
  static getSelector(androidSel, iosSel) {
    return driver.isAndroid ? androidSel : iosSel;
  }

  //This ensures you never return a “stale” or undefined element
  /**
   * Returns a single element for the current platform.
   * @param {string} androidSel
   * @param {string} iosSel
   * @returns {Promise<WebdriverIO.Element>}
   */
  static async getElement(androidSel, iosSel, timeout = 10000) {
    const sel = this.getSelector(androidSel, iosSel);
    const el = await $(sel);

    const exists = await el.waitForExist({ timeout });
    if (!exists) {
      throw new Error(`Element not found with selector: ${sel}`);
    }
    return el;
  }

  static async getElements(androidSel, iosSel, timeout = 10000) {
    const sel = this.getSelector(androidSel, iosSel);

    // $$ always returns an array, even if empty
    const elements = await $$(sel);

    if (!Array.isArray(elements) || elements.length === 0) {
      throw new Error(`No elements found with selector: ${sel}`);
    }

    // Optionally, wait for the first element to exist
    await elements[0].waitForExist({ timeout });

    return elements;
  }

  /**
   * Returns multiple elements from list for the current platform.
   * @param {string} androidSel
   * @param {string} iosSel
   * @param {number} androidIndex Index of the list to pick on Android
   * @param {number} iosIndex Index of the list to pick on iOS
   * @returns {Promise<WebdriverIO.ElementArray>}
   */
  static async getScrollable(
    androidSel,
    iosSel,
    androidIndex = 0,
    iosIndex = 0
  ) {
    const sel = this.getSelector(androidSel, iosSel);
    // wait for at least the first element to exist
    const firstElement = await $(sel);
    await firstElement.waitForExist({ timeout: 10000 });

    const elements = await $$(sel);

    if (elements.length === 0) {
      throw new Error(
        `No elements found for selector on ${driver.isAndroid ? "Android" : "iOS"}: ${sel}`
      );
    }

    return driver.isAndroid ? elements[androidIndex] : elements[iosIndex];
  }

  /**
   * Get nested element from element and return the element.
   * @param {string} androidSel
   * @param {string} iosSel
   * @param {WebdriverIO.Element} list The list element
   * @param {number} index Index of the card to pick (default 0)
   * @param {number} minCount Minimum number of cards expected (default 1)
   * @returns {Promise<WebdriverIO.Element>}
   */
  static async getElementFromElement(androidSel, iosSel, parentElement) {
    const sel = this.getSelector(androidSel, iosSel);
    return await parentElement.$(sel); // search inside the parent element
  }

  /**
   * Get elements from a list and return the element at a specific index.
   * @param {string} androidSel
   * @param {string} iosSel
   * @param {WebdriverIO.Element} list The list element
   * @param {number} index Index of the card to pick (default 0)
   * @param {number} minCount Minimum number of cards expected (default 1)
   * @returns {Promise<WebdriverIO.Element>}
   */
  static async getElementFromList(
    androidSel,
    iosSel,
    list,
    index = 0,
    minCount = 1
  ) {
    const sel = this.getSelector(androidSel, iosSel);
    const elements = await list.$$(sel); // search inside the list

    if (elements.length < minCount) {
      throw new Error(
        `Expected at least ${minCount} elements, found ${elements.length}`
      );
    }

    return elements[index];
  }

  /**
   * Scrolls/swipes through a list/container until a specific text is found.
   * @param {string} targetText The text to search for
   * @param {WebdriverIO.Element} container Optional parent container (list). If omitted, searches globally.
   * @param {number} maxScrolls Maximum scrolls/swipes before giving up (default 10)
   * @param {string} androidSelector Optional Android selector for elements (default: TextView with targetText)
   * @param {string} iosSelector Optional iOS selector for elements (default: StaticText with targetText)
   * @returns {Promise<WebdriverIO.Element>} Returns the first element that matches targetText
   */
}
