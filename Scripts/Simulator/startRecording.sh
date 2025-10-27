#!/bin/bash

unset -v PLATFORM
unset -v ANDROID_HOME
unset -v OUTPUT_PATH

while getopts "h:o:p": option; do
   case "${option}" in
      p)
         PLATFORM=${OPTARG}
         ;;
      h)
         ANDROID_HOME=${OPTARG}
         ;;
      o)
         OUTPUT_PATH=${OPTARG}
         ;;
      *) # Invalid option
         echo "Error: Invalid option" >&2
         exit 1
   esac
done

shift $((OPTIND-1))

if [[ -z "$PLATFORM" ]] || [[ -z "$OUTPUT_PATH" ]]; then
    echo 'Missing platform -p or output path -o' >&2
    exit 1
fi


if [[ $PLATFORM == "iOS" ]]
then
    # Start recording
    xcrun simctl io booted recordVideo --codec=h264 -f "$OUTPUT_PATH/ui_tests.mp4" &
else
    if [[ -z "$ANDROID_HOME" ]]
    then
        echo 'Missing Android Home -h' >&2
        exit 1
    fi
    
    # Start Screen Recording
    $ANDROID_HOME/platform-tools/adb shell "screenrecord /sdcard/ui_tests.mp4 --verbose" &> "$OUTPUT_PATH/logs.txt" & disown
fi

retVal=$?
exit $retVal