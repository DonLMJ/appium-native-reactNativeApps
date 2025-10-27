import Actions from "../../utils/actions";
import Platform from "../../utils/platform";
import Assertions from "../../utils/assertions";

describe("Latest screen tests", () => {
  before(async () => {
    await Actions.clickByLocator(
      '//android.view.View[@resource-id="TAB_Latest_BottomNavBar"]',
      "~TAB_Latest_BottomNavBar"
    );

    await Platform.getElement(
      '//android.widget.TextView[@resource-id="TXT_ContentCardHeading_Content" and @text="Hero"]',
      "~Hero",
      300000
    );

    console.log("✅ Warm-up complete, app is ready");
  });

  it(`should see the premier league logo correctly (${Platform.getDetails()})`, async () => {
    //Assert Header, cant run this test in android as I dont see the image, ask them what it is?
    const PLlogo = await Platform.getElement(
      'android=new UiSelector().resourceId("plLogoHeadline")',
      '//XCUIElementTypeImage[@name="plLogoHeadline"]' //ios use class xpath if id not present
    );

    await Assertions.expectDisplayed(PLlogo);
  });

  it(`should see the copilot button correctly (${Platform.getDetails()})`, async () => {
    //Assert Header
    const copilotButton = await Platform.getElement(
      'android=new UiSelector().className("androidx.compose.ui.platform.ComposeView").instance(0)' +
        '.childSelector(new UiSelector().className("android.view.View")' +
        '.childSelector(new UiSelector().className("android.view.View")' +
        '.childSelector(new UiSelector().className("android.view.View")' +
        '.childSelector(new UiSelector().className("android.widget.Button")))))',
      '//XCUIElementTypeButton[@name="copilotNavigationHeader"]' //use class xpath if id not present
    );

    await Assertions.expectDisplayed(copilotButton);
  });

  it(`should see stories from the top carousel correctly (${Platform.getDetails()})`, async () => {
    await driver.pause(5000); //takes long time to load stories
    //Assert Header
    // const header = await Platform.getElement(
    //   'android=new UiSelector().resourceId("LBL_WidgetLabel_All")',
    //   '//XCUIElementTypeStaticText[@label="Test Daily Recap stories"]' //use class xpath if id not present
    // );

    // await Assertions.expectDisplayed(header);
    // //await Assertions.extractText(header, "Test Daily Recap stories");
    // await Assertions.extractText(
    //   header,
    //   driver.isAndroid
    //     ? "Rail F - Looking out Action"
    //     : "Test Daily Recap stories"
    // );

    //stories from first collection
    const stories = await Platform.getElements(
      'android=new UiSelector().resourceId("com.pulselive.test.premierleague.dev:id/blaze_widgetsListRV").instance(0)' +
        '.childSelector(new UiSelector().resourceId("com.pulselive.test.premierleague.dev:id/blaze_widget_itemRoot"))',
      "-ios class chain:**/XCUIElementTypeCollectionView[1]/XCUIElementTypeCell"
    );

    Assertions.expectNumberOfElements(stories, 5); //assert 5 stories visible

    //scroll first stories collection and assert text of a story
    // Get the first list in android and second list in ios
    // const firstScrollableOfStories = await Platform.getScrollable(
    //   '//androidx.recyclerview.widget.RecyclerView[@resource-id="com.pulselive.test.premierleague.dev:id/blaze_widgetsListRV"]',
    //   "//XCUIElementTypeCollectionView",
    //   0, // Android → pick first scrollable
    //   0 // iOS → pick first scrollable
    // );

    // // Scroll horizontally in Android RecyclerView or swipe in iOS CollectionView
    // const targetStory = await Actions.scrollHorizonallyUntilText(
    //   "Kerkez MS", // text to find
    //   firstScrollableOfStories // parent list element
    // );

    // await Assertions.expectDisplayed(targetStory);

    await Actions.scrollHorizontallyUntilVisible(
      '//androidx.recyclerview.widget.RecyclerView[@resource-id="com.pulselive.test.premierleague.dev:id/blaze_widgetsListRV"]', // Android not used
      '//android.widget.TextView[@resource-id="com.pulselive.test.premierleague.dev:id/blaze_widget_item_title" and @text="Kerkez MS"]', // Android not used
      "//XCUIElementTypeCollectionView",
      '//XCUIElementTypeStaticText[@name="Kerkez MS"]', // the button at the end of the horizontal list
      "right", // direction
      4 // max scrolls
    );
  });

  it(`should see the hero widget correctly (${Platform.getDetails()})`, async () => {
    // await Actions.scrollVerticallyUntilVisible(
    //   "//androidx.compose.ui.platform.ComposeView/android.view.View/android.view.View/android.view.View[1]", // Android container no need, only if you are having problem with target!
    //   '//android.widget.TextView[@resource-id="TXT_ContentCardHeading_Content" and @text="Topic Live Blog WSC test"]', // Android target
    //   "//XCUIElementTypeScrollView", // iOS container
    //   "~Topic Live Blog WSC test", // iOS target
    //   20,
    //   "top" // "top" | "center"
    // );

    //Assert widget title
    const titleLocator = await Platform.getElement(
      '//android.widget.TextView[@resource-id="TXT_ContentCardHeading_Content" and @text="Hero"]',
      "~Hero"
    );

    await Assertions.expectDisplayed(titleLocator);
    await Assertions.extractText(titleLocator, "Hero");

    //Assert See All button is visible
    const buttonLocator = await Platform.getElement(
      '//android.widget.TextView[@resource-id="TXT_ContentCardHeading_Content" and @text="Hero"]/../android.view.View/android.widget.Button',
      '(//XCUIElementTypeButton[@name="See all"])[1]' //XPATH WITH FOLLOWING SIBLINGS
    );

    await Assertions.expectDisplayed(buttonLocator);

    //Assert See All button text is visible
    const buttonTextLocator = await Platform.getElement(
      '//android.widget.TextView[@resource-id="TXT_ContentCardHeading_Content" and @text="Hero"]/../android.view.View/android.widget.TextView[@text="See all"]',
      '(//XCUIElementTypeStaticText[@name="See all"])[1]' //XPATH WITH FOLLOWING SIBLINGS
    );

    //Missing chevron inside button in android!!

    await Assertions.expectDisplayed(buttonTextLocator);
    await Assertions.extractText(buttonTextLocator, "See all");

    //Assert See All button chevron is visible
    // const buttonChevronLocator = await Platform.getElement(
    //   '//android.widget.TextView[@text="See all"]/../android.widget.Button',
    //   '//XCUIElementTypeStaticText[@name="Topic Live Blog WSC test"]/following-sibling::XCUIElementTypeButton[@label="See all"]/XCUIElementTypeImage' //XPATH WITH FOLLOWING SIBLINGS
    // );

    //Missing chevron inside button in android!!
    //await Assertions.expectDisplayed(buttonChevronLocator);

    //Assert live text indicator presence
    const liveLocator = await Platform.getElement(
      '//android.widget.TextView[@text="Live"]',
      "~Live" //XPATH WITH CLOSEST PRE SIBILING IN THE TREE
    );

    await Assertions.expectDisplayed(liveLocator);
    await Assertions.extractText(liveLocator, "Live");

    //Assert description
    const descriptionLocator = await Platform.getElement(
      '//android.widget.TextView[@resource-id="TXT_ContentCardHeading_Content" and @text="MW 7 - Day 4 - Tuesday"]',
      `~MW 7 - Day 4 - Tuesday`
    );

    await Assertions.expectDisplayed(descriptionLocator);
    await Assertions.extractText(descriptionLocator, "MW 7 - Day 4 - Tuesday");

    //missing number of posts in android!!!
  });

  it(`should see the image promo correctly (${Platform.getDetails()})`, async () => {
    await Actions.scrollVerticallyUntilVisible(
      "//androidx.compose.ui.platform.ComposeView", // Android container
      '//android.view.View[@resource-id="IMG_PromoImage"]', // Android target
      "//XCUIElementTypeScrollView", // iOS container
      "~plExternalLink", // iOS target
      20, // max scroll attempts
      "top"
    );

    //Assert image presence
    const imageSelector = await Platform.getElement(
      '//android.view.View[@resource-id="IMG_PromoImage"]',
      '//XCUIElementTypeImage[@name="plExternalLink"]/following-sibling::XCUIElementTypeImage'
    );

    await Assertions.expectDisplayed(imageSelector);

    await Actions.scrollVerticallyToTop(
      "//androidx.compose.ui.platform.ComposeView", // Android container
      'android=new UiSelector().resourceId("com.pulselive.test.premierleague.dev:id/blaze_widgetsListRV").instance(0)', // Android target
      "//XCUIElementTypeScrollView", // iOS container
      "//XCUIElementTypeCollectionView", // iOS target
      20 // max scroll attempts
    );
  });

  it(`should see the Features widget correctly (${Platform.getDetails()})`, async () => {
    await Actions.scrollVerticallyUntilVisible(
      "//androidx.compose.ui.platform.ComposeView", // Android container
      '//android.widget.TextView[@resource-id="LBL_WidgetLabel_All"]', // Android target
      "//XCUIElementTypeScrollView", // iOS container
      "~Features", // iOS target
      20, // max scroll attempts
      "top"
    );

    //Assert hero title
    const titleLocator = await Platform.getElement(
      '//android.widget.TextView[@resource-id="LBL_WidgetLabel_All"]',
      "~Features"
    );

    await Assertions.expectDisplayed(titleLocator);
    await Assertions.extractText(titleLocator, "Features");

    //Assert See All button is visible
    const button = await Platform.getElement(
      'android=new UiSelector().text("See all")',
      '//XCUIElementTypeStaticText[@name="Features"]/following-sibling::XCUIElementTypeButton[@name="See all"]'
    );

    await Assertions.expectDisplayed(button);

    //Assert first article image presence
    const articleImgLocator = await Platform.getElement(
      '(//android.view.View[@resource-id="IMG_ContentCardThumbnail_Content"])[1]',
      `//XCUIElementTypeStaticText[@name="Features"]/following-sibling::XCUIElementTypeImage`
    );

    await Assertions.expectDisplayed(articleImgLocator);

    //Assert first article title presence
    const articleTitleLocator = await Platform.getElement(
      '(//android.view.View[@resource-id="IMG_ContentCardThumbnail_Content"])[1]/following-sibling::android.widget.TextView',
      `//XCUIElementTypeStaticText[@name="Features"]/following-sibling::XCUIElementTypeStaticText`
    );

    await Assertions.expectDisplayed(articleTitleLocator);
    await Assertions.extractText(
      articleTitleLocator,
      "Article Test with Embedded Video"
    );

    //Assert second article image presence
    const articleTwoImgLocator = await Platform.getElement(
      '(//android.view.View[@resource-id="IMG_ContentCardThumbnail_Content"])[2]',
      `//XCUIElementTypeStaticText[@name="Features"]/following-sibling::XCUIElementTypeOther/XCUIElementTypeImage`
    );

    await Assertions.expectDisplayed(articleTwoImgLocator);

    //Assert second article title presence
    const articleTwoTitleLocator = await Platform.getElement(
      '//android.widget.TextView[@resource-id="LBL_WidgetLabel_All" and @text="Features"]/following-sibling::android.view.View[3]//android.widget.TextView[@resource-id="TXT_ContentCardHeading_Content"]', //!!! // means “any descendant at any depth”
      `//XCUIElementTypeStaticText[@name="Features"]/following-sibling::XCUIElementTypeOther/XCUIElementTypeStaticText[1]`
    );

    await Assertions.expectDisplayed(articleTwoTitleLocator);
    // await Assertions.extractText(
    //   articleTwoTitleLocator,
    //   "QA - All embeds (DO NOT EDIT OR DELETE)"
    // );

    //assert number of articles within widget
    const articles = await Platform.getElements(
      '//android.widget.TextView[@resource-id="LBL_WidgetLabel_All" and @text="Features"]/following-sibling::android.view.View//android.view.View[@resource-id="IMG_ContentCardThumbnail_Content"]',
      '//XCUIElementTypeStaticText[@name="Features"]/following-sibling::XCUIElementTypeOther/XCUIElementTypeImage'
    );

    //assert we have 4 secondary articles within widget
    Assertions.expectNumberOfElements(articles, 4);

    await Actions.scrollVerticallyToTop(
      "//androidx.compose.ui.platform.ComposeView", // Android container
      'android=new UiSelector().resourceId("com.pulselive.test.premierleague.dev:id/blaze_widgetsListRV").instance(0)', // Android target
      "//XCUIElementTypeScrollView", // iOS container
      "//XCUIElementTypeCollectionView", // iOS target
      20 // max scroll attempts
    );
  });

  it(`should see the table widget correctly (${Platform.getDetails()})`, async () => {
    await Actions.scrollVerticallyUntilVisible(
      "//androidx.compose.ui.platform.ComposeView", // Android container
      '//android.widget.TextView[@text="Premier League"]', // Android target
      "//XCUIElementTypeScrollView", // iOS container
      '(//XCUIElementTypeStaticText[@name="Premier League"])[1]', // iOS target
      30, // max scroll attempts
      "top"
    );

    //Assert hero title
    const titleLocator = await Platform.getElement(
      '//android.widget.TextView[@resource-id="LBL_WidgetLabel_All"]',
      '(//XCUIElementTypeStaticText[@name="Premier League"])[1]'
    );

    await Assertions.expectDisplayed(titleLocator);
    await Assertions.extractText(titleLocator, "Premier League");

    const posHeaderLocator = await Platform.getElement(
      'android=new UiSelector().resourceId("Pos")',
      `~Pos`
    );

    const teamHeaderLocator = await Platform.getElement(
      'android=new UiSelector().resourceId("LBL_Team_StandingsTable")',
      `~LBL_Team_StandingsTable`
    );

    const playedHeaderLocator = await Platform.getElement(
      'android=new UiSelector().resourceId("LBL_Played_StandingsTable")',
      "~LBL_Played_StandingsTable"
    );

    const wonHeaderLocator = await Platform.getElement(
      'android=new UiSelector().resourceId("LBL_Won_StandingsTable")',
      "~LBL_Won_StandingsTable"
    );

    const goalDiffHeaderLocator = await Platform.getElement(
      'android=new UiSelector().resourceId("LBL_GoalsDifference_StandingsTable")',
      "~LBL_GoalsDifference_StandingsTable"
    );

    // Assert headers are displayed
    await Assertions.expectDisplayed(posHeaderLocator);
    await Assertions.expectDisplayed(teamHeaderLocator);
    await Assertions.expectDisplayed(playedHeaderLocator);
    await Assertions.expectDisplayed(wonHeaderLocator);
    await Assertions.expectDisplayed(goalDiffHeaderLocator);

    const teamPositions = await Platform.getElements(
      'android=new UiSelector().resourceIdMatches(".*TXT_Position_StandingsTable_\\d+")',
      `-ios predicate string:name CONTAINS "TXT_Position_StandingsTable_"`
    );
    Assertions.expectNumberOfElements(teamPositions, 6);

    const teamNames = await Platform.getElements(
      'android=new UiSelector().resourceIdMatches(".*TXT_TeamName_All_\\d+")',
      `-ios predicate string:name CONTAINS "TXT_TeamName_All_"`
    );
    Assertions.expectNumberOfElements(teamNames, 6);

    const teamPlayed = await Platform.getElements(
      'android=new UiSelector().resourceIdMatches(".*TXT_Played_StandingsTable_\\d+")',
      `//XCUIElementTypeStaticText[@name="TXT_Played_StandingsTable_0"]`
    );
    Assertions.expectNumberOfElements(teamPlayed, 6);

    const teamWon = await Platform.getElements(
      'android=new UiSelector().resourceIdMatches(".*TXT_Won_StandingsTable_\\d+")',
      `//XCUIElementTypeStaticText[@name="TXT_Won_StandingsTable_1"]`
    );
    Assertions.expectNumberOfElements(teamWon, 6);

    const teamGoalDiff = await Platform.getElements(
      `android=new UiSelector().resourceIdMatches(".*TXT_GoalsDifference_StandingsTable_\\d+")`,
      `//XCUIElementTypeStaticText[@name="TXT_GoalsDifference_StandingsTable_2"]`
    );
    Assertions.expectNumberOfElements(teamGoalDiff, 6);
  });

  it(`should see profile widgets at the bottom correctly (${Platform.getDetails()})`, async () => {
    //Assert PL profile is displayed
    const PLprofile = await Platform.getElement(
      'android=new UiSelector().resourceId("plProfile")',
      '-ios class chain:**/XCUIElementTypeScrollView[1]/XCUIElementTypeOther/XCUIElementTypeOther/XCUIElementTypeButton[`label == "plProfileGradientRing, plProfile"`]'
    );

    await Assertions.expectDisplayed(PLprofile);

    //Assert PL companion widget is displayed
    const CPwidget = await Platform.getElement(
      'android=new UiSelector().resourceId("PL Companion")',
      '//XCUIElementTypeButton[@name="PL Companion"]'
    );

    await Assertions.expectDisplayed(CPwidget);

    //Assert PL companion widget has logo
    const CPlogo = await Platform.getElement(
      'android=new UiSelector().resourceId("ubCopilotLogo")',
      '//XCUIElementTypeButton[@name="PL Companion"]/XCUIElementTypeImage[@name="ubCopilotLogo"]'
    );

    await Assertions.expectDisplayed(CPlogo);

    //Assert PL companion widget has text

    const CPtext = await Platform.getElement(
      'android=new UiSelector().resourceId("PL Companion")',
      '//XCUIElementTypeButton[@name="PL Companion"]/XCUIElementTypeStaticText[@name="PL Companion"]'
    );

    await Assertions.expectDisplayed(CPtext);

    //Assert Following widget is displayed
    const FollowingWidget = await Platform.getElement(
      'android=new UiSelector().resourceId("PL Companion")',
      '//XCUIElementTypeButton[@name="Following"]'
    );

    await Assertions.expectDisplayed(FollowingWidget);

    //Assert Following widget has logo
    const FollowingLogo = await Platform.getElement(
      'android=new UiSelector().resourceId("ubCopilotLogo")',
      '//XCUIElementTypeButton[@name="Following"]/XCUIElementTypeImage[@name="ubFollowing"]'
    );

    await Assertions.expectDisplayed(FollowingLogo);

    //Assert Following widget has text

    const FollowingText = await Platform.getElement(
      'android=new UiSelector().resourceId("PL Companion")',
      '//XCUIElementTypeButton[@name="Following"]/XCUIElementTypeStaticText[@name="Following"]'
    );

    await Assertions.expectDisplayed(FollowingText);

    //Assert Matches widget is displayed
    const MatchesWidget = await Platform.getElement(
      'android=new UiSelector().resourceId("PL Companion")',
      '//XCUIElementTypeButton[@name="Matches"]'
    );

    await Assertions.expectDisplayed(MatchesWidget);

    //Assert Following widget has logo
    const MatchesLogo = await Platform.getElement(
      'android=new UiSelector().resourceId("ubCopilotLogo")',
      '//XCUIElementTypeButton[@name="Matches"]/XCUIElementTypeImage[@name="ubMatches"]'
    );

    await Assertions.expectDisplayed(MatchesLogo);

    //Assert Following widget has text

    const MatchesText = await Platform.getElement(
      'android=new UiSelector().resourceId("PL Companion")',
      '//XCUIElementTypeButton[@name="Matches"]/XCUIElementTypeStaticText[@name="Matches"]'
    );

    await Assertions.expectDisplayed(MatchesText);

    await Actions.scrollHorizontallyUntilVisible(
      null, // Android not used
      null, // Android not used
      '//XCUIElementTypeButton[@name="plProfileGradientRing, plProfile"]/../../XCUIElementTypeScrollView',
      '//XCUIElementTypeButton[@name="myPL Settings"]', // the button at the end of the horizontal list
      "right", // direction
      8 // max scrolls
    );
  });
});
