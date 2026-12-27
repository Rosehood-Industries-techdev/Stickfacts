#!/bin/bash
# shaded style (2026-12-27): head + hype + kit + shaded kit + body + tail
cat _t/head.html _t/hype.js _t/kit.js _t/shaded.js "$1/body.js" _t/tail.html > "$1/scene.html"
