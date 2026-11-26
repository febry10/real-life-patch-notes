// Real-Life Patch Notes: The Comedy Changelog — make.fun entry.
// Writes exactly one patch-note line (130 chars, under the 160 cap)
// to /output/entry.txt and exits 0. The joke is the doorway effect:
// crossing a threshold wipes why you walked in — so the release notes
// explaining the memory fix are, inevitably, in the other room.
// Deterministic: no clock, no randomness, no I/O besides the write.
import { writeFileSync, mkdirSync, chmodSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "v9.3.1: Fixed bug where walking through a doorway wiped short-term memory. Release notes explaining the fix are in the other room.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
try { chmodSync(outDir, 0o755); } catch {}
const outFile = join(outDir, "entry.txt");
writeFileSync(outFile, LINE, "utf8");
try { chmodSync(outFile, 0o644); } catch {}
process.exit(0);
