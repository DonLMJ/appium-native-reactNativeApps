import Actions from "../../utils/actions";
import Platform from "../../utils/platform";
import Assertions from "../../utils/assertions";

describe("SPL", () => {
  before(async () => {
    await Actions.closeSPLIntroPages();
  });

  it("should land on latest screen", async () => {
    //await driver.pause(5000);
    const header = await Platform.getElement(
      `android=new UiSelector().text("Welcome back to the TEST environment!")`,
      "~Welcome back to the TEST environment!"
    );

    await Assertions.expectDisplayed(header);
    await Assertions.expectText(
      header,
      "Welcome back to the TEST environment!"
    );
  });

  it("should show Matches correctly", async () => {
    await Actions.clickByLocator(
      'android=new UiSelector().resourceId("BTN_BottomNavBarItem_All").instance(1)',
      '-ios class chain:**/XCUIElementTypeOther[`name == "BTN_BottomNavBarItem_All"`][2]'
    );

    //await driver.pause(5000);

    //Assert Header
    const header = await Platform.getElement(
      'android=new UiSelector().resourceId("TXT_Title_Topbar")',
      '-ios class chain:**/XCUIElementTypeStaticText[`name == "Matches"`]' //use class chain if id not present
    );

    await Assertions.expectDisplayed(header);
    await Assertions.expectText(header, "Matches");

    //Assert matchweek
    const matchweekLocator = await Platform.getElement(
      'android=new UiSelector().resourceId("TXT_GameWeekTitle_Matches")',
      "~TXT_GameWeekTitle_Matches"
    );

    await Assertions.expectDisplayed(matchweekLocator);
    await Assertions.extractText(matchweekLocator, "GAMEWEEK", false); //false to assert contains

    //Assert home team name in first row
    const homeTeamNameLocator = await Platform.getElement(
      '//android.widget.TextView[@resource-id="TXT_HomeTeamName_Matches"][1]',
      '-ios class chain:**/XCUIElementTypeStaticText[`name == "TXT_HomeTeamName_Matches"`][1]'
    );

    await Assertions.expectDisplayed(homeTeamNameLocator);
    // const homeTeamNameText = await homeTeamNameLocator.getAttribute("value");
    // expect(homeTeamNameText).toContain("KHA");
    //await Assertions.expectText(homeTeamNameLocator, "KHA");

    //Assert home team badge in first row
    const homeTeamBadgeLocator = await Platform.getElement(
      'android=new UiSelector().resourceId("IMG_HomeTeamLogo_Matches").instance(0)',
      '-ios class chain:**/XCUIElementTypeImage[`name == "IMG_HomeTeamLogo_Matches"`][1]'
    );

    await Assertions.expectDisplayed(homeTeamBadgeLocator);

    //Assert away team badge in first row
    const awayTeamBadgeLocator = await Platform.getElement(
      'android=new UiSelector().resourceId("IMG_AwayTeamLogo_Matches").instance(0)',
      '-ios class chain:**/XCUIElementTypeImage[`name == "IMG_AwayTeamLogo_Matches"`][1]'
    );

    await Assertions.expectDisplayed(awayTeamBadgeLocator);

    //Assert date in first row
    const dateLocator = await Platform.getElement(
      //in android date doesnt have a strong locator unfortunately
      //THIS TYPE OF CHAINING IS VERY USEFUL!!!
      'android=new UiSelector().resourceId("CON_MatchInfoRow_Matches").instance(0)' +
        '.childSelector(new UiSelector().className("android.widget.TextView").instance(1))',
      '-ios class chain:**/XCUIElementTypeStaticText[`name == "TXT_Date_Match"`][1]'
    );

    await Assertions.expectDisplayed(dateLocator);
    await Assertions.extractText(dateLocator, ":", false); //false to assert contains
  });

  it("should show Table correctly", async () => {
    await Actions.clickByLocator(
      'android=new UiSelector().resourceId("BTN_BottomNavBarItem_All").instance(3)',
      '-ios class chain:**/XCUIElementTypeOther[`name == "BTN_BottomNavBarItem_All"`][4]' //it sits in the 4th position
    );

    //await driver.pause(5000);

    //Assert Header
    const header = await Platform.getElement(
      'android=new UiSelector().resourceId("TXT_Title_Topbar")',
      '-ios class chain:**/XCUIElementTypeStaticText[`name == "League Table"`]' //use clan chain if id not present
    );

    await Assertions.expectDisplayed(header);
    await Assertions.extractText(header, "League Table");

    //Assert pts in first row
    const ptsLocator = await Platform.getElement(
      '//android.widget.TextView[@resource-id="TXT_Points_Table"][1]',
      '-ios class chain:**/XCUIElementTypeStaticText[`name == "TXT_Points_Table"`][1]'
    );

    await Assertions.expectDisplayed(ptsLocator);
    await Assertions.extractText(ptsLocator, "9");
  });
});
