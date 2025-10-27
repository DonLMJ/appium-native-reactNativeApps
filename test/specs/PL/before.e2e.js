import Actions from "../../utils/actions";
import Platform from "../../utils/platform";

describe("Onboarding tests", () => {
  it(`should be able to skip onboarding correctly (${Platform.getDetails()})`, async () => {
    await Actions.closePLIntroPages();
    await Platform.getElement(
      '//android.widget.TextView[@resource-id="TXT_ContentCardHeading_Content" and @text="Hero"]',
      "~Hero",
      300000
    );

    console.log("✅ Landed on Latets screen!");
  });
});
