import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// BTC Tomorrow call, built 8 Dec 2026 from live market data:
// BTC $47,470 (Coinbase spot, 8 Dec ~07:10 WIB), +2.16% 24h.
// Crash: $58,890 close 3 Dec -> $43,042 close 6 Dec (intraday low ~$40,833
// on 5 Dec, quantum-scare panic) -> $46,403 close 7 Dec -> ~$47,470 now.
// Thesis: sharp V-recovery, dip-buyers chasing the rebound toward $50k.
const ENTRY =
  "Tomorrow BTC rallies to $49,500 (range $48,000-$50,000, 60% confidence) as dip-buyers keep chasing the quantum-scare rebound off the $43,000 low. The call is dead if BTC closes below $45,000.\n";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "./out";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");

// Gate: entry.txt must be UTF-8 text of 1-400 characters, not only whitespace.
const chars = [...ENTRY].length;
if (chars < 1 || chars > 400 || ENTRY.trim().length === 0) {
  throw new Error(`entry.txt gate failed: ${chars} characters`);
}
console.log(`wrote entry.txt (${chars} characters)`);
