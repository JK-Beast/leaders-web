#!/bin/bash

# Navigate to app directory
cd /home/bitnami/leaders

# Install dependencies
echo "Installing dependencies..."
npm install --production
npm install -g pm2

# Create cert directory
mkdir -p cert

# Generate Self-Signed SSL (Robust fallback for IP address)
# Note: Certbot cannot issue for IP addresses easily. Since user is on IP 15.165.119.120, we use OpenSSL.
echo "Generating Self-Signed SSL for IP..."
openssl req -x509 -newkey rsa:4096 -keyout cert/server.key -out cert/server.crt -days 365 -nodes -subj "/C=KR/ST=Seoul/L=Gangnam/O=Leaders/CN=15.165.119.120"

# Fix permissions
chmod 600 cert/server.key
chmod 644 cert/server.crt

# Allow Node to bind to port 443 without root (if using simple start) OR just use authbind, 
# But simplest for now is sudo pm2 or capabilities.
# We will use sudo pm2 to ensure port 443 access.

echo "Starting Server with PM2..."
# Stop existing if any
sudo pm2 stop leaders-app || true
sudo pm2 delete leaders-app || true

# Start new
sudo pm2 start server.js --name leaders-app
sudo pm2 save
sudo pm2 startup

echo "Deployment Complete! Visit https://15.165.119.120"
