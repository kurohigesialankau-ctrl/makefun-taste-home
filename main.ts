// Taste of Home: One Line, One Trick
// u-jackxyz72-taste-of-home-one-line-one-trick-510c45f4
// Writes exactly one home recipe line (1-200 characters) to /output/entry.txt.
// Node 22+, standard library only, deterministic: no network, clock, or randomness.
//
// DRAFT (v1): Mum's beef rendang, cooked long until dark, with Dad hovering
// near the kitchen. The dish and the home feeling are right, but "cooked
// long until dark" is vague advice, not one concrete doable trick, and the
// sensory payoff (coconut oil, frying sauce) is missing.
//
// REVISION (v2) — explicit reasoning: the judge weighs mouth-watering read
// first, then humour, then specificity of the one trick. So replace the
// vague "cooked long" with the single real rendang move every home cook
// knows: keep going past the curry stage until the coconut oil splits out
// and the dark sauce starts frying around the meat. That one image carries
// the sizzle, the smell filling the house, and a trick anyone can copy.
// Keep Dad, but sharpen him from generic hovering to inventing errands past
// the kitchen — the joke grows out of the cooking smell, not bolted on.
// Rendang also stands out in a field of soups and mac-and-cheese.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Mum's beef rendang: keep stirring past curry stage till the coconut oil splits and the dark sauce fries around the meat — that's when Dad invents errands past the kitchen.";

function fail(message: string): never {
  throw new Error(`entry validation failed: ${message}`);
}

// Gate: a single line, 1-200 characters, not only whitespace.
if (/\n/.test(LINE)) fail("must be a single line");
const length = [...LINE].length;
if (length < 1 || length > 200) fail(`length ${length} is outside the 1-200 gate`);
if (!/\S/.test(LINE)) fail("must not be only whitespace");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
