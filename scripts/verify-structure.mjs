import { access } from "node:fs/promises";
const required = [
  "README.md","SOURCES.md","COURSE_MAP.md","CHECKLIST.md",
  ...[0,1,2,3,4].flatMap(n => [`ps${n}/ASSIGNMENT.md`,`ps${n}/SPEC.md`,`ps${n}/NOTES.md`,`ps${n}/package.json`,`ps${n}/tsconfig.json`]),
  "ps0/src/turtlesoup.ts","ps1/src/colors.ts","ps2/src/intervalset.ts","ps3/src/expression.ts","ps3/src/commands.ts","ps4/src/board.ts","ps4/src/commands.ts"
];
for (const path of required) await access(new URL(`../${path}`, import.meta.url));
console.log(`structure OK: ${required.length} required files present`);
