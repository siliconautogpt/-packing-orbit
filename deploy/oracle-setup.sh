#!/usr/bin/env bash
# Oracle Cloud Always Free VM (Ubuntu) par Packing Orbit server setup
set -e

echo "==> system update"
sudo apt update -y
sudo apt install -y git curl ufw

echo "==> Node 20"
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
sudo apt install -y nodejs

echo "==> pm2"
sudo npm install -g pm2

echo "==> project clone / pull"
cd ~
if [ -d "Packing Orbit/.git" ]; then
  cd "Packing Orbit" && git pull
else
  git clone https://github.com/siliconautogpt/-packing-orbit.git "Packing Orbit"
  cd "Packing Orbit"
fi

echo "==> dependencies"
npm install --legacy-peer-deps

echo "==> DB copy (optional): purane phone se database/packing_orbit.db is folder me copy karein"
echo "==> server start"
pm2 stop packing-orbit 2>/dev/null || true
pm2 delete packing-orbit 2>/dev/null || true
pm2 start server/index.js --name packing-orbit
pm2 startup || true
pm2 save

echo "==> firewall (Oracle console me bhi port 80/443/3000 open karein)"
sudo ufw allow 22/tcp
sudo ufw allow 80/tcp
sudo ufw allow 443/tcp
sudo ufw allow 3000/tcp
sudo ufw --force enable

echo "DONE. Test: http://<PUBLIC_IP>:3000/api/info"
