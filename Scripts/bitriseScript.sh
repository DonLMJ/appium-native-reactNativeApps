#!/bin/bash
export APPIUM_NPM_TOKEN="${APPIUM_NPM_TOKEN}"
set -e
unset -v APP_PATH

echo "🔹 Current directory: $(pwd)"
cd "$BITRISE_APPIUM_REPO"
mkdir -p apps
echo "📂 apps folder created or exists"

if [[ "$BITRISE_PLATFORM" == "iOS" ]]; then
  echo "Detected iOS platform ✅"

  # Ensure app path exists
  if [[ -z "$BITRISE_APP_DIR_PATH" || ! -e "$BITRISE_APP_DIR_PATH" ]]; then
    echo "❌ Error: BITRISE_APP_DIR_PATH not found or empty"
    exit 1
  fi

  cp -R "$BITRISE_APP_DIR_PATH" apps/
  TARGET_APP_NAME="${APPIUM_APP_NAME:-PL}"  # defaults to 'PL' if not set
  mv "apps/$(basename "$BITRISE_APP_DIR_PATH")" "apps/${TARGET_APP_NAME}.app"
  APP_PATH="apps/${TARGET_APP_NAME}.app"


else
  echo "Detected Android platform 🤖"

  if [[ -z "$BITRISE_APK_PATH" || ! -e "$BITRISE_APK_PATH" ]]; then
    echo "❌ Error: BITRISE_APK_PATH not found or empty"
    exit 1
  fi

  cp "$BITRISE_APK_PATH" apps/
  TARGET_APP_NAME="${APPIUM_APP_NAME:-PL}"  # defaults to 'PL' if not set
  mv "apps/$(basename "$BITRISE_APK_PATH")" "apps/${TARGET_APP_NAME}.apk"
  APP_PATH="apps/${TARGET_APP_NAME}.apk"

  echo "📦 App directory content after rename:"
  ls -la apps

  # Android diagnostics
  echo "📱 Connected Android devices/emulators:"
  "$ANDROID_HOME/platform-tools/adb" devices

  # let Appium handle installing the android app
  # echo "Installing Android app from: $APP_PATH"
  # bash Scripts/Simulator/installApp.sh -i "$APP_PATH" -p "$BITRISE_PLATFORM" -h "$ANDROID_HOME"
fi

# Configure npm auth
echo "🔐 Configuring npm auth"
echo "registry=https://registry.npmjs.org/" > ~/.npmrc
echo "//artifactory.pulselive.io/artifactory/api/npm/npm/:_authToken=${APPIUM_NPM_TOKEN}" >> ~/.npmrc

echo "Verifying npm auth"
npm whoami --registry=https://artifactory.pulselive.io/artifactory/api/npm/npm/ || echo "⚠️ npm whoami failed"

# Install dependencies
echo "Installing npm dependencies..."
npm ci

if [[ "$BITRISE_PLATFORM" == "iOS" ]]; then

  echo "=== List appium drivers ==="
  npx appium driver list

  # Simulator diagnostics
  echo "🖥 Available simulators:"
  xcrun simctl list devices
  echo "🔹 Booted simulators:"
  xcrun simctl list devices | grep "(Booted)" || echo "⚠️ None currently booted"

  echo "📦 App directory content after rename:"
  ls -la apps

  # Boot simulator (wait until fully booted)
  echo "🚀 Ensuring simulator is fully booted with working UI..."
  echo "BITRISE_IOS_DEVICE_NAME=${BITRISE_IOS_DEVICE_NAME}"
  echo "BITRISE_IOS_PLATFORM_VERSION=${BITRISE_IOS_PLATFORM_VERSION}"
  echo "DEVICE_UDID=${DEVICE_UDID}"

  # if ! xcrun simctl list devices | grep -q "$DEVICE_UDID"; then
  # echo "❌ Simulator UDID not found in list!"
  # xcrun simctl list devices
  # exit 1
  # fi

  # # Boot only if not already running
  # if ! xcrun simctl list devices | grep "$DEVICE_UDID" | grep -q "(Booted)"; then
  #   echo "🔹 Booting simulator..."
  #   xcrun simctl boot "$DEVICE_UDID" || true
  #   xcrun simctl bootstatus "$DEVICE_UDID" -b
  # else
  #   echo "✅ Simulator already booted."
  # fi

  # Make sure the Simulator UI is open

  xcrun simctl bootstatus "$DEVICE_UDID" -b
  open -Fn /Applications/Xcode.app/Contents/Developer/Applications/Simulator.app
  sleep 40

  # Warm up app
  echo "🔥 Warming up com.pulselive.debug.pl25..."
  xcrun simctl launch "$DEVICE_UDID" com.pulselive.debug.pl25 || true
  sleep 95
  xcrun simctl terminate "$DEVICE_UDID" com.pulselive.debug.pl25 || true
  echo "✅ Warm-up done, starting Appium..."
  # open -a Simulator

  # echo "🎬 Simulator UI is ready for Appium tests"


  # xcrun simctl bootstatus "${BITRISE_IOS_DEVICE_NAME}" -b
  # sleep 30
  # xcrun simctl list devices | grep "(Booted)"

  # Start Appium in background
  echo "🟢 Starting Appium server..."
  npx appium --port 4723 --relaxed-security &
  APP_PID=$!

  # Wait until Appium is ready
  echo "⏳ Waiting for Appium to be ready..."
  until nc -z 127.0.0.1 4723; do
    sleep 1
  done
  echo "✅ Appium is ready"

