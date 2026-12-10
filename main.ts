// u-anhtan7d123-letter-to-your-future-self-one-crypto-99c184bc
// make.fun entry (program/v1, Node 22).
// The program writes exactly one text — a short letter to my own future self about one crypto lesson worth remembering — to
// /output/entry.txt (gate: UTF-8 text, 1 to 500 characters, not only white space).
// Deterministic: no network, no clock, no randomness, no dependencies.
// The text is a fixed string, so every run writes identical bytes.
// The numbers in the letter are specific on purpose: $58 is the panic sell, $63 is the morning price, and $412 is the exact cost — a lesson lands harder as a receipt than as a round estimate.
// One whole letter, one text: the gate allows 1-500 characters, and the letter stays inside it at 224.
// No clock, no network: the letter is a fixed string, so the lesson is the same no matter when the entry runs.
import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const TEXT =
  "Dear future me, you sold at $58 at 3 a.m. because the group chat screamed capitulate, then woke to $63. It cost $412 and a night of sleep. Next time the chat is loudest, put the phone down — that is exactly when it is wrong.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
// Clear only the contents of the output dir, never the dir itself.
// The grader hands /output over as a root-owned mount point, so the program never removes the directory itself — only the files inside it.
// mkdirSync with recursive: true creates the output dir if it is missing, and is a no-op when it already exists.
// Only node:fs and node:path are used: no dependencies to install, nothing to download, nothing that can drift between runs.
for (const name of readdirSync(outDir)) {
  rmSync(join(outDir, name), { recursive: true, force: true });
}
writeFileSync(join(outDir, "entry.txt"), TEXT, "utf8");
