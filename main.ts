// Your Wallet's One-Line Yelp Review of Your Spending — make.fun entry.
// Writes one funny line (at most 199 characters) to /output/entry.txt.
// The wallet rates its owner two stars: lattes, forgotten subscriptions,
// an untouched gym, and 2 a.m. crypto rebranded as tuition.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "★★☆☆☆ I fund $18 oat lattes, three streaming apps he forgot he pays for, a gym he only tours, and 2 a.m. crypto he calls tuition — I'm not a wallet, I'm a crime scene with receipts.";

if ([...line].length > 199) {
  throw new Error("line is over 199 characters");
}

try {
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", line + "\n", "utf8");
} catch {
  writeFileSync("entry.txt", line + "\n", "utf8");
}
console.log(line);
