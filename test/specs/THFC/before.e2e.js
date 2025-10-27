import Actions from "../../utils/actions";
import Platform from "../../utils/platform";

describe("Onboarding tests", () => {
  it(`should be able to skip onboarding correctly (${Platform.getDetails()})`, async () => {
    await Actions.closeTHFCIntroPages();
    await Platform.getElement(
      '//androidx.recyclerview.widget.RecyclerView[@resource-id="uk.co.spurs.official:id/blaze_widgetsListRV"]',
      "~Hero",
      300000
    );

    console.log("✅ Landed on Latets screen!");
  });
});
