#!/bin/bash

# Exit immediately if any command fails
set -e

echo "Bulding the app..."
npm run build

echo "Deploying to S3..."
aws s3 sync ./build s3://$BUCKET_NAME --delete

echo "Deployment complete!"
