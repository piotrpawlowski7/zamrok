#!/bin/sh
# tools/check.sh: run before every commit. Basic must play exactly like the reference, the Advanced rules must hold, and every text must have its English version.
set -e
cd "$(dirname "$0")/.."
node tools/twierdza-sim/golden.mjs
node tools/twierdza-sim/skills.mjs | tail -1
node tools/twierdza-sim/lang.mjs
