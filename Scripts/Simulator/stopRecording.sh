#!/bin/bash
set +e  # don't fail the entire pipeline if something here goes wrong

unset -v PLATFORM
unset -v ANDROID_HOME
unset -v OUTPUT_PATH

while getopts "h:o:p:" option; do
   case "${option}" in
      p) PLATFORM=${OPTARG} ;;
      h) ANDROID_HOME=${OPTARG} ;;
      o) OUTPUT_PATH=${OPTARG} ;;
      *) echo "Error: Invalid option" >&2; exit 1 ;;
   esac
done

shift $((OPTIND-1))

if [[ -z "$PLATFORM" ]]; then
  echo '❌ Missing required -p PLATFORM argument' >&2
  exit 1
fi

mkdir -p "$OUTPUT_PATH"

if [[ "$PLATFORM" == "iOS" ]]; then
  echo "🛑 Stopping iOS screen recording..."

  # Check if a simulator is booted
  if ! xcrun simctl list devices booted | grep -q "Booted"; then
    echo "⚠️ No booted iOS simulator found — skipping stopRecording."
  else
    # Try to stop any ongoing recording
    echo "🔹 Attempting to stop iOS recording..."
    killall -SIGINT simctl || echo "ℹ️ No active simctl process found."
  fi

  # If recording was already saved by startRecording.sh, check for local file
  if ls "$OUTPUT_PATH"/*.mp4 >/dev/null 2>&1; then
    echo "🎥 Found existing iOS recording(s) in $OUTPUT_PATH"
  else
    echo "⚠️ No iOS recording found — simulator may have shut down before save."
  fi

else
  echo "🛑 Stopping Android screen recording..."

  if [[ -z "$ANDROID_HOME" || -z "$OUTPUT_PATH" ]]; then
    echo '❌ Missing Android Home (-h) or output path (-o)' >&2
    exit 1
  fi

  # Check if any emulator/device is still connected
  if ! "$ANDROID_HOME/platform-tools/adb" devices | grep -q "device$"; then
    echo "⚠️ No Android emulator/device found — skipping video pull."
  else
    echo "🔹 Attempting to stop Android screenrecord process..."
    "$ANDROID_HOME/platform-tools/adb" shell "killall -INT screenrecord" >/dev/null 2>&1 || \
      echo "ℹ️ No active screenrecord process found on device."

    sleep 5
    echo "📥 Pulling recording from device to $OUTPUT_PATH/ui_tests.mp4..."
    "$ANDROID_HOME/platform-tools/adb" pull "/sdcard/ui_tests.mp4" "$OUTPUT_PATH/ui_tests.mp4" >/dev/null 2>&1 || \
      echo "⚠️ No remote recording found to pull from /sdcard/ui_tests.mp4"
  fi

  # Check if recording exists locally
  if ls "$OUTPUT_PATH"/*.mp4 >/dev/null 2>&1; then
    echo "🎥 Found Android recording(s) in $OUTPUT_PATH"
  else
    echo "⚠️ No Android recording saved — emulator might have shut down too early."
  fi
fi

echo "✅ stopRecording.sh completed gracefully"
exit 0
