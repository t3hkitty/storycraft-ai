#!/bin/bash
# deploy_storyteller_suite.sh
# Deployment script for compiling and rsyncing Storyteller AI Suite
# to remote VPS and WebDAV/Rclone storage

echo "(=^･ω･^=) Initiating Storyteller Suite Deployment..."

# Strict error handling
set -e

BUILD_DIR="./dist"
REMOTE_VPS="ocpkit:/var/www/anymd.artkitty.net/html/storyteller/"
RCLONE_TARGET="meow_cloud:backup/storyteller_suite"

echo "✨ Step 1: Compiling production TypeScript React bundle..."
npm run build --workspace=@lorik/storyteller-ai-suite

echo "🚀 Step 2: Rsyncing compiled assets to remote OCI VPS..."
rsync -avz --delete -e "ssh -i ~/.ssh/id_ed25519_ocpkit" $BUILD_DIR/ $REMOTE_VPS

echo "☁️ Step 3: Syncing raw Markdown and YAML templates to WebDAV via Rclone..."
rclone sync ./content/ $RCLONE_TARGET --progress

echo "🎀 Deployment Complete! Lore compiler is live with maximum plumpitude! 🎀"
