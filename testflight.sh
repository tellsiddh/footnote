#!/usr/bin/env bash
# Archive the iOS app and upload it to App Store Connect for TestFlight. Run from the repo root.
set -euo pipefail
cd "$(dirname "$0")"
[[ -x /opt/homebrew/bin/node ]] && export PATH="/opt/homebrew/bin:$PATH"
set -a && . ./.env && set +a
: "${ASC_KEY_ID:?set ASC_KEY_ID in .env (App Store Connect API key)}"
: "${ASC_ISSUER_ID:?set ASC_ISSUER_ID in .env}"
: "${ASC_KEY_DIR:?set ASC_KEY_DIR in .env, the folder holding AuthKey_<ASC_KEY_ID>.p8}"
node build.js --no-images
cd mobile
npm ci && npm run build && npx cap sync ios
build=$(date -u +%Y%m%d%H%M)
rm -rf ios/App/build/App.xcarchive ios/App/build/export
# Signing uses the Apple ID in Xcode; the API key only uploads.
xcodebuild -quiet -project ios/App/App.xcodeproj -scheme App -configuration Release -destination generic/platform=iOS \
  -archivePath ios/App/build/App.xcarchive -allowProvisioningUpdates CURRENT_PROJECT_VERSION="$build" archive
xcodebuild -quiet -exportArchive -archivePath ios/App/build/App.xcarchive -exportPath ios/App/build/export \
  -exportOptionsPlist ios/ExportOptions.plist -allowProvisioningUpdates
API_PRIVATE_KEYS_DIR="${ASC_KEY_DIR/#\~/$HOME}" xcrun altool --upload-app -t ios -f ios/App/build/export/App.ipa \
  --apiKey "$ASC_KEY_ID" --apiIssuer "$ASC_ISSUER_ID"
echo "Uploaded build $build. It shows in App Store Connect > TestFlight after processing."
