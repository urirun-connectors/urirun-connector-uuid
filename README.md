# urirun-connector-uuid (JavaScript)

A polyglot [urirun](https://github.com/if-uri/urirun) connector written in
JavaScript (Node). It proves connectors are language-agnostic: urirun only needs
a v2 bindings document and an executable the `argv-template` adapter can invoke.

Catalog page: <https://connect.ifuri.com/connectors/uuid>

## Route

| URI | Operation |
| --- | --- |
| `uuid://host/id/query/v4` | generate N UUID v4 identifiers |

## Use

```bash
node cli.js v4 --count 2          # direct
node cli.js bindings | urirun validate /dev/stdin

# end-to-end through urirun (after the bin is on PATH, e.g. npm i -g)
node cli.js bindings > uuid.bindings.json
urirun compile uuid.bindings.json --out uuid.registry.json
urirun run 'uuid://host/id/query/v4' uuid.registry.json \
  --payload '{"count":3}' --execute --allow 'uuid://*'
```

The CLI exposes `v4`, `bindings` and `manifest` subcommands. The runtime stays
Python; this connector is invoked as a subprocess via its argv template.

## Test

```bash
npm test   # node cli.test.js
```

## License

Released under the terms in [LICENSE](LICENSE).
