import { expect, $ } from "@wdio/globals";
import Actions from "../utils/actions";
import Platform from "../utils/platform";

describe("Home screen", () => {
  it("should navigate to the Explore tab and display the Explore header", async () => {
    const headerElement = {
      android:
        'android=new UiSelector().className("android.widget.TextView").instance(0)',
      ios: '-ios class chain:**/XCUIElementTypeOther/XCUIElementTypeStaticText[`name == "Explore"`]',
    };

    const headerText = await $(Platform.platformSelector(headerElement));

    await Actions.selectTabByAccessibilityId("Explore");

    expect(await headerText.isDisplayed()).toBe(true);
    expect(await headerText.getText()).toBe("Explore");
  });

  it.skip("should scroll in Teams and find Wolves position", async () => {
    const rowElement = {
      android:
        'android=new UiScrollable(new UiSelector().className("android.widget.ScrollView"))' +
        '.scrollIntoView(new UiSelector().className("android.widget.ImageView"))',
      ios: '-ios predicate string:type == "XCUIElementTypeStaticText" AND (label == "WOL" OR name == "WOL" OR value == "WOL")',
    };

    const rowSelector = Platform.platformSelector(rowElement);

    // Navigate to Teams tab (assuming you have accessibility ID)
    await Actions.selectTabByAccessibilityId("Teams");

    // Scroll until ImageView inside ScrollView is visible
    const row = await $(rowSelector);

    expect(await row.isDisplayed()).toBe(true);

    // Go up to the row container (ViewGroup that holds badge + texts)
    const rowContainer = await row.$("../..");

    // Get all TextViews in this row
    const textViews = await rowContainer.$$("//android.widget.TextView");

    // Debug: log what’s inside this row
    for (const tv of textViews) {
      console.log("Row text:", await tv.getText());
    }

    // Example: assert specific values
    // (adjust the indexes after checking console output)
    expect(await textViews[1].getText()).toBe("3"); // Played
    expect(await textViews[2].getText()).toBe("4"); // GD
    expect(await textViews[3].getText()).toBe("6"); // Points
  });

  it.skip("should scroll in Teams and find Wolves position", async () => {
    const rowElement = {
      android:
        'android=new UiSelector().className("android.widget.ScrollView").instance(0)',
      ios: '-ios predicate string:type == "XCUIElementTypeStaticText" AND (label == "WOL" OR name == "WOL" OR value == "WOL")',
    };

    const rowSelector = Platform.platformSelector(rowElement);

    // Navigate to Teams tab (assuming you have accessibility ID)
    await Actions.selectTabByAccessibilityId("Teams");

    // Scroll until SPURS row is visible
    const row = await Actions.scrollUntilVisible(rowSelector);

    expect(await row.getText()).toContain("WOL");
  });

  it("should scroll in Play and find a fixture", async () => {
    // Navigate to Teams tab (assuming you have accessibility ID)
    await Actions.selectTabByAccessibilityId("Play");

    let rowSelector;
    let fixture; // declare here, available everywhere

    if (driver.isAndroid) {
      rowSelector =
        'android=new UiScrollable(new UiSelector().className("android.widget.ScrollView"))' +
        '.scrollIntoView(new UiSelector().resourceId("matchCard-2562033"))';

      const fixture = await $(rowSelector); // ✅ assign, don’t redeclare
      await expect(fixture).toBeDisplayed();
    } else {
      const scrollContainer = await $(
        '-ios class chain:**/XCUIElementTypeOther[`name CONTAINS "TOT"`]/XCUIElementTypeScrollView'
      );

      for (let i = 0; i < 8; i++) {
        // re-query after every swipe
        fixture = await $('-ios predicate string:name == "matchCard-2562033"');

        if (fixture && (await fixture.isDisplayed())) {
          // card is visible, align at top
          let rectCard = await fixture.getRect();
          let rectScroll = await scrollContainer.getRect();

          while (rectCard.y > rectScroll.y + 5) {
            await driver.execute("mobile: swipe", {
              element: scrollContainer.elementId,
              direction: "up",
            });

            // wait a bit for layout
            await driver.pause(300);

            fixture = await $(
              '-ios predicate string:name == "matchCard-2562033"'
            );
            if (!fixture) break;

            rectCard = await fixture.getRect();
            if (rectCard.y <= rectScroll.y + 5) break;
          }
          break;
        }

        // swipe if not yet visible
        await driver.execute("mobile: swipe", {
          element: scrollContainer.elementId,
          direction: "up",
        });

        await driver.pause(300);
      }

      // Final check
      if (!fixture) throw new Error("Fixture not found after scrolling");
      await expect(fixture).toBeDisplayed();
    }

    if (driver.isAndroid) {
      const homeBadge = await $(
        '//android.view.ViewGroup[@resource-id="matchCard-2562033"]/following-sibling::android.view.ViewGroup[@resource-id="clubBadge-4"]'
      );

      const homeTeam = await $(
        '//android.view.ViewGroup[@resource-id="matchCard-2562033"]/following-sibling::android.widget.TextView[@resource-id="title-m" and @text="NEW"]'
      );

      const startTime = await $(
        '//android.view.ViewGroup[@resource-id="matchCard-2562033"]/following-sibling::android.widget.TextView[@resource-id="title-xl" and @text="20:00"]'
      );

      const awayBadge = await $(
        '//android.view.ViewGroup[@resource-id="matchCard-2562033"]/following-sibling::android.view.ViewGroup[@resource-id="clubBadge-6"]'
      );

      const awayTeam = await $(
        '//android.view.ViewGroup[@resource-id="matchCard-2562033"]/following-sibling::android.widget.TextView[@resource-id="title-m" and @text="TOT"]'
      );

      const date = await $(
        '//android.view.ViewGroup[@resource-id="matchCard-2562033"]/following-sibling::android.widget.TextView[@resource-id="bodyText-xs" and @text="Wed, 3 Dec"]'
      );

      const competition = await $(
        '//android.view.ViewGroup[@resource-id="matchCard-2562033"]/following-sibling::android.widget.TextView[@resource-id="bodyText-xs" and @text="Premier League"]'
      );

      const stadium = await $(
        '//android.view.ViewGroup[@resource-id="matchCard-2562033"]/following-sibling::android.widget.TextView[@resource-id="bodyText-xs" and @text="St. James\' Park, Newcastle"]'
      );

      await expect(homeBadge).toBeDisplayed();
      await expect(homeTeam).toBeDisplayed();
      await expect(startTime).toBeDisplayed();
      await expect(awayBadge).toBeDisplayed();
      await expect(awayTeam).toBeDisplayed();
      await expect(date).toBeDisplayed();
      await expect(competition).toBeDisplayed();
      await expect(stadium).toBeDisplayed();
    } else {
      const homeBadge = await $(
        '-ios class chain:**/XCUIElementTypeOther[`name == "clubBadge-4"`]'
      );
      const homeTeam = await $(
        '-ios class chain:**/XCUIElementTypeStaticText[`label == "NEW"`]'
      );
      const startTime = await $(
        '-ios class chain:**/XCUIElementTypeStaticText[`label == "20:00"`]'
      );
      const awayBadge = await $(
        '-ios class chain:**/XCUIElementTypeOther[`name == "clubBadge-6"`]'
      );
      const awayTeam = await $(
        '-ios class chain:**/XCUIElementTypeStaticText[`label == "TOT"`]'
      );
      const date = await $(
        '-ios class chain:**/XCUIElementTypeStaticText[`label == "Wed, 3 Dec"`]'
      );
      const competition = await $(
        '-ios class chain:**/XCUIElementTypeStaticText[`label == "Premier League"`]'
      );
      const stadium = await $(
        '-ios class chain:**/XCUIElementTypeStaticText[`label == "St. James\' Park, Newcastle"`]'
      );

      await expect(homeBadge).toBeDisplayed();
      await expect(homeTeam).toBeDisplayed();
      await expect(startTime).toBeDisplayed();
      await expect(awayBadge).toBeDisplayed();
      await expect(awayTeam).toBeDisplayed();
      await expect(date).toBeDisplayed();
      await expect(competition).toBeDisplayed();
      await expect(stadium).toBeDisplayed();
    }
  });

  it("should show the home screen title", async () => {
    // In your React Native code, ideally you should have:
    // <Text testID="home-screen-title">HomeScreen</Text>
    // This will map to:
    // Android: resource-id
    // iOS: accessibility id
    // Then in Appium tests (using WebdriverIO or Appium Inspector), use:
    // const title = await $('~home-screen-title'); // ~ means "accessibility id"
    // await expect(title).toBeDisplayed();
    // await expect(title).toHaveText('HomeScreen');

    const titleSelector = driver.isAndroid;
    // Step 1: Navigate to the Teams tab
    await Actions.selectTabByAccessibilityId("Teams");

    // Step 2: Find the header element
    const headerSelector = driver.isAndroid
      ? 'android=new UiSelector().className("android.widget.TextView").text("Teams")'
      : '-ios class chain:**/XCUIElementTypeOther[`name == "Teams"`]/XCUIElementTypeStaticText';

    const header = await $$(headerSelector);

    expect(header).toBe("Teams");
  });

  it("should show the content listing component on the Home screen", async () => {
    const contentListing = driver.isAndroid
      ? "android.widget.ScrollView" // fallback for Android
      : "~Placeholder"; // fallback for iOS

    const component = await $(contentListing);

    await expect(component).toBeDisplayed();
  });

  it("should show the main article headline inside the content listing component", async () => {
    const headline = await $(
      'android=new UiSelector().textContains("Ange on Cuti and Micky")'
    );
    await expect(headline).toBeDisplayed();
  });

  it.skip("should scroll down to reveal additional content", async () => {
    const scrollView = await $("android.widget.ScrollView");

    await driver.execute("mobile: scroll", {
      element: scrollView.elementId,
      direction: "down",
    });

    const additionalText = await $(
      'android=new UiSelector().textContains("days ago")'
    );
    await expect(additionalText).toBeDisplayed();
  });

  it("should redirect to storybook when clicking button", async () => {
    await $("~, Storybook").click();

    const titleSelector = driver.isAndroid
      ? '//android.view.View[@text="TestScreen"]' // fallback for Android
      : "~HomeScreen"; // fallback for iOS

    const title = await $(titleSelector);

    await expect(title).toBeDisplayed();
    await expect(title).toHaveText("TestScreen");
  });
});
