// Author: Tom Sapletta · https://tom.sapletta.com
// Part of the ifURI solution.

const assert = require("assert");
const { execFileSync } = require("child_process");
const path = require("path");

const CLI = path.join(__dirname, "cli.js");

function run(args) {
  return JSON.parse(execFileSync("node", [CLI, ...args], { encoding: "utf8" }));
}

// v4 returns the requested number of unique uuids
const out = run(["v4", "--count", "3"]);
assert.strictEqual(out.ok, true);
assert.strictEqual(out.count, 3);
assert.strictEqual(out.uuids.length, 3);
assert.strictEqual(new Set(out.uuids).size, 3);
assert.match(out.uuids[0], /^[0-9a-f-]{36}$/);

// bindings document is shaped for urirun
const bindings = run(["bindings"]);
assert.strictEqual(bindings.version, "urirun.bindings.v2");
const route = bindings.bindings["uuid://host/id/query/v4"];
assert.strictEqual(route.adapter, "argv-template");
assert.deepStrictEqual(route.argv, ["urirun-connector-uuid", "v4", "--count", "{count}"]);

// manifest is loadable and matches the route
const manifest = run(["manifest"]);
assert.strictEqual(manifest.id, "uuid");
assert.ok(manifest.routes.includes("uuid://host/id/query/v4"));

console.log("ok - urirun-connector-uuid");
