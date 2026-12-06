import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The Hundred-Play Pitch Jam: exactly four lines, within 120 words / 800 chars.
// Line 1: Name. Line 2: Hook. Line 3: Core loop. Line 4: Why replay.
const entry: string = [
  "Rewind Deli",
  "Hook: You run a deli where every order you finish creates a ghost of you who repeats that job forever, so your best crew is your own past.",
  "Core loop: Grab a ticket, slice, grill and serve in 30 seconds; the bell rings, your echo replays those moves, and you start a trickier order beside it.",
  "Why replay: Menus, shortages and impatient customers shuffle every rush, so no crew you build ever runs the same way twice; echoes collide, stall and rescue each other differently, and you return to chase one flawless lunch, unlock a new station, and out-cook the cook you were yesterday.",
].join("\n") + "\n";

const outputDir: string = process.env.MAKEFUN_OUTPUT_DIR ?? "./output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry, "utf8");
console.log(`Wrote ${entry.length} characters to ${join(outputDir, "entry.txt")}`);
