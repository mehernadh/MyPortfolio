import { test } from "node:test";
import assert from "node:assert/strict";
import {
  skills,
  certs,
  commands,
  sections,
  resolveSection,
} from "../src/profile.js";
test("Terminal allows only portfolio destinations", () => {
  assert.deepEqual(
    Object.values(commands),
    sections.map((s) => s.toLowerCase()),
  );
  assert.equal(resolveSection("  WHOAMI  "), "home");
  assert.equal(resolveSection("certs"), "certifications");
  for (const section of sections)
    assert.equal(resolveSection(section), section.toLowerCase());
  for (const value of ["constructor", "__proto__", "unknown", ""])
    assert.equal(resolveSection(value), null);
});
test("Skills keep separate business and framework lists", () => {
  assert.equal(skills.length, 8);
  assert.equal(
    skills.find((s) => s.title.startsWith("Business")).items.length,
    4,
  );
  assert.equal(
    skills.find((s) => s.title.startsWith("Frameworks")).items.length,
    5,
  );
});
test("Only supplied credential links are shown", () => {
  assert.equal(certs.length, 6);
  assert.equal(certs.filter((c) => c.link).length, 5);
  for (const c of certs)
    if (c.link) assert.equal(new URL(c.link).protocol, "https:");
});
