import { ALL_2STAR_PATH_A } from "./phase3-lessons/all-2star-path-a";
import { ALL_2STAR_PATH_B } from "./phase3-lessons/all-2star-path-b";
import { ALL_2STAR_PHARM_A } from "./phase3-lessons/all-2star-pharm-a";
import { ALL_2STAR_PHARM_B } from "./phase3-lessons/all-2star-pharm-b";
import { ALL_2STAR_MICRO_A } from "./phase3-lessons/all-2star-micro-a";
import { ALL_2STAR_MICRO_B } from "./phase3-lessons/all-2star-micro-b";
import { seedLessonBatch } from "./phase3-lessons/seed-runner";

const ALL_2STAR = [
  ...ALL_2STAR_PATH_A,
  ...ALL_2STAR_PATH_B,
  ...ALL_2STAR_PHARM_A,
  ...ALL_2STAR_PHARM_B,
  ...ALL_2STAR_MICRO_A,
  ...ALL_2STAR_MICRO_B,
];

seedLessonBatch("ALL-2STAR", ALL_2STAR, 4).catch((err) => {
  console.error("Seed 2-star failed:", err);
  process.exit(1);
});
