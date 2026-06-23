#!/usr/bin/env bash
# uuid (JS): emit bindings -> validate -> run via urirun.
set -euo pipefail
cd "$(dirname "$0")/.."
mkdir -p .bin
printf '#!/bin/sh\nexec node "%s/cli.js" "$@"\n' "$PWD" > .bin/urirun-connector-uuid
chmod +x .bin/urirun-connector-uuid
export PATH="$PWD/.bin:$PATH"
B=/tmp/uuid.bindings.json
node cli.js bindings > "$B"
urirun validate "$B"
urirun compile "$B" --out /tmp/uuid.reg.json >/dev/null
echo "== run uuid://host/id/query/v4 =="
urirun run 'uuid://host/id/query/v4' /tmp/uuid.reg.json --payload '{"count":1}' --execute --allow 'uuid://*'
