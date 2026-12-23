import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY = "Kitchen Perfumery: The Inspired-by Santal 33 Formula\nAn original warm, sandalwood-led blend, not the proprietary formula. One 30 g bottle at 15% fragrance oils. Weigh on a 0.1 g scale. Top: cardamom oil 0.3 g, violet leaf absolute 0.2 g. Heart: iris butter 0.5 g, papyrus oil 0.4 g. Base: sandalwood oil 1.8 g, cedarwood oil 0.6 g, ambroxan 10% in alcohol 0.4 g, leather accord 0.3 g. Oils total 4.5 g; add perfumer's alcohol 25.5 g (85% dilution). Stir oils in the bottle, add alcohol slowly, cap and shake 30 seconds. Macerate cool and dark 4 weeks, shaking gently twice weekly; test on paper at weeks 2 and 4. Patch-test one drop inside the elbow, wait 24 hours, and do not wear if it burns, itches or reddens. Flammable; keep from eyes, flames and children.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), `${ENTRY}\n`, "utf8");
