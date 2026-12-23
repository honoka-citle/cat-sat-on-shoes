import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The excuse escalates a cat sitting on shoes into a tenancy
// dispute: eye contact establishes intent, "legally became my
// landlord" reframes the delay as a legal process, and the
// settlement price — one treat — is the owner's humiliation.
const text =
  "Sorry I'm late: my cat sat on my shoes, made eye contact, and legally became my landlord. Eviction talks took 20 minutes and cost me one (1) treat and dignity.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), text + "\n", "utf8");
