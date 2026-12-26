import { ALL_0STAR_PHARM_A } from "./phase3-lessons/all-0star-pharm-a";
import { ALL_0STAR_PHARM_B } from "./phase3-lessons/all-0star-pharm-b";
import { seedLessonBatch } from "./phase3-lessons/seed-runner";

seedLessonBatch("ALL-0STAR-PHARM", [...ALL_0STAR_PHARM_A, ...ALL_0STAR_PHARM_B], 5).catch((err) => {
  console.error("Seed 0-star Pharm failed:", err);
  process.exit(1);
});
