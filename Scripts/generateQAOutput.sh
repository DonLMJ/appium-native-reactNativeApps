#!/bin/bash

set -e

QA_OUTPUT="./QAOutput"
mkdir -p "$QA_OUTPUT"

# Ensure APPIUM_APPS_DIR exists
APPIUM_APPS_DIR="$APPIUM_SOURCE_DIR/appium-template/apps"
mkdir -p "$APPIUM_APPS_DIR"

if [[ "$BITRISE_PLATFORM" == "iOS" ]]; then
  echo "Detected iOS platform"

  if [ -d "$BITRISE_APP_DIR_PATH" ]; then
    echo "Copying $BITRISE_APP_DIR_PATH to $APPIUM_APPS_DIR"
    cp -R "$BITRISE_APP_DIR_PATH" "$APPIUM_APPS_DIR/"
  else
    echo "Error: iOS app not found at $BITRISE_APP_DIR_PATH"
    exit 1
  fi

else
  echo "Detected Android platform"

  if [ -f "$BITRISE_APK_PATH" ]; then
    echo "Copying $BITRISE_APK_PATH to $APPIUM_APPS_DIR"
    cp "$BITRISE_APK_PATH" "$APPIUM_APPS_DIR/"
  else
    echo "Error: Android APK not found at $BITRISE_APK_PATH"
    exit 1
  fi
fi

# Copy appium-template folders to QAOutput
APPIUM_TEMPLATE_DIR="$APPIUM_SOURCE_DIR/appium-template"

if [ -d "$APPIUM_TEMPLATE_DIR/test" ]; then
  echo "Copying $APPIUM_TEMPLATE_DIR/test to $QA_OUTPUT"
  cp -r "$APPIUM_TEMPLATE_DIR/test" "$QA_OUTPUT/"
else
  echo "Warning: test folder not found in appium-template"
fi

if [ -d "$APPIUM_TEMPLATE_DIR/Scripts" ]; then
  echo "Copying $APPIUM_TEMPLATE_DIR/Scripts to $QA_OUTPUT"
  cp -r "$APPIUM_TEMPLATE_DIR/Scripts" "$QA_OUTPUT/"
else
  echo "Warning: Scripts folder not found in appium-template"
fi

# Optional: copy Wiremock if it exists
if [ -d "$APPIUM_TEMPLATE_DIR/Wiremock" ]; then
  echo "Copying $APPIUM_TEMPLATE_DIR/Wiremock to $QA_OUTPUT"
  cp -r "$APPIUM_TEMPLATE_DIR/Wiremock" "$QA_OUTPUT/"
fi

# Zip QAOutput
zip -r "QAOutput.zip" "$QA_OUTPUT"
mv "QAOutput.zip" "$BITRISE_DEPLOY_DIR"

echo "QAOutput prepared successfully at $BITRISE_DEPLOY_DIR/QAOutput.zip"
exit 0
