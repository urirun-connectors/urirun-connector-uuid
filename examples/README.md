# uuid connector — examples

JS UUID v4 connector.

## Install
```bash
# JS UUID v4 connector. Build/install it, then run via urirun (quickstart.sh sets up the shim).
```
`urirun install` resolves catalog ids via connect.ifuri.com; `--catalog <url>` points at a
local/on-prem registry; a full package name / git URL / path falls back to `pip install`.

## Run
```bash
# JS UUID v4 connector. (uuid://) — no Python entry point, so emit bindings from its CLI:
node cli.js bindings > /tmp/uuid.b.json
urirun compile /tmp/uuid.b.json --out /tmp/uuid.reg.json
urirun run 'uuid://host/id/query/v4' /tmp/uuid.reg.json --payload '{"count": 1}' --execute --allow 'uuid://*'
```

## Inspect the runtime (no path — like error:// / log://)
```bash
urirun list | grep 'uuid://'                                   # this connector's routes
urirun run 'registry://local/routes/query/list' --payload '{"scheme":"uuid"}' --allow 'registry://*'
urirun run 'registry://local/bindings/query/show' --payload '{"uri":"uuid://host/id/query/v4"}' --allow 'registry://*'   # full typed contract
urirun errors                                                      # recent runtime errors (error://)
```

## Generate a client / API surface from the binding
```bash
urirun discover | urirun gen openapi - --out openapi.json   # OpenAPI 3 (one path per route)
urirun discover | urirun gen proto   - --out service.proto  # protobuf + gRPC (typed rpc per route)
urirun discover | urirun gen client  - --out client.py      # typed Python client
```
