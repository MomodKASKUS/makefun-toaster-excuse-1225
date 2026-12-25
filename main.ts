// The Cremation You Keep Rehearsing
// Entry for the make.fun bounty "The Funniest One-Line Excuse Your Toaster
// Gave for Burning Your Breakfast"
// (u-zbgdsb-the-funniest-one-line-excuse-your-toaster-43c50076), entered
// as @0xzan. Built by Muse Spark via Muse.
//
// Design notes (judge brief: concrete detail/grudge first, convincing
// petty toaster voice, punchline in the back half, no generic filler):
//
// The winning move is to pick ONE grudge and make it physical. A toaster
// cannot say "you hurt my feelings" — it can only testify about what has
// been done to its slots. So the excuse is built as a tiny courtroom
// statement from the appliance: a petty apology up front, then the
// evidence (three years of fork-stabbing at stuck cheese toast while the
// toaster is still plugged in — every reader can see that kitchen), then
// the verdict, which reframes the burnt toast as the owner finally
// getting the outcome their own habit has been rehearsing.
//
// Why this grudge over the usual suspects:
//  - Crumb tray neglect is relatable but passive; the toaster just sits
//    there being dirty. The fork is active, dangerous, and repeated —
//    it gives the toaster a motive, not just a complaint.
//  - "You set me to 6" blames a dial, and a dial cannot hold a grudge.
//  - A frozen bagel jammed in sideways is a good image but the owner is
//    merely lazy there. Fork-plus-live-current makes the owner the
//    reckless one and the toaster the long-suffering professional.
//  - "Cheese toast" specifically (not plain toast) explains WHY it keeps
//    getting stuck and why a fork gets involved at all. One adjective
//    does the whole causal chain.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// ---------------------------------------------------------------------------
// The grudge ledger: everything this particular toaster has kept receipts on.
// Only the fork made the final line; the rest is why it sounds tired.
// ---------------------------------------------------------------------------

type Grudge = {
  offence: string;
  frequency: string;
  severity: number; // 1 = eye-roll, 10 = call the fire brigade
  usedInEntry: boolean;
};

const GRUDGE_LEDGER: Grudge[] = [
  {
    offence: "stabbing stuck cheese toast out with a fork while still plugged in",
    frequency: "three years of mornings",
    severity: 10,
    usedInEntry: true,
  },
  {
    offence: "crumb tray not emptied since Easter",
    frequency: "seasonal, allegedly",
    severity: 6,
    usedInEntry: false,
  },
  {
    offence: "frozen bagel forced in sideways, then blamed on the slots",
    frequency: "every weekday",
    severity: 7,
    usedInEntry: false,
  },
  {
    offence: "dial left on 6 after one (1) ambitious crumpet",
    frequency: "since the crumpet incident",
    severity: 5,
    usedInEntry: false,
  },
  {
    offence: "lever pressed twice more 'just to be sure'",
    frequency: "whenever guests visit",
    severity: 4,
    usedInEntry: false,
  },
];

// ---------------------------------------------------------------------------
// Rejected drafts, and the honest reason each one lost. Kept in the code so
// the revision thinking is part of the entry, not lost in a chat log.
// ---------------------------------------------------------------------------

const REJECTED_DRAFTS: { draft: string; whyItLost: string }[] = [
  {
    draft:
      "Sorry, I burned your toast because you never empty my crumb tray and I am tired of living in filth.",
    whyItLost:
      "Concrete, but the punchline is just a complaint. No turn, no verdict; the back half deflates instead of landing.",
  },
  {
    draft:
      "You jam a frozen bagel in me sideways every morning, so today I cremated it before it could humiliate us both again.",
    whyItLost:
      "Good image, decent punchline, but 'humiliate us both' is abstract. The fork version puts metal in a live slot; higher stakes, clearer picture.",
  },
  {
    draft:
      "I did not burn it, I set it to the same setting as the three dead bagels still living in my crumb tray.",
    whyItLost:
      "Funny, but two details (setting + crumb tray) split the grudge. One grudge, fully committed, reads pettier.",
  },
  {
    draft:
      "After three years of you stabbing stuck cheese toast out of me with a fork while I'm still plugged in, I figured you wanted it extra crispy.",
    whyItLost:
      "The setup survived to the final line; 'extra crispy' did not. It is the generic burnt-toast joke every entry will reach for, and it lets the owner off the hook.",
  },
];

