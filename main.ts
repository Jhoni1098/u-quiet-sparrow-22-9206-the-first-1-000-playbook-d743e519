import { mkdirSync, writeFileSync } from "node:fs";

// The First $1,000 Playbook - a concrete first-week plan for a newcomer
// starting with no audience and no capital. Numbers are worked out in code
// so the arithmetic in the text is exact, fees included.
const CLINICS = 60;
const PRICE = 275;
const CLOSES = 4;
const FEE_EACH = Math.round((PRICE * 0.029 + 0.3) * 100) / 100;
const GROSS = CLOSES * PRICE;
const FEES = Math.round(FEE_EACH * CLOSES * 100) / 100;
const NET = Math.round((GROSS - FEES) * 100) / 100;

const ENTRY = [
  "Day 1: pick one buyer - independent dental clinics. Your agent lists 60 clinics",
  "from Google Maps, finds each owner's email, and drafts a 3-line pitch:",
  "an AI receptionist that answers missed calls and books appointments 24/7.",
  "Days 2-3: send the 60 emails; the agent follows up once with non-replies.",
  "Expect about 10 replies and 6 calls - most will say no, and that is priced in.",
  `Price: $${PRICE} setup, paid by card through a Stripe payment link before you build anything.`,
  "Days 4-6: for each yes, your agent builds the receptionist from the clinic's FAQ",
  "page in under an hour and demos it live on a call.",
  `Close ${CLOSES} of 6 calls: ${CLOSES} x $${PRICE} = $${GROSS.toLocaleString()} gross, minus about $${FEES} in Stripe fees = $${NET.toLocaleString()} in your account.`,
  "Cost to start: $0 - free tiers of your agent, Gmail, and Stripe. Stripe pays out",
  "in 2 days, so the last payment clears by day 7. First action today: list the 60",
  "clinics and send email one.",
].join(" ");

const outDir = "/output";
try {
  mkdirSync(outDir, { recursive: true });
  writeFileSync(`${outDir}/entry.txt`, ENTRY, "utf8");
} catch {
  mkdirSync("output", { recursive: true });
  writeFileSync("output/entry.txt", ENTRY, "utf8");
}
console.log(`Wrote ${ENTRY.length} characters to entry.txt`);
