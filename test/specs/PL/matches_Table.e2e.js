import Actions from "../../utils/actions";
import Platform from "../../utils/platform";
import Assertions from "../../utils/assertions";

describe("Table tab in Matches screen tests", () => {
  before(async () => {
    //await driver.pause(10000);
    await Actions.clickByLocator(
      'android=new UiSelector().resourceId("TAB_Season_BottomNavBar")',
      "~TAB_Season_BottomNavBar"
    );

    const tabSelector = await Platform.getElement(
      `android=new UiSelector().resourceId("TAB_Standings_Season")`,
      "~Table"
    );
    await Assertions.expectDisplayed(tabSelector);
    await Actions.clickByLocator(
      `android=new UiSelector().resourceId("TAB_Standings_Season")`,
      "~Table"
    );
  });

  it(`should land on Short table correctly (${Platform.getDetails()})`, async () => {
    const selectedTabElement = await Platform.getElement(
      `android=new UiSelector().resourceId("TAB_Standings_Season")`,
      '//XCUIElementTypeOther[@name=" Short, tab 1 of 3"]'
    );
    await Assertions.expectDisplayed(selectedTabElement);
    if (driver.isAndroid) {
      await Assertions.expectDisplayed(selectedTabElement);
    } else {
      // get the 'value' attribute from iOS accessibility
      const value = await selectedTabElement.getAttribute("value");

      // assert that it's "Selected"
      expect(value).toEqual("Selected");
    }
  });

  it(`should see Short Table correctly (${Platform.getDetails()})`, async () => {
    const pos = await Platform.getElement(
      'android=new UiSelector().resourceId("TXT_Position_StandingsTable_0")',
      `-ios predicate string:name == "TXT_Position_StandingsTable_0"`
    );

    const posIndicator = await Platform.getElement(
      'android=new UiSelector().resourceId("IMG_PositionIndicator_StandingsTable_0")',
      `-ios predicate string:name == "IMG_PositionIndicator_StandingsTable_0"`
    );

    const teamName = await Platform.getElement(
      'android=new UiSelector().resourceId("TXT_TeamName_All_0")',
      `-ios predicate string:name == "TXT_TeamName_All_0"`
    );

    const played = await Platform.getElement(
      'android=new UiSelector().resourceId("TXT_Played_StandingsTable_0")',
      '-ios class chain:**/XCUIElementTypeStaticText[`name == "TXT_Played_StandingsTable_0"`][1]'
    );

    const won = await Platform.getElement(
      'android=new UiSelector().resourceId("TXT_Won_StandingsTable_0")',
      '-ios class chain:**/XCUIElementTypeStaticText[`name == "TXT_Won_StandingsTable_1"`][1]'
    );

    const goalDiff = await Platform.getElement(
      'android=new UiSelector().resourceId("TXT_GoalsDifference_StandingsTable_0")',
      '-ios class chain:**/XCUIElementTypeStaticText[`name == "TXT_GoalsDifference_StandingsTable_2"`][1]'
    );

    const points = await Platform.getElement(
      'android=new UiSelector().resourceId("TXT_Points_StandingsTable_0")',
      '-ios class chain:**/XCUIElementTypeStaticText[`name == "TXT_Points_StandingsTable_3"`][1]'
    );

    // Assert displayed
    //expect(await qualiIndicator.isDisplayed()).toBe(true); //not present in both platofrms
    await Assertions.expectDisplayed(pos);
    await Assertions.expectDisplayed(posIndicator);
    await Assertions.expectDisplayed(teamName);
    await Assertions.expectDisplayed(played);
    await Assertions.expectDisplayed(won);
    await Assertions.expectDisplayed(goalDiff);
    await Assertions.expectDisplayed(points);
  });

  it(`should see Full Table correctly (${Platform.getDetails()})`, async () => {
    //Click Full table version
    await Actions.clickByLocator(
      `//android.widget.TextView[@text="Full"]/parent::android.view.View`,
      '//XCUIElementTypeOther[@name=" Full, tab 2 of 3"]'
    );

    const pos = await Platform.getElement(
      'android=new UiSelector().resourceId("TXT_Position_StandingsTable_0")',
      `-ios predicate string:name == "TXT_Position_StandingsTable_0"`
    );

    const posIndicator = await Platform.getElement(
      'android=new UiSelector().resourceId("IMG_PositionIndicator_StandingsTable_0")',
      `-ios predicate string:name == "IMG_PositionIndicator_StandingsTable_0"`
    );

    const teamName = await Platform.getElement(
      'android=new UiSelector().resourceId("TXT_TeamName_All_0")',
      `-ios predicate string:name == "TXT_TeamName_All_0"`
    );

    const played = await Platform.getElement(
      'android=new UiSelector().resourceId("TXT_Played_StandingsTable_0")',
      '-ios class chain:**/XCUIElementTypeStaticText[`name == "TXT_Played_StandingsTable_0"`][1]'
    );

    const won = await Platform.getElement(
      'android=new UiSelector().resourceId("TXT_Won_StandingsTable_0")',
      '-ios class chain:**/XCUIElementTypeStaticText[`name == "TXT_Won_StandingsTable_1"`][1]'
    );

    const drawn = await Platform.getElement(
      'android=new UiSelector().resourceId("TXT_Drawn_StandingsTable_0")',
      `(//XCUIElementTypeStaticText[@name="TXT_Drawn_StandingsTable_2"])[1]`
    );

    const lost = await Platform.getElement(
      'android=new UiSelector().resourceId("TXT_Lost_StandingsTable_0")',
      `(//XCUIElementTypeStaticText[@name="TXT_Lost_StandingsTable_3"])[1]`
    );

    const goalFor = await Platform.getElement(
      'android=new UiSelector().resourceId("TXT_GoalsFor_StandingsTable_0")',
      `//XCUIElementTypeStaticText[@name="TXT_GoalsFor_StandingsTable_4" and @label="15"]`
    );

    // Assert displayed
    //expect(await qualiIndicator.isDisplayed()).toBe(true); //not present in both platofrms
    await Assertions.expectDisplayed(pos);
    await Assertions.expectDisplayed(posIndicator);
    await Assertions.expectDisplayed(teamName);
    await Assertions.expectDisplayed(played);
    await Assertions.expectDisplayed(won);
    await Assertions.expectDisplayed(drawn);
    await Assertions.expectDisplayed(lost);
    await Assertions.expectDisplayed(goalFor);

    await Actions.scrollHorizontallyUntilVisible(
      '//android.view.View[@resource-id="LBL_GoalsDifference_StandingsTable"]/parent::android.view.View/parent::android.widget.HorizontalScrollView', // Android not used
      '//android.view.View[@resource-id="LBL_NextTeam_StandingsTable"]', // Android not used
      '//XCUIElementTypeStaticText[@name="LBL_GoalsFor_StandingsTable"]/parent::XCUIElementTypeOther/parent::XCUIElementTypeScrollView',
      "~LBL_NextTeam_StandingsTable",
      "right", // direction
      10 // max scrolls
    );

    const goalAgainst = await Platform.getElement(
      'android=new UiSelector().resourceId("TXT_GoalsAgainst_StandingsTable_0")',
      `//XCUIElementTypeStaticText[@name="TXT_GoalsAgainst_StandingsTable_5" and @label="3"]`
    );

    const next = await Platform.getElement(
      '//android.view.View[@resource-id="IMG_NextTeam_StandingsTable_0"]',
      `(//XCUIElementTypeImage[@name="IMG_NextTeam_StandingsTable_8"])[1]`
    );
    const points = await Platform.getElement(
      'android=new UiSelector().resourceId("TXT_Points_StandingsTable_0")',
      '//XCUIElementTypeStaticText[@name="TXT_Points_StandingsTable_7"][1]'
    );

    await Assertions.expectDisplayed(goalAgainst);
    await Assertions.expectDisplayed(points);
    await Assertions.expectDisplayed(next);

    //Click Form table version
    await Actions.clickByLocator(
      `android=new UiSelector().resourceId("TAB_Standings_Season")`,
      '//XCUIElementTypeOther[@name=" Form, tab 3 of 3"]'
    );

    const form = await Platform.getElement(
      'android=new UiSelector().resourceId("CON_StandingsFormList_All_0")',
      `(//XCUIElementTypeStaticText[@name="CON_StandingsFormList_All_0"])[1]`
    );

    await Assertions.expectDisplayed(pos);
    await Assertions.expectDisplayed(posIndicator);
    await Assertions.expectDisplayed(teamName);
    await Assertions.expectDisplayed(form);
  });

  it(`should see Form Table correctly (${Platform.getDetails()})`, async () => {
    //Click Form table version
    await Actions.clickByLocator(
      `android=new UiSelector().resourceId("TAB_Standings_Season")`,
      '//XCUIElementTypeOther[@name=" Form, tab 3 of 3"]'
    );
    const pos = await Platform.getElement(
      'android=new UiSelector().resourceId("TXT_Position_StandingsTable_0")',
      `-ios predicate string:name == "TXT_Position_StandingsTable_0"`
    );

    const posIndicator = await Platform.getElement(
      'android=new UiSelector().resourceId("IMG_PositionIndicator_StandingsTable_0")',
      `-ios predicate string:name == "IMG_PositionIndicator_StandingsTable_0"`
    );

    const teamName = await Platform.getElement(
      'android=new UiSelector().resourceId("TXT_TeamName_All_0")',
      `-ios predicate string:name == "TXT_TeamName_All_0"`
    );

    const form = await Platform.getElement(
      'android=new UiSelector().resourceId("CON_StandingsFormList_All_0")',
      `(//XCUIElementTypeStaticText[@name="CON_StandingsFormList_All_0"])[1]`
    );

    await Assertions.expectDisplayed(pos);
    await Assertions.expectDisplayed(posIndicator);
    await Assertions.expectDisplayed(teamName);
    await Assertions.expectDisplayed(form);
  });
});
