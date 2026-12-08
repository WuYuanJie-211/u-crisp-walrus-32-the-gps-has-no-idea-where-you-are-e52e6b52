import { chmodSync, mkdirSync, readFileSync, statSync, writeFileSync } from "node:fs";

const OUT_DIR = "/output";
const OUT_FILE = `${OUT_DIR}/entry.txt`;
const LINE =
  "Recalculating: in 47 feet, turn sharp left through the cornfield and follow the John Deere.";
const EXPECTED_BYTES = 91;

function writeEntry(): string {
  mkdirSync(OUT_DIR, { recursive: true });
  writeFileSync(OUT_FILE, LINE, { encoding: "utf8", mode: 0o644 });
  chmodSync(OUT_FILE, 0o644);
  return readFileSync(OUT_FILE, "utf8");
}

function verifyEntry(back: string): void {
  if (back !== LINE) {
    throw new Error("entry.txt does not match the winning line");
  }
  if (back.length < 1 || back.length > 200) {
    throw new Error(`entry length ${back.length} is outside the 1-200 gate`);
  }
  if (back.includes("\n") || back.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  if (Buffer.byteLength(back, "utf8") !== EXPECTED_BYTES) {
    throw new Error(
      `entry is ${Buffer.byteLength(back, "utf8")} bytes, expected ${EXPECTED_BYTES}`,
    );
  }
  const mode = statSync(OUT_FILE).mode & 0o777;
  if (mode !== 0o644) {
    throw new Error(`entry mode ${mode.toString(8)} is not 0644`);
  }
}

verifyEntry(writeEntry());
