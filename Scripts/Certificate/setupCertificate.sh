#!/bin/bash
set -e

# Paths
APP_PATH="$APPIUM_SOURCE_DIR/appium-template/app"
CERTIFICATE_PATH="$APPIUM_SOURCE_DIR/appium-template/Wiremock"
SCRIPT_PATH="$APPIUM_SOURCE_DIR/appium-template/Scripts/Certificate"

# Generate certificate
bash "$SCRIPT_PATH/generateCertificate.sh" -o "$CERTIFICATE_PATH"

# Install certificate into the Android app
RAW_RES_DIR="$APP_PATH/src/debug/res/raw"

# Create the raw folder if it doesn't exist
mkdir -p "$RAW_RES_DIR"

# Copy the generated certificate
cp "$CERTIFICATE_PATH/wiremock.pem" "$RAW_RES_DIR/wiremock.pem"

echo "Certificate installed successfully at $RAW_RES_DIR/wiremock.pem"
