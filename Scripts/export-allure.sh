#!/bin/bash
set -e

echo "Exporting Allure report..."

ALLURE_REPORT_SRC="$BITRISE_SOURCE_DIR/appium-template/allure-report"
ALLURE_ARTIFACT="$BITRISE_DEPLOY_DIR/allure-report.zip"

if [ -d "$ALLURE_REPORT_SRC" ]; then
  cd "$ALLURE_REPORT_SRC"
  zip -r "$ALLURE_ARTIFACT" ./*
  echo "✅ Allure report zipped and exported to $ALLURE_ARTIFACT"
else
  echo "⚠️ No allure-report folder found at $ALLURE_REPORT_SRC"
fi
