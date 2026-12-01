import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One line, a horoscope for a programmer, under 160 characters.
// Horoscope frame up front (Saturn warns...), second person, a forecast
// about the week ahead — and the twist lands in the last few words:
// the "stranger" on your branch is you, at 2 a.m.
function buildHoroscope(): string {
  const frame = "Saturn warns a stranger will push to your branch this week";
  const twist = "it is you, at 2 a.m., with no memory of it.";
  return `${frame} \u2014 ${twist}`;
}

const HOROSCOPE = buildHoroscope();

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), HOROSCOPE, "utf8");
