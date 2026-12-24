#!/bin/bash
# builds the GPU renderer (macOS, Apple silicon): core/*.h -> render.metal -> render.metallib, and the Node addon that drives Metal
set -e; cd "$(dirname "$0")"; node gen.mjs; xcrun metal -w -std=metal3.2 -O2 render.metal -o render.metallib
INC=${NODE_INC:-$(dirname "$(dirname "$(node -p 'fs.realpathSync(process.execPath)')")")/include/node}
clang++ -std=c++17 -O2 -fobjc-arc -bundle -undefined dynamic_lookup -I"$INC" metal_addon.mm -framework Metal -framework Foundation -o metal_addon.node; ls -la render.metallib metal_addon.node
