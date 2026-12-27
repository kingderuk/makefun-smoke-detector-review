// make.fun entry: smoke detector restaurant review, first-person alarm voice.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY_LINE: string =
  "★★☆☆☆ The chicken arrived cremated, the toast filed a complaint, and I sang the only song I know. Twice.";

const outputDir: string = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), ENTRY_LINE, "utf8");
