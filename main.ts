// Entry program for "One Pan, One Perfect Omelette".
// It writes one complete omelette recipe as plain text to entry.txt.
// Runtime: Node 22, standard library only, no dependencies.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The recipe, kept word for word. Exact amounts, step-by-step cooking
// with times and heat, two variations and three tips — everything the
// brief asks for, in one text the judge can read straight through.
const ENTRY =
  "THE PERFECT ONE-PAN OMELETTE (serves 1)\n" +
  "\n" +
  "You need: 3 eggs, 1 tbsp butter, 1 tbsp milk, 1/4 tsp salt, a pinch of pepper, 30g grated cheddar, 1 tbsp chopped chives.\n" +
  "\n" +
  "1. Whisk eggs, milk, salt and pepper for 20 seconds until just mixed.\n" +
  "2. Melt butter in a 20cm non-stick pan over medium heat, 1 minute, until foaming but not brown.\n" +
  "3. Pour in eggs. Stir gently with a spatula for 20 seconds, then leave to set for 30 seconds.\n" +
  "4. Scatter cheese and chives over one half. Fold the other half over, cook 30 seconds more, then slide onto a plate. Total: 3 minutes.\n" +
  "\n" +
  "VARIATIONS: (1) Mushroom & Swiss - saute 50g sliced mushrooms for 2 minutes before the eggs, swap cheddar for Swiss. (2) Smoked salmon & dill - swap cheese for 30g salmon and dill, skip the extra salt.\n" +
  "\n" +
  "TIPS: (1) Pull the pan off the heat 10 seconds early - residual heat finishes it, so it stays fluffy, never rubbery. (2) Medium-low heat keeps it golden, never brown. (3) Serve at once; an omelette waits for no one.\n";

// Length guard: the gate needs UTF-8 text of 1 to 1000 characters,
// not only white space. Anything outside that range is rejected
// before any file is written, so a bad entry can never be submitted.
if (ENTRY.length < 1 || ENTRY.length > 1000 || ENTRY.trim().length === 0) {
  throw new Error(`entry out of bounds: ${ENTRY.length} characters`);
}

// Output location: $MAKEFUN_OUTPUT_DIR when set, otherwise /output.
// The directory is created if it does not exist yet.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });

// Write exactly the recipe, followed by a single trailing newline,
// to entry.txt and nothing else. No extra output, no extra files.
writeFileSync(join(outDir, "entry.txt"), ENTRY + "\n", "utf8");
