#!/usr/bin/env bash
set -uo pipefail
cd "$(dirname "${BASH_SOURCE[0]}")/.." || exit 1

bun run format:check &
format=$!
bun run check &
types=$!

status=0
wait "$format" || status=1
wait "$types" || status=1
exit "$status"
