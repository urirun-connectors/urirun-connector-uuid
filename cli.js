#!/usr/bin/env node
// Author: Tom Sapletta · https://tom.sapletta.com
// Part of the ifURI solution.
//
// A urirun connector written in JavaScript. urirun connectors are polyglot:
// the runtime only needs a v2 bindings JSON document and an executable the
// argv-template adapter can invoke. This CLI emits its own bindings/manifest
// and answers the uuid:// route.

"use strict";

const fs = require("fs");
const path = require("path");
const crypto = require("crypto");

const CONNECTOR_ID = "uuid";
const ROUTE_V4 = "uuid://host/id/query/v4";

function emit(payload) {
  process.stdout.write(JSON.stringify(payload, null, 2) + "\n");
}

function bindings() {
  return {
    version: "urirun.bindings.v2",
    bindings: {
      [ROUTE_V4]: {
        adapter: "argv-template",
        argv: ["urirun-connector-uuid", "v4", "--count", "{count}"],
        inputSchema: {
          type: "object",
          additionalProperties: false,
          title: "v4Input",
          properties: {
            count: { type: "integer", default: 1, title: "Count" },
          },
        },
        kind: "command",
        meta: { connector: CONNECTOR_ID, label: "Generate UUID v4" },
        uri: ROUTE_V4,
      },
    },
  };
}

function manifest() {
  return JSON.parse(fs.readFileSync(path.join(__dirname, "connector.manifest.json"), "utf8"));
}

function parseFlags(args) {
  const out = {};
  for (let i = 0; i < args.length; i += 1) {
    if (args[i].startsWith("--")) {
      out[args[i].slice(2)] = args[i + 1];
      i += 1;
    }
  }
  return out;
}

function main(argv) {
  const [command, ...rest] = argv;
  if (command === "v4") {
    const flags = parseFlags(rest);
    let count = parseInt(flags.count, 10);
    if (!Number.isFinite(count) || count < 1) count = 1;
    if (count > 1000) {
      emit({ ok: false, connector: CONNECTOR_ID, error: "count must be <= 1000" });
      return 2;
    }
    const uuids = Array.from({ length: count }, () => crypto.randomUUID());
    emit({ ok: true, connector: CONNECTOR_ID, count, uuids });
    return 0;
  }
  if (command === "bindings") {
    emit(bindings());
    return 0;
  }
  if (command === "manifest") {
    emit(manifest());
    return 0;
  }
  process.stderr.write("usage: urirun-connector-uuid {v4|bindings|manifest}\n");
  return 1;
}

process.exit(main(process.argv.slice(2)));
