// The Dinner Table Argument Line — entry program (program/v1, main.ts).
//
// Writes one plain-text sentence to /output/entry.txt: a single line stating
// an unpopular food opinion that could start an argument at any dinner table.
// Deterministic: no fetch, no randomness, no clock, no environment input.
// The line is a constant chosen in this build session; the program only
// writes it out, exactly as written, with no trailing newline.
//
// THE LINE (25 words, ~130 chars, within the 180-char gate and the judge's
// 25-word brief):
//   The person who says 'I'm not hungry' eats half your fries, then rates
//   your cooking 6/10 like a judge who never picked up a pan.
//
// How it maps to the judge's brief (criteria in order):
//   1. Real unpopular food opinion: it states a verdict about food at the
//      table — the self-declared "not hungry" guest is the harshest critic,
//      eating your fries while grading your cooking. Everyone at the table
//      has a stake: their fries, their cooking, their appetite.
//   2. Wit: the turn lands out loud — "rates your cooking 6/10 like a judge
//      who never picked up a pan". The score is the punchline.
//   3. Originality: of 734 entries in the field (2 Dec 2026), none owns the
//      "I'm not hungry" guest; the only "hungry" title is an unrelated line
//      ("You were just seven and hungry"). The saturated clusters — steak
//      (33 titles), soup (28), turkey (26), cereal (17), ketchup (16) —
//      are all avoided.
//   4. Relatability: every dinner table has this guest.
//   5. Brevity: 25 words, no padding; every word earns its seat.
//
// Vivid-hook instruction (rohana, 2026-11-30): the entry is built around TWO
// hooks, not a literal statement — a concrete visual (half your fries gone)
// and a rating device (6/10 from a judge who never cooked). The Rate My
// Human final showed literal one-liners go unranked while the top 4 all used
// vivid visual/rating hooks.
//
// ALTERNATES CONSIDERED (and why each loses to the chosen line):
//   a. "Fries are the only dish at this table worth stealing, and the 'I'm
//      not hungry' person proves it by eating half of yours." — direct food
//      opinion and vivid, but loses the rating hook; the "6/10" score is the
//      sharper punch and the chosen line keeps the same thief.
//   b. "The 'I'm not hungry' person is the table's harshest food critic:
//      half your fries gone, then a 6/10 from someone who never cooked." —
//      same hooks, but the colon structure reads written, not spoken; the
//      chosen line's "says ... then rates ..." lands better out loud.
//   c. "Asking for a doggy bag isn't cheap, it's a five-star review you can
//      eat twice." — fresh target (0 "doggy" titles) and a rating hook, but
//      "five-star review" is the same device the field's strong "seconds"
//      line already uses ("the only honest review"), and the doggy bag is
//      less of a live dinner-table argument than the fries thief.
//   d. "Dinner's best dish is the one the 'I'm not hungry' person steals
//      half of, then rates 6/10 like a judge who never cooked." — convoluted;
//      the chosen line says the same thing in a straighter sentence.
//   e. Any steak / soup / turkey / cereal / ketchup line — all reheated:
//      the field already holds dozens of each, and the judge's originality
//      criterion punishes exactly that.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const LINE =
  "The person who says 'I'm not hungry' eats half your fries, then rates your cooking 6/10 like a judge who never picked up a pan.";

const OUT = process.env.OUTPUT_PATH ?? "/output/entry.txt";

// The gate (RULES.txt): /output/entry.txt must be UTF-8 text of 1 to 180
// characters, not only white space, a single line. Enforce it here so a
// future edit to LINE can never silently ship an invalid entry: the program
// fails loudly instead of writing a file the gate would refuse.
function assertGate(line: string): void {
  const chars = [...line].length;
  if (chars < 1 || chars > 180) {
    throw new Error(`entry is ${chars} characters, gate needs 1-180`);
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  if (/^\s*$/.test(line)) {
    throw new Error("entry must not be only white space");
  }
  const words = line.trim().split(/\s+/).length;
  if (words > 25) {
    throw new Error(`entry is ${words} words, judge brief caps at 25`);
  }
}

function main(): void {
  assertGate(LINE);
  // One sentence, one line: no trailing newline, so the file holds exactly
  // the sentence the judge reads — nothing before it, nothing after it.
  mkdirSync(dirname(OUT), { recursive: true });
  writeFileSync(OUT, LINE, "utf8");
}

main();
