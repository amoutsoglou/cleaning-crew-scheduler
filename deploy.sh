#!/usr/bin/env sh
# Deploys the site and the security rules to your Firebase project.
set -e
cd "$(dirname "$0")"
command -v node >/dev/null || { echo "Node.js is required: https://nodejs.org"; exit 1; }
if [ ! -f .firebaserc ]; then npx -y firebase-tools login; npx -y firebase-tools use --add; fi
npx -y firebase-tools deploy --only hosting,firestore:rules
