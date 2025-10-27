import Actions from "../../utils/actions";
import Platform from "../../utils/platform";
import Assertions from "../../utils/assertions";

describe("Stats Tab Matches screen tests", () => {
  before(async () => {
    //await driver.pause(10000);
    await Actions.clickByLocator(
      'android=new UiSelector().resourceId("TAB_Season_BottomNavBar")',
      "~TAB_Season_BottomNavBar"
    );

    await Actions.clickByLocator(
      `//android.view.View[@resource-id="TAB_Statistics_Season"]`,
      "~Stats"
    );
  });

  it(`should see player stats correctly (${Platform.getDetails()})`, async () => {
    //Assert player button is selcted for stats
    const playerButton = await Platform.getElement(
      '//android.view.View[@resource-id="TAB_SeasonStatisticsTab_Players"]',
      '//XCUIElementTypeOther[@name=" Players, tab 1 of 2"]'
    );

    await Assertions.expectDisplayed(playerButton);
    //await expect(playerButton).toHaveAttribute("value", "Selected");

    //Assert header
    const statsHeader = await Platform.getElement(
      '//android.widget.TextView[@text="Top Stats"]',
      '//XCUIElementTypeStaticText[@name="Top Stats"]'
    );

    await Assertions.expectDisplayed(statsHeader);
    await Assertions.expectText(statsHeader, "Top Stats");

    //Assert goals widget title
    const goalsHeader = await Platform.getElement(
      '//android.widget.TextView[@text="Goals"]',
      '//XCUIElementTypeStaticText[@name="Goals"]'
    );

    await Assertions.expectDisplayed(goalsHeader);
    await Assertions.expectText(goalsHeader, "Goals");

    //Assert goals widget number of players shown
    const goalsPlayers = await Platform.getElements(
      '//android.view.View[@resource-id="IMG_PlayerHeadshot_All" and ancestor::android.view.View[.//android.widget.TextView[@text="Goals"] and .//android.widget.TextView[@text="Assists"]]]',
      '//XCUIElementTypeStaticText[@name="Goals"]/following-sibling::*[self::XCUIElementTypeButton and following-sibling::XCUIElementTypeStaticText[@name="Assists"]]'
    );

    Assertions.expectNumberOfElements(goalsPlayers, 3);

    //assert details of first player
    const indexLocator = await Platform.getElement(
      '(//android.widget.TextView[@text="1"])[1]',
      '//XCUIElementTypeStaticText[@name="Goals"]/following-sibling::XCUIElementTypeStaticText[@name="1"][1]'
    );

    await Assertions.expectDisplayed(indexLocator);

    const imgLocator = await Platform.getElement(
      '//android.widget.TextView[@text="Goals"]/following-sibling::android.view.View[1]/android.view.View[@resource-id="IMG_PlayerHeadshot_All"]',
      '//XCUIElementTypeStaticText[@name="Goals"]/following-sibling::XCUIElementTypeImage[1]'
    );

    await Assertions.expectDisplayed(imgLocator);

    const playerNameLocator = await Platform.getElement(
      '//android.widget.TextView[@text="Goals"]/following-sibling::android.widget.TextView[2]',
      '//XCUIElementTypeStaticText[@name="Goals"]/following-sibling::XCUIElementTypeButton[2]'
    );

    await Assertions.expectDisplayed(playerNameLocator);
    //await Assertions.expectText(playerNameLocator, "Erling Haaland");

    const clubBadgeLocator = await Platform.getElement(
      '//android.widget.TextView[@text="Goals"]/following-sibling::android.view.View[2]/android.view.View[@resource-id="IMG_ClubBadge_All"]',
      '//XCUIElementTypeStaticText[@name="Goals"]/following-sibling::XCUIElementTypeImage[2]'
    );

    await Assertions.expectDisplayed(clubBadgeLocator);

    const clubNameLocator = await Platform.getElement(
      '//android.widget.TextView[@text="Goals"]/following-sibling::android.view.View[2]/android.widget.TextView[1]',
      '//XCUIElementTypeStaticText[@name="Goals"]/following-sibling::XCUIElementTypeStaticText[2]'
    );

    await Assertions.expectDisplayed(clubNameLocator);

    const statValueLocator = await Platform.getElement(
      '//android.widget.TextView[@text="Goals"]/following-sibling::android.widget.TextView[3]',
      '//XCUIElementTypeStaticText[@name="Goals"]/following-sibling::XCUIElementTypeStaticText[3]'
    );

    await Assertions.expectDisplayed(statValueLocator);

    await Actions.scrollVerticallyUntilVisible(
      "//android.widget.ScrollView", // Android container
      '//android.widget.TextView[@text="Assists"]', // Android target
      "//XCUIElementTypeScrollView", // iOS container
      '//XCUIElementTypeStaticText[@name="Assists"]', // iOS target
      20, // max scroll attempts
      "center"
    );

    //Assert goals widget number of players shown
    const assistsPlayers = await Platform.getElements(
      '//android.view.View[@resource-id="IMG_PlayerHeadshot_All" and ancestor::android.view.View[.//android.widget.TextView[@text="Assists"] and .//android.widget.TextView[@text="Goal Involvements"]]]',
      '//XCUIElementTypeStaticText[@name="Assists"]/following-sibling::*[self::XCUIElementTypeButton and following-sibling::XCUIElementTypeStaticText[@name="goalInvolvements"]]'
    );

    Assertions.expectNumberOfElements(assistsPlayers, 3);

    await Actions.scrollVerticallyUntilVisible(
      "//android.widget.ScrollView", // Android container
      '//android.widget.TextView[@text="Goal Involvements"]', // Android target
      "//XCUIElementTypeScrollView", // iOS container
      '//XCUIElementTypeStaticText[@name="goalInvolvements"]', // iOS target
      20, // max scroll attempts
      "center"
    );

    //Assert goals widget number of players shown
    const involvementsPlayers = await Platform.getElements(
      '//android.view.View[@resource-id="IMG_PlayerHeadshot_All" and ancestor::android.view.View[.//android.widget.TextView[@text="Goal Involvements"] and .//android.widget.TextView[@text="Clean Sheets"]]]',
      '//XCUIElementTypeStaticText[@name="goalInvolvements"]/following-sibling::*[self::XCUIElementTypeButton and following-sibling::XCUIElementTypeStaticText[@name="Clean Sheets"]]'
    );

    Assertions.expectNumberOfElements(involvementsPlayers, 3);

    await Actions.scrollVerticallyUntilVisible(
      "//android.widget.ScrollView", // Android container
      '//android.widget.TextView[@text="Clean Sheets"]', // Android target
      "//XCUIElementTypeScrollView", // iOS container
      '//XCUIElementTypeStaticText[@name="Clean Sheets"]', // iOS target
      20, // max scroll attempts
      "center"
    );

    //Assert goals widget number of players shown
    const cleanSheetsPlayers = await Platform.getElements(
      '//android.view.View[@resource-id="IMG_PlayerHeadshot_All" and ancestor::android.view.View[.//android.widget.TextView[@text="Clean Sheets"] and .//android.widget.TextView[@text="Attack"]]]',
      '//XCUIElementTypeStaticText[@name="Clean Sheets"]/following-sibling::*[self::XCUIElementTypeButton and following-sibling::XCUIElementTypeStaticText[@name="Attack"]]'
    );

    Assertions.expectNumberOfElements(cleanSheetsPlayers, 3);

    await Actions.scrollVerticallyUntilVisible(
      "//android.widget.ScrollView", // Android container
      '//android.widget.TextView[@text="Attack"]', // Android target
      "//XCUIElementTypeScrollView", // iOS container
      '//XCUIElementTypeStaticText[@name="Attack"]', // iOS target
      20, // max scroll attempts
      "center"
    );

    await Actions.scrollVerticallyUntilVisible(
      "//android.widget.ScrollView", // Android container
      '//android.widget.TextView[@text="Possession"]', // Android target
      "//XCUIElementTypeScrollView", // iOS container
      '//XCUIElementTypeStaticText[@name="Possession"]', // iOS target
      20, // max scroll attempts
      "center"
    );

    await Actions.scrollVerticallyUntilVisible(
      "//android.widget.ScrollView", // Android container
      '//android.widget.TextView[@text="Discipline"]', // Android target
      "//XCUIElementTypeScrollView", // iOS container
      '//XCUIElementTypeStaticText[@name="Discipline"]', // iOS target
      20, // max scroll attempts
      "center"
    );

    await Actions.scrollVerticallyToTop(
      "//android.widget.ScrollView", // Android container
      '//android.view.View[@resource-id="TAB_SeasonStatisticsTab_Players"]', // Android target
      "//XCUIElementTypeScrollView", // iOS container
      '//XCUIElementTypeOther[@name=" Players, tab 1 of 2"]', // iOS target
      20 // max scroll attempts
    );
  });

  it(`should see club stats correctly (${Platform.getDetails()})`, async () => {
    await Actions.clickByLocator(
      `android=new UiSelector().resourceId("TAB_SeasonStatisticsTab_Clubs")`,
      '//XCUIElementTypeOther[@name=" Club, tab 2 of 2"]'
    );

    //Assert header
    const statsHeader = await Platform.getElement(
      '//android.widget.TextView[@text="Top Stats"]',
      '//XCUIElementTypeStaticText[@name="Top Stats"]'
    );

    await Assertions.expectDisplayed(statsHeader);
    await Assertions.expectText(statsHeader, "Top Stats");

    //Assert goals widget title
    const goalsHeader = await Platform.getElement(
      '//android.widget.TextView[@text="Goals"]',
      '//XCUIElementTypeStaticText[@name="Goals"]'
    );

    await Assertions.expectDisplayed(goalsHeader);
    await Assertions.expectText(goalsHeader, "Goals");

    //Assert goals widget number of players shown
    const goalsTeams = await Platform.getElements(
      '//android.view.View[@resource-id="IMG_ClubBadge_All" and ancestor::android.view.View[.//android.widget.TextView[@text="Goals"] and .//android.widget.TextView[@text="Goals conceded"]]]',
      '//XCUIElementTypeStaticText[@name="Goals"]/following-sibling::*[self::XCUIElementTypeImage and following-sibling::XCUIElementTypeStaticText[@name="Goals Conceded"]]'
    );

    Assertions.expectNumberOfElements(goalsTeams, 3);

    //assert details of first player
    const indexLocator = await Platform.getElement(
      '//android.widget.TextView[@text="1"][1]',
      '//XCUIElementTypeStaticText[@name="Goals"]/following-sibling::XCUIElementTypeStaticText[@name="1"][1]'
    );

    await Assertions.expectDisplayed(indexLocator);

    const imgLocator = await Platform.getElement(
      '//android.widget.TextView[@text="Goals"]/following-sibling::android.view.View[1]/android.view.View[@resource-id="IMG_ClubBadge_All"]',
      '//XCUIElementTypeStaticText[@name="Goals"]/following-sibling::XCUIElementTypeImage[1]'
    );

    await Assertions.expectDisplayed(imgLocator);

    const clubNameLocator = await Platform.getElement(
      '//android.widget.TextView[@text="Goals"]/following-sibling::android.view.View[1]/android.widget.TextView[2]',
      '//XCUIElementTypeStaticText[@name="Goals"]/following-sibling::XCUIElementTypeStaticText[2]'
    );

    await Assertions.expectDisplayed(clubNameLocator);

    const statValueLocator = await Platform.getElement(
      '//android.widget.TextView[@text="Goals"]/following-sibling::android.view.View[1]/android.widget.TextView[3]',
      '//XCUIElementTypeStaticText[@name="Goals"]/following-sibling::XCUIElementTypeStaticText[3]'
    );

    await Assertions.expectDisplayed(statValueLocator);

    await Actions.scrollVerticallyUntilVisible(
      "//android.widget.ScrollView", // Android container
      '//android.widget.TextView[@text="Average Possession"]', // Android target
      "//XCUIElementTypeScrollView", // iOS container
      '//XCUIElementTypeStaticText[@name="Average Possession"]', // iOS target
      20, // max scroll attempts
      "center"
    );

    //Assert goals widget number of players shown
    const possessionClubs = await Platform.getElements(
      '//android.view.View[@resource-id="IMG_ClubBadge_All" and ancestor::android.view.View[.//android.widget.TextView[@text="Average Possession"] and .//android.widget.TextView[@text="Clean Sheets"]]]',
      '//XCUIElementTypeStaticText[@name="Average Possession"]/following-sibling::*[self::XCUIElementTypeImage and following-sibling::XCUIElementTypeStaticText[@name="Clean Sheets"]]'
    );

    Assertions.expectNumberOfElements(possessionClubs, 3);

    await Actions.scrollVerticallyUntilVisible(
      "//android.widget.ScrollView", // Android container
      '//android.widget.TextView[@text="Clean Sheets"]', // Android target
      "//XCUIElementTypeScrollView", // iOS container
      '//XCUIElementTypeStaticText[@name="Clean Sheets"]', // iOS target
      20, // max scroll attempts
      "center"
    );

    //Assert goals widget number of players shown
    const cleenSheetsClubs = await Platform.getElements(
      '//android.view.View[@resource-id="IMG_ClubBadge_All" and ancestor::android.view.View[.//android.widget.TextView[@text="Clean Sheets"] and .//android.widget.TextView[@text="Attack"]]]',
      '//XCUIElementTypeStaticText[@name="Clean Sheets"]/following-sibling::*[self::XCUIElementTypeImage and following-sibling::XCUIElementTypeStaticText[@name="Attack"]]'
    );

    Assertions.expectNumberOfElements(cleenSheetsClubs, 3);

    await Actions.scrollVerticallyUntilVisible(
      "//android.widget.ScrollView", // Android container
      '//android.widget.TextView[@text="Attack"]', // Android target
      "//XCUIElementTypeScrollView", // iOS container
      '//XCUIElementTypeStaticText[@name="Attack"]', // iOS target
      20, // max scroll attempts
      "center"
    );

    await Actions.scrollVerticallyUntilVisible(
      "//android.widget.ScrollView", // Android container
      '//android.widget.TextView[@text="Defense"]', // Android target
      "//XCUIElementTypeScrollView", // iOS container
      '//XCUIElementTypeStaticText[@name="Defense"]', // iOS target
      20, // max scroll attempts
      "center"
    );

    await Actions.scrollVerticallyUntilVisible(
      "//android.widget.ScrollView", // Android container
      '//android.widget.TextView[@text="Physical"]', // Android target
      "//XCUIElementTypeScrollView", // iOS container
      '//XCUIElementTypeStaticText[@name="Physical"]', // iOS target
      20, // max scroll attempts
      "center"
    );

    await Actions.scrollVerticallyUntilVisible(
      "//android.widget.ScrollView", // Android container
      '//android.widget.TextView[@text="Discipline"]', // Android target
      "//XCUIElementTypeScrollView", // iOS container
      '//XCUIElementTypeStaticText[@name="Discipline"]', // iOS target
      20, // max scroll attempts
      "center"
    );
  });
});
