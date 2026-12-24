#!/bin/bash
# compiles the C++ renderer core to WebAssembly: out/core.wasm (a built copy is already included)
set -e; cd "$(dirname "$0")/core"; mkdir -p ../out
clang++ --target=wasm32 -std=c++20 -O3 -ffast-math -fno-exceptions -fno-rtti -msimd128 -mrelaxed-simd -matomics -mbulk-memory -mmutable-globals -nostdlib -fvisibility=hidden -Wall -Wno-unused-function -Wno-unused-variable \
 -Wl,--no-entry -Wl,--import-memory -Wl,--shared-memory -Wl,--max-memory=4294967296 -Wl,--export=__stack_pointer -Wl,--export=__heap_base -Wl,-z,stack-size=1048576 -Wl,--export-dynamic main.cpp -o ../out/core.wasm
ls -la ../out/core.wasm
