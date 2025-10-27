#!/bin/bash

echo "⏳ Waiting for emulator to boot..."
adb wait-for-device

boot_completed=""
while [ "$boot_completed" != "1" ]; do
  boot_completed=$(adb shell getprop sys.boot_completed | tr -d '\r')
  sleep 1
done

echo "✅ Emulator booted, running WDIO tests..."
npx wdio run wdio.android.conf.js