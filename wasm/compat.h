#pragma once

// libc++ (Emscripten/Clang) does not transitively include <algorithm> or <vector>
// where MSVC/libstdc++ happened to pull them in.
#include <algorithm>
#include <vector>
