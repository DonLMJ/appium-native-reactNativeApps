#!/bin/bash
set -e
unset APP_DIR_PATH PLATFORM ANDROID_HOME

timestamp() { date +"%Y-%m-%d %H:%M:%S"; }

while getopts "i:p:h:" option; do
   case "${option}" in
      i) APP_DIR_PATH=${OPTARG} ;;
      p) PLATFORM=${OPTARG} ;;
      h) ANDROID_HOME=${OPTARG} ;;
      *) echo "❌ $(timestamp) Error: Invalid option" >&2; exit 1 ;;
   esac
done

shift $((OPTIND-1))

if [[ -z "$APP_DIR_PATH" ]] || [[ -z "$PLATFORM" ]]; then
  echo "❌ $(timestamp) Missing app path (-i) or platform (-p)" >&2
  exit 1
fi

if [[ "$PLATFORM" == "iOS" ]]; then
  echo "📱 $(timestamp) Installing app to iOS simulator..."

  BOOTED_SIM=$(xcrun simctl list devices | grep "(Booted)" | head -n1)
  if [[ -z "$BOOTED_SIM" ]]; then
    echo "❌ $(timestamp) No simulator currently booted!"
    exit 1
  fi
  echo "🔹 Booted simulator: $BOOTED_SIM"

  # Close Settings if open
  xcrun simctl terminate booted com.apple.Preferences || true

  # Wait for simulator
  ATTEMPTS=0
  MAX_ATTEMPTS=10
  until xcrun simctl getenv booted HOME &>/dev/null; do
    sleep 2
    ((ATTEMPTS++))
    if [[ $ATTEMPTS -ge $MAX_ATTEMPTS ]]; then
      echo "⚠️ $(timestamp) Simulator not ready after $MAX_ATTEMPTS attempts"
      exit 1
    fi
  done

  # Install app
  xcrun simctl install booted "$APP_DIR_PATH"
  echo "✅ $(timestamp) App installed successfully."

else
  # Android install
  if [[ -z "$ANDROID_HOME" ]]; then
    echo "❌ $(timestamp) Missing Android Home (-h)" >&2
    exit 1
  fi
  "$ANDROID_HOME/platform-tools/adb" install "$APP_DIR_PATH"
  echo "✅ $(timestamp) APK installed successfully."
fi
