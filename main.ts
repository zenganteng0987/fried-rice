// The Seriously Upgraded Fried Rice Recipe
// Writes one complete fried rice recipe to /output/entry.txt (1-1000 chars).
// Candidate comparison (see README for the reasoning):
//   A (loser): classic soy-and-egg fried rice — clear but flat, no real upgrade.
//   B (chosen): smoky garlic-butter sambal fried rice — brown butter + lap cheong
//   + sambal gives a savoury, smoky upgrade over plain rice, still beginner-clear.
import { mkdirSync, writeFileSync } from "node:fs";

const recipe = `SMOKY GARLIC-BUTTER SAMBAL FRIED RICE, serves 2, from 2 cups day-old rice.

SAUCE: 1 tbsp kecap manis + 1 tbsp soy, 1 tsp each fish sauce, sambal, 1/2 tsp sugar, 1 tsp sesame oil.
PROTEIN: 150g chicken thigh, diced; 50g lap cheong.
VEG: 1/2 cup peas and carrots, 3 spring onions.
EGG: 2 eggs.
AROMATICS: 4 garlic cloves, minced; 1 shallot, sliced; 1 tsp ginger; 1 tbsp butter.

1. Wok HIGH 1 min till smoking; fry butter, garlic, shallot, ginger 30 sec.
2. Chicken + lap cheong, HIGH 3 min till browned.
3. Push aside; scramble eggs 45 sec on MEDIUM, mix in.
4. Rice + veg, HIGH 2 min, press to wok, rest 30 sec to char.
5. Sauce round edges, toss HIGH 1 min; spring onions + lime.

VARIATIONS: (1) Pineapple-cashew: 1 cup pineapple + 1/4 cup cashews, no chicken. (2) Kimchi: 1/2 cup kimchi + 1 tsp gochujang, no sambal.

TIPS: (1) Cold day-old rice only — warm rice clumps. (2) Wok smoking hot first = smoky wok hei. (3) Let rice sit and char; sauce in at step 5 only, so it fries, not steams.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", recipe, "utf8");
console.log(`Wrote /output/entry.txt (${recipe.length} characters)`);
