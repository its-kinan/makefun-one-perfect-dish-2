import { mkdirSync, writeFileSync } from "node:fs";

// One perfect Indonesian dish: Rendang Sapi. Deterministic — no network,
// no clock, no randomness. Writes the recipe to /output/entry.txt
// (or $MAKEFUN_OUTPUT_DIR/entry.txt).
const RECIPE = `RENDANG SAPI — slow-braised beef in spiced coconut milk (serves 4).

Beef 500g chuck, cut in 4cm cubes. Coconut milk 400ml (1 can). Spice paste: 8 shallots, 4 garlic cloves, 3 dried red chillies, 2cm ginger, 2cm galangal, 2cm fresh turmeric, 1 stalk lemongrass, 3 kaffir lime leaves, 1 tsp ground coriander, 1 tbsp tamarind paste, 1 tsp salt, 1 tsp palm sugar.

Blend the paste with a splash of water. Fry in 2 tbsp oil over medium heat until fragrant and the oil separates, about 5 minutes. Add the beef and coconut milk, bring to a gentle boil, then lower to the barest simmer. Cook uncovered 2.5-3 hours, stirring every 20 minutes and adding a splash of water if it catches, until the sauce thickens, darkens to a deep brown, and the beef yields to a fork. Taste and adjust salt and tamarind.

Serve with steamed rice. The beef is dark and caramelised at the edges, the sauce a glossy spice paste smelling of lemongrass and toasted coconut — rich, warm, worth every hour.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, RECIPE, "utf8");
