// Placard from 3026 — a single museum wall-card sentence explaining one
// ordinary 2026 household object to future archaeologists.
// Writes the placard to <MAKEFUN_OUTPUT_DIR>/entry.txt (default /output).

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const PLACARD =
  "Recovered from beneath sofa cushions in 87% of excavated living rooms, this palm-sized slab of thirty-seven buttons — four of which its owners could confidently identify — was aimed across the room at a black rectangle in the ritual hope that the moving pictures would obey.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), PLACARD + "\n", "utf8");
console.log(`Wrote ${PLACARD.length} characters to ${join(outDir, "entry.txt")}`);
