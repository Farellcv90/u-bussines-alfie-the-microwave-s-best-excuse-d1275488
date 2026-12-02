#!/usr/bin/env node
// The Microwave's Best Excuse — make.fun entry
// Writes the excuse to /output/entry.txt, exactly one line, no trailing newline.
// No network calls, no dependencies.

import fs from "node:fs";
import path from "node:path";

const LINE =
  "I heated the plate, the light, and the smell of last Tuesday's fish — the soup was the one thing I left alone.";

const outDir = "/output";
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, "entry.txt"), LINE, "utf8");
