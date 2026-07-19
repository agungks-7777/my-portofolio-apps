#!/bin/bash

# Arahkan ke direktori skrip ini berada
cd "$(dirname "$0")"

echo "Memulai Server Localhost"

# Bersihkan port 8000 jika sebelumnya masih terpakai
PORT_PID=$(lsof -t -i:8000 2>/dev/null)
if [ -n "$PORT_PID" ]; then
  echo "Port 8000 sedang digunakan oleh PID $PORT_PID. Membebaskan port..."
  kill -9 $PORT_PID 2>/dev/null
  sleep 1
fi

# Jalankan live-server di background pada port 8000
# live-server akan mendeteksi perubahan file dan me-refresh browser secara otomatis!
echo "Menjalankan live-server (auto-reload aktif)..."
npx -y live-server --port=8000 --no-browser &
SERVER_PID=$!

# Tunggu server lokal siap
sleep 2

echo ""
echo "Menyambungkan ke Tunnel Publik via serveo.net..."
echo "Buka link 'https://xxxx.serveo.net' yang muncul di bawah ini di perangkat manapun."
echo "Tekan Ctrl + C untuk mematikan server dan tunnel secara bersamaan."
echo "========================================================================="

# Jalankan SSH tunnel ke serveo
ssh -i ~/.ssh/id_rsa -R agung-porto:80:localhost:8000 serveo.net

# Jika SSH terputus atau user menekan Ctrl+C, bersihkan server background
echo ""
echo "Mematikan server..."
kill $SERVER_PID 2>/dev/null
echo "Selesai!"
