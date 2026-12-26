import { ALL_0STAR_PATH_A } from "./phase3-lessons/all-0star-path-a";
import { ALL_0STAR_PATH_B } from "./phase3-lessons/all-0star-path-b";
import { seedLessonBatch } from "./phase3-lessons/seed-runner";

seedLessonBatch("ALL-0STAR-PATH", [...ALL_0STAR_PATH_A, ...ALL_0STAR_PATH_B], 5).catch((err) => {
  console.error("Seed 0-star Path failed:", err);
  process.exit(1);
});
