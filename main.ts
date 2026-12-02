import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// A complete upgraded fried rice recipe, inside 1000 characters.
const LIMIT = 1000;
const text = [
  "Kimchi-Butter Crackle Fried Rice (serves 1)",
  "Rice: 2 cups day-old cooked rice. Sauce: 1 tbsp soy, 1 tsp fish sauce, 1 tsp honey, 2 tbsp kimchi juice. Protein: 3 oz (85 g) bacon, diced. Veg: 1/2 cup chopped kimchi, 2 scallions (whites and greens apart). Egg: 2. Aromatics: 2 garlic cloves, minced; 1 tbsp butter.",
  "1. Medium heat: fry bacon 4 min until crisp; keep 1 tbsp fat.",
  "2. High heat: kimchi, garlic, scallion whites, 1 min.",
  "3. Add rice, press flat, leave 2 min untouched to crust; toss, repeat once.",
  "4. Pour sauce around the pan edge so it sizzles; toss 1 min.",
  "5. Medium: push aside, melt butter, scramble eggs soft, fold in with bacon and greens.",
  "Expect funky kimchi, smoky bacon, buttery crackle.",
  "Variations: (1) swap bacon for diced pineapple and ham; (2) shrimp, then lime and chili oil.",
  "Tips: (1) Separate: cold rice, crumbled with wet hands. (2) Smoky: the 2-min untouched crust and a smoking pan. (3) Never soggy: no more than 2 cups per pan, and sauce to the hot edge, not the middle.",
].join("\n");

const n = [...text].length;
if (n < 1 || n > LIMIT) throw new Error(`entry is ${n} characters`);
const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, "entry.txt"), text);
