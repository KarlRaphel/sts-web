#!/usr/bin/env bash
# Build + upload 《极简杀戮尖塔》PWA (WASM) to Aliyun ECS (/var/www/game-static/sts/).
set -euo pipefail
cd "$(dirname "$0")/.."

echo "==> Building…"
npm run build

echo "==> Pre-compressing text & wasm assets (gzip -9 -k)…"
cd dist
find . -type f \( -name '*.html' -o -name '*.js' -o -name '*.css' -o -name '*.svg' -o -name '*.json' -o -name '*.webmanifest' -o -name '*.wasm' \) -exec gzip -9 -k -f {} \;
cd ..

echo "==> Uploading to aliyun:/var/www/game-static/sts/…"
ssh aliyun 'mkdir -p /var/www/game-static/sts'
rsync -avz --delete dist/ aliyun:/var/www/game-static/sts/

echo "==> Fixing permissions (dirs 755 / files 644 / www-data)…"
ssh aliyun 'find /var/www/game-static/sts -type d -exec chmod 755 {} +; find /var/www/game-static/sts -type f -exec chmod 644 {} +; chown -R www-data:www-data /var/www/game-static/sts'

echo "==> Verifying HTTP 200…"
fail=0
for u in \
  "https://game.599600.xyz/sts/" \
  "https://game.599600.xyz/sts/manifest.webmanifest" \
  "https://game.599600.xyz/sts/sw.js" \
  "https://game.599600.xyz/sts/apple-touch-icon.png" \
  "https://game.599600.xyz/sts/wasm/sts_engine.wasm"; do
  code=$(curl -s -o /dev/null -w '%{http_code}' --max-time 15 "$u")
  echo "  $code $u"
  [ "$code" = "200" ] || fail=1
done
[ "$fail" -eq 0 ] && echo "DEPLOY OK" || { echo "DEPLOY FAILED: some URLs not 200"; exit 1; }