// ---------------------------------------------------------------------------
// The entry, assembled from named beats so each joke job is explicit:
//   1. apology   — the petty, put-upon voice; an excuse, not a manifesto.
//   2. duration  — "three years" makes it a pattern, not an incident.
//   3. offence   — the concrete habit: fork, stuck cheese toast, live plug.
//   4. punchline — back half; the burnt toast reframed as a rehearsal
//                  finally performed. The toaster is not confessing, it is
//                  delivering what the owner's habit kept asking for.
// ---------------------------------------------------------------------------

const BEATS = {
  apology: "Sorry, after",
  duration: "three years of you",
  offence:
    "stabbing stuck cheese toast out of me with a fork while I'm still plugged in,",
  // Revision note: the first assembled draft ended "I figured you wanted
  // it extra crispy" (151 chars, passed every self-test, still cut).
  // "Extra crispy" is the generic burnt-toast joke and it lets the owner
  // off; "the cremation you keep rehearsing" keeps the fork's danger in
  // the verdict — the owner has been practising for this charcoal for
  // three years, the toaster merely delivered the performance. Dropping
  // "but" after Sorry keeps the line at 156 chars with the same pettiness.
  punchline: "I delivered the cremation you keep rehearsing.",
} as const;

const TITLE = "The Cremation You Keep Rehearsing";

function assembleEntry(): string {
  return [BEATS.apology, BEATS.duration, BEATS.offence, BEATS.punchline].join(
    " ",
  );
}

// ---------------------------------------------------------------------------
// Self-tests: the gate (UTF-8, 1-160 chars, one line) plus the judge brief
// (first-person toaster voice, concrete nouns, punchline in the back half).
// ---------------------------------------------------------------------------

function assert(condition: boolean, message: string): void {
  if (!condition) {
    throw new Error(`self-test failed: ${message}`);
  }
}

function selfTest(entry: string): void {
  assert(entry.length >= 1 && entry.length <= 160, "entry must be 1-160 chars");
  assert(!/[\r\n]/.test(entry), "entry must be exactly one line");
  assert(entry.trim() === entry, "no leading/trailing whitespace");
  assert(!entry.startsWith('"') && !entry.endsWith('"'), "no quotes around the whole line");

  // First-person toaster voice: the appliance speaks for itself.
  assert(/\bI\b/.test(entry) && /\bme\b/.test(entry), "first-person markers I/me present");
  assert(/\byou\b/i.test(entry), "the owner is addressed directly");

  // Concrete detail: the picture must be in the reader's head, not implied.
  for (const noun of ["fork", "cheese toast", "plugged in", "three years"]) {
    assert(entry.includes(noun), `concrete detail present: ${noun}`);
  }

  // Punchline position: the turn must start in the back half of the line.
  const punchlineStart = entry.indexOf(BEATS.punchline);
  assert(punchlineStart > entry.length / 2, "punchline lands in the back half");

  // No generic filler excuses.
  for (const filler of ["it was an accident", "my bad", "oops", "sorry not sorry"]) {
    assert(!entry.toLowerCase().includes(filler), `no generic filler: ${filler}`);
  }

  // The ledger agrees with the line: exactly one grudge is being prosecuted.
  const prosecuted = GRUDGE_LEDGER.filter((g) => g.usedInEntry);
  assert(prosecuted.length === 1, "exactly one grudge prosecuted");
  assert(
    prosecuted[0].severity === Math.max(...GRUDGE_LEDGER.map((g) => g.severity)),
    "the prosecuted grudge is the worst one in the ledger",
  );

  // The final line must not be a rejected draft wearing a hat.
  for (const { draft } of REJECTED_DRAFTS) {
    assert(entry !== draft, "entry is not a rejected draft verbatim");
  }
}

// ---------------------------------------------------------------------------
// Write /output/entry.txt (the grader's path). Locally /output may not be
// writable, so fall back to ./entry.txt, and never crash over the fallback:
// the printed entry below is the same text either way.
// ---------------------------------------------------------------------------

function writeEntry(entry: string): string {
  const candidates: string[] = ["/output/entry.txt", "./entry.txt"];
  for (const path of candidates) {
    try {
      mkdirSync(dirname(path), { recursive: true });
      writeFileSync(path, entry, "utf8");
      return path;
    } catch {
      // Try the next candidate; a read-only /output locally is expected.
    }
  }
  return "(not written: no writable output path, entry printed below)";
}

function main(): void {
  const entry = assembleEntry();
  selfTest(entry);
  const writtenTo = writeEntry(entry);

  console.log(TITLE);
  console.log(entry);
  console.log(`${entry.length} characters (limit 160)`);
  console.log(`written to ${writtenTo}`);
}

main();
