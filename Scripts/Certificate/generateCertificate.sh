#!/bin/bash

unset -v OUTPUT_DIR
while getopts "o:" option; do
   case "${option}" in
      o)
         OUTPUT_DIR=${OPTARG}
         ;;
      *) # Invalid option
         echo "Error: Invalid option" >&2
         exit 1
   esac
done

shift $((OPTIND-1))
if [[ -z "$OUTPUT_DIR" ]]
then
    echo 'Missing output directory -o' >&2
    exit 1
fi

if [[ ! -d $OUTPUT_DIR ]]
then
  echo "Creating Dir: $OUTPUT_DIR"
  mkdir "$OUTPUT_DIR"
fi

OUTPUT_KEYSTORE="$OUTPUT_DIR/keystore.jks"
OUTPUT_CERTIFICATE="$OUTPUT_DIR/wiremock.pem"

addresses="DNS:localhost,IP:127.0.0.1,IP:10.0.2.2"
if [[ "$OSTYPE" =~ ^darwin ]]; then
  for ip in `ifconfig | grep "inet " | awk '{print $2}'`; do addresses+=",IP:$ip"; done
else
  for ip in `ip a | grep "inet " | awk '{print $2}'`; do addresses+=",IP:$ip"; done
fi

# Generate the key pair and store it in keystore
if [[ -f $OUTPUT_KEYSTORE ]]
then
  echo "Deleting existing: $OUTPUT_KEYSTORE"
  rm "$OUTPUT_KEYSTORE"
fi

keytool \
 -keystore "$OUTPUT_KEYSTORE" -storepass password -deststoretype pkcs12 \
 -genkeypair -keyalg RSA -alias mycert -validity 825 -keysize 2048 \
 -dname "CN=Pulselive" \
 -ext "SAN=$addresses" \
 -ext bc=ca:true

# Export the certificate to the specified output path
keytool -exportcert -alias mycert -file "$OUTPUT_CERTIFICATE" -rfc -keystore "$OUTPUT_KEYSTORE" -storepass password
retVal=$?
exit $retVal