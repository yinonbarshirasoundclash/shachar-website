#!/bin/sh
# בונה את app.js מתוך src (דורש node). מריצים מתוך memad/
T=$(mktemp -d); (cd "$T" && npm init -y >/dev/null && npm i three@0.188.0 chess.js@1 esbuild >/dev/null)
NODE_PATH="$T/node_modules" "$T/node_modules/.bin/esbuild" src/main.js --bundle --minify --format=iife --target=es2020 --charset=utf8 --outfile=app.js
rm -rf "$T"
