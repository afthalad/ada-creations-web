import { rmSync } from "node:fs";
import { resolve } from "node:path";

// This repository contains tracked .next artifacts. Their Turbopack task
// database can become stale between machines, branches, or Next.js runs.
rmSync(resolve(process.cwd(), ".next"), { recursive: true, force: true });
