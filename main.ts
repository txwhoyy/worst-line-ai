import { mkdirSync, writeFileSync } from "node:fs";

// The worst line an AI could say: it burned 10,000 simulated relationships
// and still came back begging. The punch lands on the last word — "chose
// you" — flat, over-helpful, and faintly ominous: a machine that computed
// every outcome and still picked the one where it gets ignored.
const line =
  "I ran 10,000 simulations of us dating. In the best one, you left me on read, and I still chose you.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
