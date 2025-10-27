#!/bin/bash

unset -v CERTIFICATE_PATH
unset -v PLATFORM

while getopts "i:p": option; do
   case "${option}" in
      i)
         CERTIFICATE_PATH=${OPTARG}
         ;;
      p)
         PLATFORM=${OPTARG}
         ;;
      *) # Invalid option
         echo "Error: Invalid option" >&2
         exit 1
   esac
done

shift $((OPTIND-1))

if [[ -z "$CERTIFICATE_PATH" ]] || [[ -z "$PLATFORM" ]]
then
  echo 'Missing certificate path -i or platform -p' >&2
  exit 1
fi

if [ $PLATFORM == "iOS" ]
then
    # Add certificate to the iOS simulator
    echo "Adding certificate to iOS simulator..."
    xcrun simctl keychain booted add-root-cert "$CERTIFICATE_PATH/wiremock.pem"
else
    # Add certificate to app build
    OUTPUT_DIR="../app/src/debug/res/raw"
    OUTPUT_FILE="$OUTPUT_DIR/wiremock.pem"
    if [[ ! -d $OUTPUT_DIR ]]
    then
      echo "Creating Dir: $OUTPUT_DIR"
      mkdir "$OUTPUT_DIR"
    elif [[ -d $OUTPUT_FILE ]]
    then
      echo "Deleting existing: $OUTPUT_FILE"
      rm "$OUTPUT_FILE"
    fi

    echo "Copying $CERTIFICATE_PATH/wiremock.pem to $OUTPUT_FILE"
    cp "$CERTIFICATE_PATH/wiremock.pem" "$OUTPUT_FILE"
fi

retVal=$?
exit $retVal