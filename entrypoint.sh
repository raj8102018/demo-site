#!/bin/sh
set -e

echo "🚀 Starting Kriyzen Frontend with runtime configuration..."

# Function to find and replace placeholders
replace_placeholder() {
  placeholder=$1
  value=$2
  echo "🔧 Replacing $placeholder with $value"
  find /app/.next/ -type f -name "*.js" -exec sed -i "s|$placeholder|$value|g" {} \;
}

# Iterate over environment variables starting with NEXT_PUBLIC_
printenv | grep "^NEXT_PUBLIC_" | while IFS='=' read -r key value; do
  placeholder="__${key}__"
  echo "🔧 Processing environment variable: $key"
  replace_placeholder $placeholder $value
done

echo "✅ Environment variable replacement completed"
echo "🌐 Final configuration:"
echo "   - NEXT_PUBLIC_API_URL: $NEXT_PUBLIC_API_URL"
echo "   - NEXT_PUBLIC_APP_URL: $NEXT_PUBLIC_APP_URL"
echo "   - NEXT_PUBLIC_ENVIRONMENT: $NEXT_PUBLIC_ENVIRONMENT"

# Start the application
echo "🚀 Starting Next.js application..."
exec "$@"
