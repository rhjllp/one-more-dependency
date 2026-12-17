// Just One More Dependency — make.fun entry
// The freshest angle on install bloat is the tiny helper that is honest
// about its size and silent about its family. 4 KB sounds harmless; the
// 312 friends each bringing their own node_modules is the transitive
// chain every agent pretends not to see until the install finishes.

import { writeFileSync, readFileSync, mkdirSync } from "node:fs";

const entry =
  "It's one tiny 4 KB helper, zero dependencies of its own. It just arrives with 312 friends, and every one of them brought their own node_modules.";

// Revision note: cut a left-pad reference; the friends-and-luggage image
// is fresher and needs no shared history to land.

// Gate: UTF-8 text of 1 to 200 characters, one line.
if (entry.length < 1 || entry.length > 200 || entry.includes("\n")) {
  throw new Error("Entry must be one line within 1-200 chars, got " + entry.length);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, { mode: 0o644 });
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== entry) throw new Error("Verification failed: /output/entry.txt mismatch.");
console.log("OK: entry written (" + entry.length + " chars).");
