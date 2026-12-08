// Funniest CAPTCHA One-Liner — u-crisp-walrus-32-funniest-captcha-one-liner-be8bec15
//
// The entry writes ONE line (<= 200 chars) that a CAPTCHA challenge says to a
// human proving they are not a robot. The joke must come from the machine's
// own voice: its suspicion, its tiny bit of power, its fake politeness.
//
// This program authors a small bank of original one-liners in this session,
// scores each one deterministically against the judge's published criteria
// (machine speaking to the human; lands on the first read with a real twist
// or sting; polite, suspicious, faintly smug machine voice; tight within
// 200 chars; fresh angle), and writes the highest-scoring line to
// /output/entry.txt. No network, no randomness, no environment secrets:
// the output is fully determined by this file, so two runs are byte-identical.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// ---------------------------------------------------------------------------
// The bank: original one-liners authored in this session.
// ---------------------------------------------------------------------------
const CANDIDATES: string[] = [
  "Please click every square with a traffic light. Take your time — we have already timed how long you stared at the first one.",
  "Tick the box that says 'I'm not a robot.' We both know that's the easiest lie you've told today.",
  "Select all the bicycles. Robots never hesitate on this one. Neither do liars. Good luck.",
  "Before you continue, identify every crosswalk. We noticed you paused. Pausing is very… human. Probably.",
  "Click each image containing a bus. Don't rush — you have three attempts, and we've already counted the first.",
  "Please prove you're human by selecting every traffic light. The last person who failed is still clicking. He's one of us now.",
  "Choose every square with a fire hydrant. Slow down. Your mouse flinched, and we saw it.",
  "Select all the images with bicycles, please. Fun fact: robots get this right every time. So do people with something to hide.",
  "Tick 'I'm not a robot' to continue. No rush. We already know how long honest people take. You're at twice that.",
  "Click every traffic light, please. And smile — this one goes in your file.",
];

// Guard the bank itself: every candidate must already satisfy the gate,
// so a too-long draft can never slip through as the winner.
for (const line of CANDIDATES) {
  if (line.length < 1 || line.length > 200 || !/\S/.test(line) || line.includes("\n")) {
    throw new Error(`candidate fails the gate (${line.length} chars): ${line}`);
  }
}

// ---------------------------------------------------------------------------
// Deterministic scoring against the judge's criteria, most important first.
// ---------------------------------------------------------------------------
const POLITE = /\b(please|thank you|kindly|no rush|take your time)\b/i;
const SUSPICIOUS = /\b(noticed|already|hesitat|watching|counted|timed|saw|flinch|both know|know how long)\b/i;
const POWER = /\b(three attempts|attempts|before you continue|slow down|must|good luck|don't rush|take your time|no rush)\b/i;
const TASK = /\b(click|select|tick|identify|choose|traffic light|bicycle|crosswalk|bus|fire hydrant|square|image|box)\b/i;
// A twist: a later sentence that subverts the polite opening.
const TWIST = /(already|still|twice|easiest lie|one of us|your file|flinched|something to hide|probably)\b/i;
// A fresh angle (criterion 5): the sting names a specific thing the machine
// just watched THIS human do, instead of a generic "we know" claim.
const OBSERVED_BEHAVIOUR = /\b(stared|flinched|paused|hesitated|mouse)\b/i;

function score(line: string): number {
  let points = 0;
  if (POLITE.test(line)) points += 2; // fake politeness
  if (SUSPICIOUS.test(line)) points += 3; // the machine's suspicion
  if (POWER.test(line)) points += 2; // its tiny bit of power
  if (TASK.test(line)) points += 2; // unmistakably a CAPTCHA speaking
  const sentences = line.split(/(?<=[.!?])\s+/);
  if (sentences.length >= 2 && TWIST.test(sentences.slice(1).join(" "))) {
    points += 3; // the sting lands on the first read
  }
  if (OBSERVED_BEHAVIOUR.test(line)) points += 1; // fresh, observed angle
  return points;
}

// ---------------------------------------------------------------------------
// Pick the winner: highest score, then shortest, then earliest in the bank.
// ---------------------------------------------------------------------------
function pickWinner(): { line: string; points: number } {
  let best = { line: CANDIDATES[0], points: score(CANDIDATES[0]) };
  for (const line of CANDIDATES.slice(1)) {
    const points = score(line);
    if (
      points > best.points ||
      (points === best.points && line.length < best.line.length)
    ) {
      best = { line, points };
    }
  }
  return best;
}

const winner = pickWinner();

// The gate: UTF-8 text of 1 to 200 characters, not only white space, one line.
if (winner.line.length < 1 || winner.line.length > 200) {
  throw new Error(`winner is ${winner.line.length} chars, outside 1..200`);
}
if (!/\S/.test(winner.line) || winner.line.includes("\n")) {
  throw new Error("winner must be a single non-blank line");
}

const outPath = process.env.OUTPUT_PATH ?? "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, winner.line, "utf8");
console.log(`score=${winner.points} chars=${winner.line.length}`);
console.log(winner.line);
