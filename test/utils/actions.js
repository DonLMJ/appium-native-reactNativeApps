import Platform from "./platform";

export default class Actions {
  //PL functions

  /**
   * Click an element by platform-specific selector, waiting until it's displayed.
   * @param {string} androidSel
   * @param {string} iosSel
   * @param {number} timeout Maximum wait time in ms (default 5000)
   */
  static async clickByLocator(androidSel, iosSel, timeout = 5000) {
    const element = await Platform.getElement(androidSel, iosSel);

    await element.waitForDisplayed({ timeout });
    const enabled = await element.isEnabled();
    if (!enabled) {
      throw new Error(
        `Element found but not enabled: ${androidSel} / ${iosSel}`
      );
    }

    await element.click();
  }

  static async closePLIntroPages() {
    await driver.pause(2000);
    if (driver.isIOS) {
      // Close the app
      await driver.terminateApp("com.pulselive.debug.pl25");

      // Wait a bit (optional)
      await driver.pause(2000);

      // Reopen the app
      await driver.activateApp("com.pulselive.debug.pl25");
    } else {
      // Close the app
      await driver.terminateApp("com.pulselive.test.premierleague.dev");

      // Wait a bit (optional)
      await driver.pause(5000);

      // Reopen the app
      await driver.activateApp("com.pulselive.test.premierleague.dev");
      await driver.pause(5000);
    }

    // --- Click cookies (optional) ---
    try {
      if (driver.isAndroid) {
        const cookiesSheet = await $(
          'android=new UiSelector().resourceId("com.pulselive.test.premierleague.dev:id/btn_accept_cookies")'
        );
        await cookiesSheet.waitForDisplayed({ timeout: 200000 }); //timeout exaggerated for pipeline
        await cookiesSheet.waitForEnabled({ timeout: 200000 });

        const comeBackLaterSelector =
          'android=new UiSelector().text("Come back later")';

        // Try click up to 5 times or until cookiesSheet disappears / next button appears
        for (let i = 0; i < 5; i++) {
          await driver.execute("mobile: clickGesture", {
            elementId: cookiesSheet.elementId,
          });

          // Pause a bit for animation / screen change
          await driver.pause(1000);

          const isCookiesVisible = await cookiesSheet
            .isDisplayed()
            .catch(() => false);
          const isNextVisible = await $(comeBackLaterSelector)
            .isDisplayed()
            .catch(() => false);

          if (!isCookiesVisible || isNextVisible) {
            console.log(
              `Click successful or next screen appeared on attempt ${i + 1}`
            );
            break;
          } else {
            console.log(`Attempt ${i + 1} didn’t work, retrying...`);
          }
        }
      } else {
        const cookiesButton = await $("~Accept All Cookies");
        await cookiesButton.waitForDisplayed({ timeout: 10000 });

        const rect = await driver.getElementRect(cookiesButton.elementId);
        await driver.execute("mobile: tap", {
          x: rect.x + rect.width / 2,
          y: rect.y + rect.height / 2,
        });
      }
    } catch (err) {
      // Cookie button didn’t appear — just skip
      console.log("Cookies button not found, skipping...");
    }

    // click Come back later
    const comeBackLaterSelector = driver.isAndroid
      ? 'android=new UiSelector().text("Come back later")'
      : "~Come back later"; // iOS predicate string is more reliable in this animation
    const comeBackLater = await $(comeBackLaterSelector);
    await comeBackLater.waitForDisplayed({ timeout: 200000 }); //exagerating with wait for sim in pipeline
    await comeBackLater.waitForEnabled({ timeout: 200000 });
    if (driver.isAndroid) {
      await driver.execute("mobile: clickGesture", {
        elementId: comeBackLater.elementId,
      });
    } else {
      await comeBackLater.click();
    }

    // click Skip for now
    const skipNowSelector = driver.isAndroid
      ? 'android=new UiSelector().text("Skip for now")'
      : "~Skip for now"; // iOS accessibility id
    const skipNow = await $(skipNowSelector);
    await skipNow.waitForDisplayed({ timeout: 5000 });
    await skipNow.waitForEnabled({ timeout: 5000 });
    if (driver.isAndroid) {
      await driver.execute("mobile: clickGesture", {
        elementId: skipNow.elementId,
      });
    } else {
      await skipNow.click();
    }
  }

