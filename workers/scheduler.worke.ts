// workers/scheduler.worker.ts

import { addAnalyticsJob } from "@/lib/queue";

async function scheduler() {
  console.log(
    "[SCHEDULER] Running scheduled tasks..."
  );

  await addAnalyticsJob(
    "daily-system-health",
    {
      timestamp: new Date().toISOString(),
    }
  );
}

setInterval(
  scheduler,
  1000 * 60 * 5
);

scheduler();

console.log(
  "[SCHEDULER] Started"
);