if ! node --version 2>/dev/null | grep -q '^v24\.'; then
  node24=$(find "$HOME/.nvm/versions/node" -maxdepth 1 -name 'v24.*' 2>/dev/null | sort -V | tail -1)
  if [ -n "$node24" ]; then
    export PATH="$node24/bin:$PATH"
  elif [ -s "$HOME/.nvm/nvm.sh" ]; then
    set +eu
    . "$HOME/.nvm/nvm.sh" >/dev/null
    nvm use --silent 24 >/dev/null 2>&1
    set -eu
  fi
fi
if [ ! -d node_modules ] || [ package-lock.json -nt node_modules/.package-lock.json ]; then
  echo "== npm ci ($(uname -s))"
  npm ci --prefer-offline --no-audit --no-fund --loglevel=error
fi
if [ "${NEEDS_BROWSER:-1}" = 1 ]; then
  if ! node -e 'const fs=require("fs");const {chromium}=require("playwright-core");process.exit(fs.existsSync(chromium.executablePath())?0:1)' 2>/dev/null; then
    npx playwright-core install chromium-headless-shell ffmpeg 2>&1 | grep -v -E '^\s*$|\|' || true
  fi
fi