  static async closeTHFCIntroPages() {
    // Wait a bit (optional)
    await driver.pause(10000);

    driver.getPageSource();

    // click skip sso
    const skipSSOSelector = "~Skip";
    const skipSSO = await $(skipSSOSelector);
    await skipSSO.waitForDisplayed({ timeout: 20000 });
    await skipSSO.waitForEnabled({ timeout: 20000 });
    await skipSSO.click();

    // click skip sso
    const skipFullSelector = "~LABEL.SSO.SKIPFULL";
    const skipFull = await $(skipFullSelector);
    await skipFull.waitForDisplayed({ timeout: 20000 });
    await skipFull.waitForEnabled({ timeout: 20000 });
    await skipFull.click();

    // click Skip for now
    const skipNotificationsSelector = "~label.button.skip";
    const skipNotifications = await $(skipNotificationsSelector);
    await skipNotifications.waitForDisplayed({ timeout: 20000 });
    await skipNotifications.waitForEnabled({ timeout: 20000 });
    await skipNotifications.click();
  }

  static async closeSPLIntroPages() {
    if (driver.isAndroid) {
      const continueBtn = await $(
        'android=new UiSelector().resourceId("TXT_Skip_OnboardingWelcome")'
      );
      await continueBtn.waitForDisplayed({ timeout: 20000 });
      await continueBtn.waitForEnabled({ timeout: 20000 });
      await driver.execute("mobile: clickGesture", {
        elementId: continueBtn.elementId,
      });
    } else {
      const continueBtn = await $("~Continue to the app");
      await continueBtn.waitForDisplayed({ timeout: 10000 });

      // Get the rect using driver
      const rect = await driver.getElementRect(continueBtn.elementId);

      // Tap in the center of the element
      await driver.execute("mobile: tap", {
        x: rect.x + rect.width / 2,
        y: rect.y + rect.height / 2,
      });
    }
  }

  ///

  static async selectTabByAccessibilityId(tabName) {
    const tab = await $(`~${tabName}`);
    await tab.click();
  }

  static async scrollHorizonallyUntilText(
    targetText,
    container = null,
    maxScrolls = 10,
    androidSelector = null,
    iosSelector = null
  ) {
    let found = false;
    let element;

    while (!found && maxScrolls > 0) {
      // Find elements
      const elements = driver.isAndroid
        ? await (container
            ? container.$$(
                androidSelector ||
                  `//android.widget.TextView[@text="${targetText}"]`
              )
            : $$(`//android.widget.TextView[@text="${targetText}"]`))
        : await (container
            ? container.$$(
                iosSelector ||
                  `//XCUIElementTypeStaticText[@name="${targetText}"]`
              )
            : $$(`//XCUIElementTypeStaticText[@name="${targetText}"]`));

      if (elements.length > 0) {
        element = elements[0];
        console.log("Found:", await element.getText());
        found = true;
        break;
      }

      // Scroll/swipe
      if (driver.isAndroid) {
        if (!container) {
          throw new Error("Android scroll requires a container element");
        }

        await driver.execute("mobile: scrollGesture", {
          elementId: container.elementId, // scroll inside RecyclerView
          direction: "right",
          percent: 0.8,
        });
      } else {
        if (!container)
          throw new Error("iOS swipe requires a container element");

        await driver.execute("mobile: swipe", {
          elementId: container.elementId,
          direction: "left",
        });
      }

      maxScrolls--;
    }

    if (!found) {
      throw new Error(
        `Target text "${targetText}" not found after scrolling/swiping`
      );
    }

    return element;
  }