else

  echo "🔧 Forcing stable UiAutomator2 driver version..."
  npx appium driver uninstall uiautomator2 || true
  npx appium driver install uiautomator2@3.7.1

  echo "=== List appium drivers ==="
  npx appium driver list

  echo "=== Available Android Virtual Devices (AVDs) ==="
  avdmanager list device

  echo ""
  echo "=== Available Android SDK System Images / Runtimes ==="
  sdkmanager --list | grep "system-images;" || true

  echo ""
  echo "=== Connected Android devices ==="
  adb devices -l || true

  echo ""
  echo "=== Booted emulator Android version ==="
  adb -s emulator-5554 shell getprop ro.build.version.release || true
  adb -s emulator-5554 shell getprop ro.product.model || true

  LOGCAT_PATH="$BITRISE_DEPLOY_DIR/logcat.txt"
  adb logcat -c
  adb logcat -v time | grep com.pulselive.test.premierleague.dev > "$LOGCAT_PATH" &
  LOGCAT_PID=$!
  echo "📄 Capturing logcat at $LOGCAT_PATH"

  adb wait-for-device
  sleep 10  # give device/emulator time to stabilize


  # Start Appium in background
  echo "🟢 Starting Appium server..."
  npx appium --port 4723 --relaxed-security &
  APP_PID=$!

 # Wait until Appium is ready
until curl -s http://127.0.0.1:4723/wd/hub/status >/dev/null; do
  sleep 1
done
echo "✅ Appium is ready"

fi


# Start recording
echo "Starting screen recording..."
if [[ $BITRISE_PLATFORM == "iOS" ]]; then
  bash Scripts/Simulator/startRecording.sh -o "$BITRISE_DEPLOY_DIR" -p "$BITRISE_PLATFORM"
else
  bash Scripts/Simulator/startRecording.sh -o "$BITRISE_DEPLOY_DIR" -p "$BITRISE_PLATFORM" -h "$ANDROID_HOME"
fi


# run tests without breaking the script
set +e
npx wdio run "$WDIO_CONF_NAME"
WDIO_EXIT_CODE=$?
set -e

# Stop recording
echo "Stopping screen recording..."
if [[ $BITRISE_PLATFORM == "iOS" ]]; then
  bash Scripts/Simulator/stopRecording.sh -o "$BITRISE_DEPLOY_DIR" -p "$BITRISE_PLATFORM"
else
  bash Scripts/Simulator/stopRecording.sh -o "$BITRISE_DEPLOY_DIR" -p "$BITRISE_PLATFORM" -h "$ANDROID_HOME"
  echo "Stopping adb logcat..."
  pkill -f "adb logcat" || true
fi

echo "Stopping Appium..."
kill $APP_PID || true

# Generate Allure report
echo "Generating Allure report..."
npx allure generate allure-results --clean -o allure-report
echo "✅ Script completed successfully"

# Exit the script with WDIO’s exit code
exit $WDIO_EXIT_CODE