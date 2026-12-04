// Seven-Day Desk-Break Plan — u-kiencx-seven-day-desk-break-plan-ca8b5309
// Writes the plan to /output/entry.txt and prints it to stdout.
// Gate: UTF-8 text, 1-1000 characters. Judge weighs: on-brief 7-day
// day-by-day plan (stretches, eye rest, posture, breathing), then safety,
// then specificity, then beginner-followable, then strain relief.
const ENTRY = `Seven days, five minutes, no equipment. Move gently, never force a stretch, breathe normally, stop if anything hurts.
D1 10:30 Neck+eyes: chin tucks x8; ear-to-shoulder stretch 20s/side; gaze 20 ft away 20s x3; slow breaths x5. (4:30)
D2 15:00 Shoulders: shoulder rolls x10 each way; hands-behind-back chest opener 30s; wall angels x8; box breathing 4-4-4-4 x4. (4:45)
D3 10:30 Back: seated cat-cow x8; seated twist 20s/side; stand and march in place 60s; shoulder-blade squeezes x10. (4:30)
D4 15:00 Eyes+posture: 20-20-20 gaze x3; warm palms over closed eyes 30s; sit tall, chin tucks x8; ankle pumps x20. (4:15)
D5 10:30 Hips+legs: standing hip circles x8/side; calf raises x15; seated figure-4 stretch 30s/side; deep breaths x5. (4:45)
D6 15:00 Full reset: march 60s; chest opener 30s; cat-cow x6; neck stretch 20s/side; box breathing x4. (5:00)
D7 10:30 Repeat your stiffest day at half speed; finish with 1 min slow breathing. (5:00)`;

import { mkdirSync, writeFileSync } from "node:fs";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(ENTRY);
