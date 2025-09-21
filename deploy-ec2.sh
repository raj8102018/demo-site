#!/bin/bash

# Frontend Deployment Script for AWS EC2
# This script builds and deploys the frontend to EC2

set -e

# Configuration
AWS_REGION="us-east-1"
EC2_INSTANCE_ID="YOUR_EC2_INSTANCE_ID"
EC2_USER="ubuntu"
KEY_PAIR_PATH="~/.ssh/your-key-pair.pem"
S3_BUCKET="productivitycompanionbucket"

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

echo -e "${GREEN}🚀 Starting Frontend Deployment to AWS EC2${NC}"

# Step 1: Build the application
echo -e "${YELLOW}📋 Step 1: Building the application...${NC}"
npm run build

# Step 2: Create production environment file
echo -e "${YELLOW}📋 Step 2: Creating production environment file...${NC}"
cat > .env.production << EOF
NEXT_PUBLIC_SUPABASE_URL=https://gpfkqklnivxctmlqbseb.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImdwZmtxa2xuaXZ4Y3RtbHFic2ViIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTU5MzgzMDUsImV4cCI6MjA3MTUxNDMwNX0.2f5ptl5Vizke9Dg7SzDIsu3f_p-Q6csA1MHOE97eLnM
NEXT_PUBLIC_API_BASE_URL=https://your-backend-domain.com/api/v1
EOF

# Step 3: Build Docker image
echo -e "${YELLOW}📋 Step 3: Building Docker image...${NC}"
docker build -f Dockerfile.production -t productivity-companion-frontend:latest .

# Step 4: Save Docker image as tar file
echo -e "${YELLOW}📋 Step 4: Saving Docker image...${NC}"
docker save productivity-companion-frontend:latest | gzip > productivity-companion-frontend.tar.gz

# Step 5: Upload to S3
echo -e "${YELLOW}📋 Step 5: Uploading to S3...${NC}"
aws s3 cp productivity-companion-frontend.tar.gz s3://$S3_BUCKET/frontend/

# Step 6: Deploy to EC2
echo -e "${YELLOW}📋 Step 6: Deploying to EC2...${NC}"
ssh -i $KEY_PAIR_PATH $EC2_USER@$EC2_INSTANCE_ID << 'EOF'
    # Update system
    sudo apt-get update
    
    # Install Docker if not installed
    if ! command -v docker &> /dev/null; then
        curl -fsSL https://get.docker.com -o get-docker.sh
        sudo sh get-docker.sh
        sudo usermod -aG docker ubuntu
    fi
    
    # Download and load Docker image
    aws s3 cp s3://productivitycompanionbucket/frontend/productivity-companion-frontend.tar.gz .
    gunzip -c productivity-companion-frontend.tar.gz | sudo docker load
    
    # Stop existing container
    sudo docker stop productivity-companion-frontend 2>/dev/null || true
    sudo docker rm productivity-companion-frontend 2>/dev/null || true
    
    # Run new container
    sudo docker run -d \
        --name productivity-companion-frontend \
        --restart unless-stopped \
        -p 3000:3000 \
        -e NODE_ENV=production \
        productivity-companion-frontend:latest
    
    # Clean up
    rm productivity-companion-frontend.tar.gz
EOF

# Step 7: Clean up local files
echo -e "${YELLOW}📋 Step 7: Cleaning up local files...${NC}"
rm productivity-companion-frontend.tar.gz
docker rmi productivity-companion-frontend:latest
docker system prune -f

echo -e "${GREEN}✅ Frontend deployment completed successfully!${NC}"
echo -e "${GREEN}🌐 Your frontend is now running on EC2${NC}"

