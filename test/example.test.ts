import { test } from "node:test";
import assert from "node:assert/strict";

import { useGenerateJSON } from "../src/useGenerateJSON";

test("generateJSON works inside a function wrapper", () => {
  const html = "<p><strong>Hello</strong> <em>world</em></p>";
  const json = useGenerateJSON({ html });

  // Basic assertions about the structure - exact shape depends on tiptap's version
  assert.ok(json, "should return something");
  assert.equal(typeof json, "object");
  // Ensure it contains a node array or similar
  // We stringify for a lightweight snapshot check
  const str = JSON.stringify(json);
  assert.ok(str.includes("Hello"));
  assert.ok(str.includes("world"));
});
