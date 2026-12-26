#!/bin/sh
cd "$(dirname "$0")" || exit 1
exec node serve-r73.mjs
