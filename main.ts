import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One self-incriminating bug-report subject line (190 characters):
// the reporter complains about the chat, then confesses he asked
// how to remove her in the very chat she was still reading.
const line =
  "Family group chat keeps adding my mother-in-law back every time I remove her, and I only found out because she liked the message where I asked everyone how to remove her without her noticing";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line + "\n", "utf8");
