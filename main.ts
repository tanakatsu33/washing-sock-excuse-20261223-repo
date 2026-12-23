import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The washing machine's excuse, in three beats. Joined with "" so the
// output is exactly the original one-liner.
const FAITHFUL_RECORD = "For 217 washes I returned both socks; "; // the spotless track record
const INSULT =
  "on wash 218 you loaded me at 2 a.m. and whispered 'quick wash,' "; // the last straw
const KICKER = "so I kept the striped one as overtime pay."; // the labor dispute

const ENTRY = [FAITHFUL_RECORD, INSULT, KICKER].join("");

// program/v1 spec: one line, 1 to 160 characters.
const MAX_CHARS = 160;

function validateEntry(text: string): void {
  if (text.trim().length === 0) {
    throw new Error("entry is empty");
  }
  // Any line terminator (LF, CR, VT, FF, NEL, LS, PS) would break "one line".
  if (/[\n\r\v\f\u0085\u2028\u2029]/.test(text)) {
    throw new Error("entry must be a single line");
  }
  const chars = [...text].length; // count code points, not UTF-16 units
  if (chars > MAX_CHARS) {
    throw new Error(`entry is ${chars} characters; max is ${MAX_CHARS}`);
  }
}

validateEntry(ENTRY);

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
