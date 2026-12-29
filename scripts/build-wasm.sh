#!/usr/bin/env bash
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
CORE_DIR="$ROOT_DIR/opensource-ref/bpblakely-sts_lightspeed"
OBJ_DIR="/tmp/sts-wasm-obj"
OUT_DIR="$ROOT_DIR/public/wasm"

if ! command -v em++ >/dev/null 2>&1; then
  if [ -f /home/agent/.venvs/emsdk/emsdk_env.sh ]; then
    export EMSDK_QUIET=1
    # shellcheck disable=SC1091
    source /home/agent/.venvs/emsdk/emsdk_env.sh >/dev/null
  else
    echo "ERROR: em++ not found. Install emsdk in /home/agent/.venvs/emsdk first." >&2
    exit 1
  fi
fi

mkdir -p "$OBJ_DIR" "$OUT_DIR"

# Compile all sts_core C++ sources (matching CMakeLists.txt; wasm-ld dead-strips unused symbols)
CXXFLAGS="-std=c++17 -O3 -DNDEBUG -Wno-shift-count-overflow -Wno-shift-count-negative -Wno-switch -include $ROOT_DIR/wasm/compat.h -I$CORE_DIR/include -I$CORE_DIR/json/single_include"

CORE_SRCS=$(find "$CORE_DIR/src" -name '*.cpp' | sort)

echo "[wasm] Compiling core sources with $(nproc) jobs..."
printf "%s\n" $CORE_SRCS "$ROOT_DIR/wasm/bridge.cpp" | xargs -P "$(nproc)" -I{} bash -c '
  src="{}"
  base="$(echo "$src" | md5sum | awk "{print \$1}")"
  obj="'"$OBJ_DIR"'/${base}.o"
  if [ ! -f "$obj" ] || [ "$src" -nt "$obj" ]; then
    em++ '"$CXXFLAGS"' -c "$src" -o "$obj"
  fi
'

echo "[wasm] Linking sts_engine.mjs + sts_engine.wasm..."
em++ -O3 \
  "$OBJ_DIR"/*.o \
  -lembind \
  -sMODULARIZE=1 \
  -sEXPORT_ES6=1 \
  -sEXPORT_NAME=createStsEngine \
  -sENVIRONMENT=web,worker,node \
  -sALLOW_MEMORY_GROWTH=1 \
  -sINITIAL_MEMORY=33554432 \
  -sFILESYSTEM=0 \
  -sNO_EXIT_RUNTIME=1 \
  -sDISABLE_EXCEPTION_CATCHING=0 \
  -o "$OUT_DIR/sts_engine.mjs"

ls -lh "$OUT_DIR/sts_engine.mjs" "$OUT_DIR/sts_engine.wasm"
echo "[wasm] Build complete."
