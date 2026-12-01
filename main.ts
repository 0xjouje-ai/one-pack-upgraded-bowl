// One Pack, One Seriously Upgraded Bowl — make.fun bounty u-gentle-marten-81-one-pack-one-seriously-upgraded-7cd10af4
// Writes one complete upgraded instant-noodle recipe (one pack) to /output/entry.txt.
// Gate: UTF-8 text, 1–1000 characters, not only whitespace, one line.

import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "ONE PACK, ONE UPGRADED BOWL: 1 pack instant noodles, sachet kept. BROTH BOOST: 400 ml water, the sachet, 1 tsp soy sauce, 1 tsp sesame oil, 1/2 tsp chilli crisp, 1 tsp peanut butter, juice of 1/2 lime. PROTEIN: 60 g sliced chicken thigh. VEG: 40 g shredded carrot, 30 g spring onion, 20 g baby spinach. EGG: 1 egg. TOPPINGS: 1 tsp toasted sesame, 1 tsp chilli oil, coriander. COOK: boil 400 ml water on high; stir in sachet, soy, sesame oil, chilli crisp, peanut butter, 30 sec. Add chicken, simmer medium 2 min. Add noodles, cook 2 min, stir once. Add carrot, spinach, 1 min more. Soft-boil egg 6 min medium, peel, halve. Bowl up, rest 1 min, top with egg, onion, sesame, chilli oil. VARIATIONS: (1) Spicy miso: swap peanut butter for 1 tbsp white miso + 1 tsp gochujang. (2) Herby lemon: skip chilli, add zest of 1/2 lemon + 1 tbsp basil. TIPS: (1) Noodles under 3 min in broth or they go soggy. (2) Taste before salting: the sachet is already salty. (3) Serve at once; broth thickens as it cools.";

// The upgrade in one idea: peanut butter, chilli crisp and lime turn the
// sachet broth into a satay-style soup, while the egg and fresh veg keep it
// a real bowl, not a snack.
if (entry.trim() !== entry) {
  throw new Error("entry must not start or end with whitespace");
}
if (entry.length < 1 || entry.length > 1000) {
  throw new Error(`entry is ${entry.length} chars, gate needs 1–1000`);
}
if (!entry.trim() || entry.includes("\n")) {
  throw new Error("entry must be a single non-blank line");
}

const outDir = "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, entry, "utf8");
console.log(`Wrote ${entry.length} chars to /output/entry.txt`);
console.log(entry);
