import { ALL_0STAR_MICRO_A } from "./phase3-lessons/all-0star-micro-a";
import { ALL_0STAR_MICRO_B } from "./phase3-lessons/all-0star-micro-b";
import { seedLessonBatch } from "./phase3-lessons/seed-runner";

seedLessonBatch("ALL-0STAR-MICRO", [...ALL_0STAR_MICRO_A, ...ALL_0STAR_MICRO_B], 5).catch((err) => {
  console.error("Seed 0-star Micro failed:", err);
  process.exit(1);
});
