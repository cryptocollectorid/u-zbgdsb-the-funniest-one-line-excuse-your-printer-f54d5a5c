// SPDX-License-Identifier: MIT
//
// Candidates considered (one line, <=160 chars, first-person printer voice):
//
// A. "Sorry, I jammed again because printers just hate Mondays and deadlines."
//    Loses: generic. No concrete page/cartridge/moment, punchline is a
//    greeting-card slogan, could be pasted onto any machine.
//
// B. "I ate page 3 of your boarding pass because I was hungry and nervous."
//    Loses: concrete page, but "hungry" is cartoonish, no petty motive,
//    no deadline pressure, punchline lands too early and flat.
//
// C. "Your 200-page report scared me, so I stopped at page 199 out of spite."
//    Loses: good spite and a specific page, but no cartridge detail and
//    the worst-moment timing is implied rather than smelled/sensed.
//
// D. "I jammed on page 47 because I smelled your 8 a.m. deadline, my cyan is at 2%, and I refuse to die for a bibliography."
//    WINNER: specific page (47), deadline the printer literally smells,
//    petty cartridge grievance (cyan at 2%), and the punchline is saved
//    for the back half ("refuse to die for a bibliography") — the least
//    heroic possible hill, which is what makes it funny. First person,
//    one line, no wrapping quotes, no explanation.
//
// E. "Low toner, paper jam, error 13 — pick one, I am having a whole day."
//    Loses: list format reads like a status screen, not an excuse;
//    voice is sassy but nothing is at stake for the human.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const entry =
  "I jammed on page 47 because I smelled your 8 a.m. deadline, my cyan is at 2%, and I refuse to die for a bibliography.";

function validate(line: string): void {
  if (line.length < 1 || line.length > 160) {
    throw new Error(`entry must be 1-160 chars, got ${line.length}`);
  }
  if (/[\u0000-\u001f\u007f]/.test(line)) {
    throw new Error("entry contains control characters");
  }
  if (line !== line.trim()) {
    throw new Error("entry has leading/trailing whitespace");
  }
  if (line.includes("  ")) {
    throw new Error("entry contains double spaces");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be a single line");
  }
}

validate(entry);

let outPath = "/output/entry.txt";
try {
  mkdirSync(dirname(outPath), { recursive: true });
  writeFileSync(outPath, entry + "\n", "utf8");
} catch {
  outPath = "./entry.txt";
  writeFileSync(outPath, entry + "\n", "utf8");
}

console.log(entry);
console.log(`${entry.length} chars -> ${outPath}`);
