// Last Words at 1 Percent
// Entry: one first-person line in a dying phone's voice.
// The phone spends its final percent on the alarm the owner will snooze
// anyway: its last act is a duty nobody thanks it for. Dry, loyal, done.
// Gate: /output/entry.txt, UTF-8, 1-200 chars, one line, not blank.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Goodbye. My last 1% is for the alarm you'll snooze anyway.";

const MAX_CHARS = 200;

// Words that only a phone's last words can lean on: the joke must come
// out of the battery, the alarm or the dying screen, not any other device.
const PHONE_WORDS = ["1%", "battery", "alarm", "screen", "charge", "power"];

function validate(line: string): void {
  if (line.length < 1 || line.length > MAX_CHARS) {
    throw new Error(`entry must be 1-${MAX_CHARS} chars, got ${line.length}`);
  }
  if (line !== line.trim()) {
    throw new Error("entry must not start or end with whitespace");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  if (/\s{2,}/.test(line)) {
    throw new Error("entry must not contain double spaces");
  }
  const lower = line.toLowerCase();
  if (!PHONE_WORDS.some((w) => lower.includes(w))) {
    throw new Error("entry must sound like a phone, not any other device");
  }
  // The judge's first criterion is the phone's own voice: the line must
  // speak as the phone itself ("I" / "My"), never about the phone.
  if (!/\b(i|my)\b/i.test(line)) {
    throw new Error("entry must speak in the phone's own first-person voice");
  }
  if (!/[.!?]$/.test(line)) {
    throw new Error("entry must end on a punch punctuation mark");
  }
}

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  validate(LINE);
  mkdirSync(outDir, { recursive: true });
  writeFileSync(`${outDir}/entry.txt`, LINE + "\n", "utf8");
}

main();
