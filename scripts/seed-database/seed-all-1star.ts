import { ALL_1STAR_PATH_A } from "./phase3-lessons/all-1star-path-a";
import { ALL_1STAR_PATH_B } from "./phase3-lessons/all-1star-path-b";
import { ALL_1STAR_PHARM } from "./phase3-lessons/all-1star-pharm";
import { ALL_1STAR_MICRO_A } from "./phase3-lessons/all-1star-micro-a";
import { ALL_1STAR_MICRO_B } from "./phase3-lessons/all-1star-micro-b";
import { seedLessonBatch } from "./phase3-lessons/seed-runner";

const ALL_1STAR = [
  ...ALL_1STAR_PATH_A,
  ...ALL_1STAR_PATH_B,
  ...ALL_1STAR_PHARM,
  ...ALL_1STAR_MICRO_A,
  ...ALL_1STAR_MICRO_B,
];

seedLessonBatch("ALL-1STAR", ALL_1STAR, 5).catch((err) => {
  console.error("Seed 1-star failed:", err);
  process.exit(1);
});
