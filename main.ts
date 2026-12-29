import { writeFileSync } from "node:fs";

const line = "We only clicked the lock because you keep calling us 'spare keys' in front of the car key.";

writeFileSync("/output/entry.txt", line + "\n");
