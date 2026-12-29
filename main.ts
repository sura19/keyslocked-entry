// Keys Locked: the keys explain themselves in one sentence.
// Node 22, standard library only, no network.
import { mkdirSync, writeFileSync } from "node:fs";

const excuse =
  "Sorry, but we saw 'new deadbolt, Saturday' circled twice on your fridge list and locked ourselves in for one last night as the keys you still need.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", excuse, "utf8");
