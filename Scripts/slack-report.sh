#!/bin/bash
set -e

# Install jq and unzip if not already available (Linux only)
if ! command -v jq >/dev/null 2>&1 || ! command -v unzip >/dev/null 2>&1; then
  if [[ "$OSTYPE" == "linux-gnu"* ]]; then
    echo "Installing jq and unzip..."
    apt-get update -y && apt-get install -y jq unzip
  else
    echo "Skipping package install — jq/unzip should already be available on macOS."
  fi
fi

ALLURE_ZIP="$BITRISE_DEPLOY_DIR/allure-report.zip"
TMP_DIR="$(mktemp -d)"

if [ ! -f "$ALLURE_ZIP" ]; then
  echo "❌ Allure report zip not found, skipping Slack notification."
  exit 0
fi

unzip -q "$ALLURE_ZIP" -d "$TMP_DIR"

SUITES_JSON="$TMP_DIR/data/suites.json"

if [ ! -f "$SUITES_JSON" ]; then
  echo "❌ suites.json not found in unzipped report, skipping Slack notification."
  exit 0
fi

TOTAL=$(jq '[.children[]?.children[]?] | length' "$SUITES_JSON")
PASSED=$(jq '[.children[]?.children[]? | select(.status=="passed")] | length' "$SUITES_JSON")
BROKEN=$(jq '[.children[]?.children[]? | select(.status=="broken")] | length' "$SUITES_JSON")
SKIPPED=$(jq '[.children[]?.children[]? | select(.status=="skipped")] | length' "$SUITES_JSON")
FAILED_TESTS=$(jq -r '
  [.children[]? as $parent | $parent.children[]? | select(.status=="broken") | "\($parent.name) - \(.name)"]
  | join(", ")
' "$SUITES_JSON")

echo "Total tests: $TOTAL"
echo "Passed: $PASSED"
echo "Broken: $BROKEN"
echo "Skipped: $SKIPPED"
echo "Failed tests: $FAILED_TESTS"

if [ -z "$FAILED_TESTS" ]; then FAILED_TESTS="None"; fi

COLOR="#36a64f"
if [ "$BROKEN" -gt 0 ]; then
  COLOR="#ff0000"
fi

ARTIFACT_URL="$BITRISE_BUILD_URL#?tab=artifacts"


# Determine Device field based on environment variables
if [ -n "$BITRISE_IOS_DEVICE_NAME" ] && [ -n "$BITRISE_IOS_PLATFORM_VERSION" ]; then
  DEVICE="$BITRISE_IOS_DEVICE_NAME - iOS $BITRISE_IOS_PLATFORM_VERSION"
elif [ -n "$BITRISE_ANDROID_DEVICE_NAME" ] && [ -n "$BITRISE_ANDROID_API_LEVEL" ]; then
  DEVICE="$BITRISE_ANDROID_DEVICE_NAME - Android $BITRISE_ANDROID_API_LEVEL"
else
  DEVICE="Unknown device"
fi

echo "Device: $DEVICE"

PAYLOAD=$(jq -n \
  --arg total "$TOTAL" \
  --arg passed "$PASSED" \
  --arg failed "$BROKEN" \
  --arg skipped "$SKIPPED" \
  --arg failedTests "$FAILED_TESTS" \
  --arg device "$DEVICE" \
  --arg color "$COLOR" \
  --arg link "$ARTIFACT_URL" \
  '{
    attachments: [
      {
        color: $color,
        title: "Appium Test Report",
        fields: [
          {title: "Total", value: $total, short: true},
          {title: "Passed", value: $passed, short: true},
          {title: "Failed", value: $failed, short: true},
          {title: "Skipped", value: $skipped, short: true},
          {title: "Failed Tests", value: $failedTests, short: false},
          {title: "Device", value: $device, short: false},
          {title: "Artifacts", value: $link, short: false}
        ]
      }
    ]
  }')

curl -X POST -H 'Content-type: application/json' \
     --data "$PAYLOAD" \
     "$SLACK_WEBHOOK_URL"

# Always exit 0 so Bitrise continues
exit 0
