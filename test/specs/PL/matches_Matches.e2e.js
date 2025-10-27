import Actions from "../../utils/actions";
import Platform from "../../utils/platform";
import Assertions from "../../utils/assertions";

describe("Matches tab in Matches screen tests", () => {
  before(async () => {
    //await driver.pause(10000);
    await Actions.clickByLocator(
      'android=new UiSelector().resourceId("TAB_Season_BottomNavBar")',
      "~TAB_Season_BottomNavBar"
    );

    await Platform.getElement(
      'android=new UiSelector().resourceIdMatches(".*TXT_TeamName_All_Home_.*_0")',
      `//XCUIElementTypeButton[@name="plChevronRight"]/following-sibling::XCUIElementTypeStaticText[2]`,
      300000
    );
  });

  it(`should see the header with filter button in Matches correctly (${Platform.getDetails()})`, async () => {
    const textElement = await Platform.getElement(
      '//android.widget.TextView[@text="2025/26 Season"]',
      "~2025/26 Season"
    );

    await Assertions.expectDisplayed(textElement);
    await Assertions.expectText(textElement, "Season", false); //exact false, checking it contains Season

    const buttonElement = await Platform.getElement(
      '//android.widget.TextView[@text="2025/26 Season"]/following-sibling::android.view.View[1]/android.widget.Button',
      '//XCUIElementTypeStaticText[@name="2025/26 Season"]/following-sibling::XCUIElementTypeButton'
    );

    await Assertions.expectDisplayed(buttonElement);
  });

  it(`should see the header with filters and matchweek selector in Matches correctly (${Platform.getDetails()})`, async () => {
    //Assert all filters
    const filterOneElement = await Platform.getElement(
      '//android.view.View[@resource-id="CON_FiltersContainer_All"]/android.view.View[1]/android.widget.TextView',
      '//XCUIElementTypeStaticText[@name="Premier League"]'
    );
    await Assertions.expectDisplayed(filterOneElement);
    await Assertions.expectText(filterOneElement, "Premier League");

    const filterTwoElement = await Platform.getElement(
      '//android.view.View[@resource-id="CON_FiltersContainer_All"]/android.view.View[2]/android.widget.TextView',
      '//XCUIElementTypeStaticText[@name="Premier League"]/following-sibling::XCUIElementTypeStaticText[1]'
    );
    await Assertions.expectDisplayed(filterTwoElement);
    await Assertions.expectText(filterTwoElement, "Matchweek", false); //contains

    const filterThreeElement = await Platform.getElement(
      '//android.view.View[@resource-id="CON_FiltersContainer_All"]/android.view.View[3]/android.widget.TextView',
      '//XCUIElementTypeStaticText[@name="Premier League"]/following-sibling::XCUIElementTypeStaticText[2]'
    );
    await Assertions.expectDisplayed(filterThreeElement);
    await Assertions.expectText(filterThreeElement, "All", false); //All Clubs in ios and All clubs in android

    const filterResetElement = await Platform.getElement(
      '//android.view.View[@resource-id="CON_FiltersContainer_All"]/android.widget.TextView[1]',
      '//XCUIElementTypeButton[@name="Reset"]'
    );
    await Assertions.expectDisplayed(filterResetElement);
    await Assertions.expectText(filterResetElement, "Reset");

    //Assert matcheweek selector
    const MatchweekTitleElement = await Platform.getElement(
      '//android.view.View[@resource-id="DRP_SelectedMatchweek_Matches"]/android.widget.TextView[@resource-id="LBL_WidgetLabel_All"]',
      '//XCUIElementTypeButton[@name="plChevronLeft"]/following-sibling::XCUIElementTypeStaticText[1]'
    );
    await Assertions.expectDisplayed(MatchweekTitleElement);
    await Assertions.expectText(MatchweekTitleElement, "Matchweek", false);

    const MatchweekSubTitleElement = await Platform.getElement(
      '//android.view.View[@resource-id="DRP_SelectedMatchweek_Matches"]/following-sibling::android.widget.TextView',
      '//XCUIElementTypeButton[@name="plChevronLeft"]/following-sibling::XCUIElementTypeStaticText[2]'
    );
    await Assertions.expectDisplayed(MatchweekSubTitleElement);

    const MatchweeLeftArrowElement = await Platform.getElement(
      '//android.widget.Button[@resource-id="BTN_SelectedMatch_Previous_Matches"]',
      '//XCUIElementTypeButton[@name="plChevronLeft"]'
    );
    await Assertions.expectDisplayed(MatchweeLeftArrowElement);

    const MatchweeRightArrowElement = await Platform.getElement(
      '//android.widget.Button[@resource-id="BTN_SelectedMatch_Next_Matches"]',
      '//XCUIElementTypeButton[@name="plChevronRight"]'
    );
    await Assertions.expectDisplayed(MatchweeRightArrowElement);
  });

  it(`should see list of matches in Matches correctly (${Platform.getDetails()})`, async () => {
    const firstMatchDayTitleElement = await Platform.getElement(
      '//android.view.View[@resource-id="CON_MatchCardList_Matches"]/android.widget.TextView[1]',
      '//XCUIElementTypeStaticText[@name="LBL_MatchweekDate_All"][1]'
    );

    const homeTeamNameElement = await Platform.getElement(
      '//android.view.View[@resource-id="CON_MatchCardList_Matches"]/android.view.View[1]/android.widget.TextView[1]',
      `//XCUIElementTypeStaticText[@name="LBL_MatchweekDate_All"][1]/following-sibling::XCUIElementTypeStaticText[1]`
    );

    const homeBadgeElement = await Platform.getElement(
      '//android.view.View[@resource-id="CON_MatchCardList_Matches"]/android.view.View[1]/android.view.View[1]',
      '//XCUIElementTypeStaticText[@name="LBL_MatchweekDate_All"][1]/following-sibling::XCUIElementTypeImage[1]'
    );

    const kickoffElement = await Platform.getElement(
      '//android.view.View[@resource-id="CON_MatchCardList_Matches"]/android.view.View[1]/android.widget.TextView[2]',
      `//XCUIElementTypeStaticText[@name="LBL_MatchweekDate_All"][1]/following-sibling::XCUIElementTypeStaticText[2]`
    );

    const awayBadgeElement = await Platform.getElement(
      '//android.view.View[@resource-id="CON_MatchCardList_Matches"]/android.view.View[1]/android.view.View[2]',
      '//XCUIElementTypeStaticText[@name="LBL_MatchweekDate_All"][1]/following-sibling::XCUIElementTypeImage[2]'
    );

    const awayTeamNameElement = await Platform.getElement(
      '//android.view.View[@resource-id="CON_MatchCardList_Matches"]/android.view.View[1]/android.widget.TextView[3]',
      '//XCUIElementTypeStaticText[@name="LBL_MatchweekDate_All"][1]/following-sibling::XCUIElementTypeStaticText[3]'
    );

    // Assert displayed
    await Assertions.expectDisplayed(firstMatchDayTitleElement);
    await Assertions.expectDisplayed(homeTeamNameElement);
    await Assertions.expectDisplayed(kickoffElement);
    await Assertions.expectText(kickoffElement, ":", false);
    await Assertions.expectDisplayed(homeBadgeElement);
    await Assertions.expectDisplayed(awayBadgeElement);
    await Assertions.expectDisplayed(awayTeamNameElement);
  });
});