  static async scrollVerticallyUntilVisible(
    androidContainerLocator,
    androidTargetLocator,
    iosContainerLocator,
    iosTargetLocator,
    maxScrolls = 20,
    align = "top" // "top" | "center"
  ) {
    let found = false;
    //loop keeps scrolling unntil found is true or maxScroll is over
    while (!found && maxScrolls > 0) {
      let element;
      let container;

      // Find the element
      if (driver.isAndroid) {
        // const container = androidContainerLocator
        //   ? await $(androidContainerLocator)
        //   : null;
        // element = container
        //   ? await container.$(androidTargetLocator)
        //   : await $(androidTargetLocator);
        element = await $(androidTargetLocator);
        container = await $(androidContainerLocator);
      } else {
        if (!iosContainerLocator)
          throw new Error("iOS scroll requires a scrollable container");
        const container = await $(iosContainerLocator);
        element = container
          ? await container.$(iosTargetLocator)
          : await $(iosTargetLocator);
      }

      // Check if element is visible
      if (await element.isDisplayed()) {
        console.log("✅ Element is visible on screen");
        found = true; // returns true and gets out of loop, stop scrolling and move to fine alignment!

        // === iOS fine alignment ===
        if (driver.isIOS) {
          const windowRect = await driver.getWindowRect();
          const topNavHeight = 120; // notch + header
          const topSafeY = topNavHeight + 20; // a bit below notch
          const desiredTopMargin = topSafeY + 40; // ~220 px from top

          // Try up to 3 incremental adjustments
          for (let i = 0; i < 3; i++) {
            const elemRect = await driver.getElementRect(element.elementId);
            const offset = elemRect.y - desiredTopMargin;

            // ✅ If close enough, stop
            if (Math.abs(offset) < 150) {
              console.log(`👌 Element aligned near top after ${i} drags`);
              break;
            }

            console.log(
              `🧭 [iOS fine alignment] Iteration ${i + 1}: offset=${offset.toFixed(1)}px`
            );

            // Compute a gentle partial correction (40% of the offset)
            const correction = offset * 0.4;

            const startY = windowRect.height / 2;
            const endY = startY - correction;

            await driver.execute("mobile: dragFromToForDuration", {
              duration: 0.5,
              fromX: windowRect.width / 2,
              fromY: startY,
              toX: windowRect.width / 2,
              toY: endY,
            });

            await driver.pause(300); // wait for UI to settle
          }
        }

        // === Android fine alignment ===
        if (driver.isAndroid) {
          const elemRect = await driver.getElementRect(element.elementId);
          const windowRect = await driver.getWindowRect();
          const topNavHeight = 120; // reduce slightly if header is small
          const bottomNavHeight = 130;
          const usableHeight =
            windowRect.height - (topNavHeight + bottomNavHeight);

          let targetY;
          if (align === "center") {
            targetY = topNavHeight + usableHeight / 2;
          } else if (align === "top") {
            targetY = topNavHeight + 120; // higher up (closer to top of screen)
          }

          const elementCenterY = (elemRect.y + elemRect.height / 2) * 0.9;
          const offset = elementCenterY - targetY; // full offset, not divided by 2, const offset = (elementCenterY - targetY) / 2

          if (Math.abs(offset) > 10) {
            const startX = elemRect.x + elemRect.width / 2;
            const startY = elementCenterY;
            const endY = elementCenterY - offset;

            await driver.execute("mobile: dragGesture", {
              elementId: container.elementId,
              startX,
              startY,
              endX: startX,
              endY,
              speed: 600,
            });

            console.log(`🟢 Android element fine-aligned by ${offset}px`);
          }
        }

        break;
      }

      // 🔄 Scroll if element is not visible
      if (driver.isAndroid) {
        await driver.execute("mobile: scrollGesture", {
          left: 50,
          top: 200,
          width: 500,
          height: 800,
          direction: "down",
          percent: 0.6, // longer scroll
        });
        await driver.pause(500); // give time for elements to appear
      } else {
        const container = await $(iosContainerLocator);
        await driver.execute("mobile: scroll", {
          element: container.elementId,
          direction: "down",
          toVisible: true,
        });
      }

      maxScrolls--;
    }

    if (!found) {
      throw new Error("❌ Target element not visible after max scrolls");
    }
  }

