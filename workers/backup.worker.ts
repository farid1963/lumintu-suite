import { exec } from "child_process";

function runBackup() {
  console.log(
    "[BACKUP] Running..."
  );

  exec(
    "npm run backup",
    (
      error,
      stdout,
      stderr
    ) => {
      if (error) {
        console.error(
          error
        );

        return;
      }

      console.log(
        stdout
      );

      if (stderr) {
        console.error(
          stderr
        );
      }
    }
  );
}

runBackup();

setInterval(
  runBackup,
  1000 *
    60 *
    60 *
    24
);

console.log(
  "[BACKUP WORKER] Started"
);