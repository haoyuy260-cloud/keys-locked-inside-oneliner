import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";

const excuse =
  "We stayed buried in the warm laundry because your fresh socks smelled better than a cold keyhole.";

const outputDir = resolve(process.env.MAKEFUN_OUTPUT_DIR ?? "/output");
mkdirSync(outputDir, { recursive: true });

const entryPath = join(outputDir, "entry.txt");
writeFileSync(entryPath, `${excuse}\n`, { encoding: "utf8", mode: 0o644 });
chmodSync(entryPath, 0o644);