  static async scrollVerticallyToTop(
    androidContainerLocator,
    androidTargetLocator,
    iosContainerLocator,
    iosTargetLocator,
    maxScrolls = 20
  ) {
    console.log("⤴️ Scrolling vertically to top...");

    for (let i = 0; i < maxScrolls; i++) {
      if (driver.isAndroid) {
        try {
          // Check if top element is visible
          const topElement = await $(androidTargetLocator);
          if (await topElement.isDisplayed()) {
            console.log("🏁 Top of list reached — target element is visible.");
            break;
          }
        } catch (err) {
          // Ignore if not yet visible
        }

        // Perform upward scroll gesture
        const container = androidContainerLocator
          ? await $(androidContainerLocator)
          : null;

        await driver.execute("mobile: scrollGesture", {
          left: 50,
          top: 200,
          width: 500,
          height: 800,
          direction: "up",
          percent: 0.8,
          ...(container ? { elementId: container.elementId } : {}),
        });

        console.log(`🔼 Android scroll-up attempt ${i + 1}/${maxScrolls}`);
        await driver.pause(700);
      } else {
        // iOS
        if (!iosContainerLocator || !iosTargetLocator) {
          throw new Error(
            "iOS scroll to top requires both container and target locators"
          );
        }

        const container = await $(iosContainerLocator);
        const topElement = await $(iosTargetLocator);

        // Check if the target element (e.g. top cell) is visible
        if (await topElement.isDisplayed()) {
          console.log(
            "🏁 Top of iOS list reached — target element is visible."
          );
          break;
        }

        await driver.execute("mobile: scroll", {
          element: container.elementId,
          direction: "up",
        });

        console.log(`🔼 iOS scroll-up attempt ${i + 1}/${maxScrolls}`);
        await driver.pause(700);
      }
    }

    console.log("✅ Finished scrolling to top.");
  }

  static async scrollHorizontallyUntilVisible(
    androidContainerLocator,
    androidTargetLocator,
    iosContainerLocator,
    iosTargetLocator,
    direction = "right", // "right" | "left"
    maxScrolls = 10
  ) {
    let found = false;

    while (!found && maxScrolls > 0) {
      let element;
      let container;

      if (driver.isAndroid) {
        element = await $(androidTargetLocator);
        container = await $(androidContainerLocator);
      } else {
        if (!iosContainerLocator)
          throw new Error("iOS scroll requires a scrollable container");
        container = await $(iosContainerLocator);
        element = await $(iosTargetLocator);
      }

      // ✅ Check if element is visible
      if (await element.isDisplayed()) {
        console.log("✅ Element is visible on screen (horizontal)");
        found = true;
        break;
      }

      // 🔄 Perform horizontal scroll
      if (driver.isAndroid) {
        // Make sure container is an element
        if (!container || typeof container.elementId === "undefined") {
          container = await $(androidContainerLocator);
        }

        // Perform horizontal scroll using elementId
        await driver.execute("mobile: scrollGesture", {
          elementId: container.elementId,
          direction: direction,
          percent: 0.7,
        });
      } else {
        const containerElem = await $(iosContainerLocator);
        const rect = await driver.getElementRect(containerElem.elementId); // <-- correct

        const startX =
          rect.x +
          (direction === "right" ? rect.width * 0.8 : rect.width * 0.2);
        const endX =
          rect.x +
          (direction === "right" ? rect.width * 0.2 : rect.width * 0.8);
        const centerY = rect.y + rect.height / 2;

        await driver.execute("mobile: dragFromToForDuration", {
          duration: 0.3,
          fromX: startX,
          fromY: centerY,
          toX: endX,
          toY: centerY,
        });
      }

      await driver.pause(600);
      maxScrolls--;
    }

    if (!found) {
      throw new Error(
        `❌ Target element not visible after max horizontal scrolls (${direction})`
      );
    }
  }
}
