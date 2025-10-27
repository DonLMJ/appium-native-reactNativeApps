import Actions from "../../utils/actions";
import Platform from "../../utils/platform";

describe("Teams screen tests", () => {
  before(async () => {
    //await driver.pause(10000);
    await Actions.clickByLocator("~Teams", "~Teams");

    await Platform.getElement(
      '//android.widget.TextView[@resource-id="bodyText-s" and @text="ARS"]',
      "//",
      300000
    );
    driver.getPageSource();
  });

  it.skip(`should land on Summary table correctly (${Platform.getDetails()})`, async () => {
    const posHeaderLocator = await Platform.getElement(
      '//android.view.ViewGroup[@content-desc="Form"]/android.widget.TextView[1]',
      "//"
    );

    const clubHeaderLocator = await Platform.getElement(
      '//android.view.ViewGroup[@content-desc="Form"]/android.widget.TextView[2]',
      "//"
    );

    const playedHeaderLocator = await Platform.getElement(
      '//android.view.ViewGroup[@content-desc="Form"]/android.widget.TextView[3]',
      "//"
    );

    const goalDiffHeaderLocator = await Platform.getElement(
      '//android.view.ViewGroup[@content-desc="Form"]/android.widget.TextView[4]',
      "//"
    );

    const pointsHeaderLocator = await Platform.getElement(
      '//android.view.ViewGroup[@content-desc="Form"]/android.widget.TextView[5]',
      "//"
    );

    // Assert displayed
    await Assertions.expectDisplayed(posHeaderLocator);
    await Assertions.expectText(posHeaderLocator, "Pos");
    await Assertions.expectDisplayed(clubHeaderLocator);
    await Assertions.expectText(clubHeaderLocator, "Club");
    await Assertions.expectDisplayed(playedHeaderLocator);
    await Assertions.expectText(playedHeaderLocator, "P");
    await Assertions.expectDisplayed(goalDiffHeaderLocator);
    await Assertions.expectText(goalDiffHeaderLocator, "GD");
    await Assertions.expectDisplayed(pointsHeaderLocator);
    await Assertions.expectText(pointsHeaderLocator, "PTS");
  });
});
