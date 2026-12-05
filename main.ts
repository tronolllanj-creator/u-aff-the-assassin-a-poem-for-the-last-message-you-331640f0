// u-aff-the-assassin-a-poem-for-the-last-message-you-331640f0: one poem about the last message never sent, written to entry.txt.
import { writeFileSync } from 'node:fs';
import { join } from 'node:path';

const lines = [
  "The thumb knows the way",
  "even in the dark room",
  "when the ceiling fan makes a shadow",
  "like a turning page.",
  "",
  "It hovers",
  "over the green glass sphere of the send button",
  "a moth against a porch light.",
  "The air thickens.",
  "The phone grows heavy in the palm",
  "as lead or wet wool.",
  "",
  "What it held inside",
  "was only three small words:",
  "I am sorry, come back,",
  "the floorboards still cold",
  "where your shoes used to wait.",
  "",
  "One twitch",
  "and the sentence goes loose",
  "into the wires",
  "under the street.",
  "I pull the thumb back.",
  "The screen goes black.",
  "",
  "Morning arrives",
  "without any weather at all,",
  "just the pale milk of light",
  "on the kitchen table",
  "and the empty kettle.",
  "",
  "Weeks later, the draft",
  "sits like a folded coat",
  "in an unlit closet,",
  "waiting for a winter",
  "that has already passed.",
  "",
  "My own face looks up",
  "like a drowned man",
  "seen through ice."
];

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
const filePath = join(outputDir, 'entry.txt');
writeFileSync(filePath, lines.join('\n'), 'utf8');
