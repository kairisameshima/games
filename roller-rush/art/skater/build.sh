#!/bin/sh
# Builds one outfit of the skater: OUTFIT=<name> art/skater/build.sh [stage...]
# Its code is in outfits/<name>, and so is everything this makes.
# Stages run in the order given. `body` and `cloth` are shared by all outfits, the default is everything after them.
# With DRAFT_ASSETS=<folder> it makes a quick draft with small textures there, to judge shapes and colours, and leaves the finished files alone.
# First time: unpack the Human Base Meshes bundle into art/.work/base, and make a Python in art/.work/py with numpy, scipy and pillow.
set -e
cd "$(dirname "$0")"
log=$(mktemp)
for stage in ${@:-dress unwrap paint export}; do
  if [ "$stage" = paint ]; then
    ../.work/py/bin/python paint.py
    [ -n "$DRAFT_ASSETS" ] || ../.work/py/bin/python ../lite.py "skater_${OUTFIT}${COLORWAY:+-$COLORWAY}_" "../../outfits/$OUTFIT/textures"
  elif "${BLENDER:-/Applications/Blender.app/Contents/MacOS/Blender}" -b --python-exit-code 3 --python "$stage.py" > "$log" 2>&1; then
    grep '^S ' "$log"
  else
    grep -v '^Info\|^Read\|^Blender' "$log" | tail -25
    exit 1
  fi
done
