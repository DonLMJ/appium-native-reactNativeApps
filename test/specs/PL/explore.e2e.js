import Actions from "../../utils/actions";
import Platform from "../../utils/platform";
import Assertions from "../../utils/assertions";

describe("Explore screen tests", () => {
  before(async () => {
    //await driver.pause(10000);
    await Actions.clickByLocator(
      '//android.view.View[@resource-id="TAB_Explore_BottomNavBar"]',
      "~TAB_Explore_BottomNavBar"
    );

    await Platform.getElement(
      '//android.widget.TextView[@text="Premier League Companion"]',
      '//XCUIElementTypeStaticText[@name="Premier League Companion"]',
      300000
    );
  });

  it(`should the Companion widget correctly (${Platform.getDetails()})`, async () => {
    const textElement = await Platform.getElement(
      '//android.widget.TextView[@text="Premier League Companion"]',
      '//XCUIElementTypeStaticText[@name="Premier League Companion"]'
    );

    await Assertions.expectDisplayed(textElement);
    await Assertions.expectText(textElement, "Premier League Companion");

    const inputElement = await Platform.getElement(
      '//android.view.View[@resource-id="FLD_Copilot_TextInput"]',
      "~FLD_Copilot_TextInput"
    );

    await Assertions.expectDisplayed(inputElement);
  });
});
