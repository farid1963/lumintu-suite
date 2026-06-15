import fs from "fs";
import path from "path";

const backup =
  process.argv[2];

if (!backup) {
  console.log(
    "Usage: npm run restore backup.sqlite"
  );

  process.exit(1);
}

const backupPath =
  path.join(
    process.cwd(),
    "backups",
    backup
  );

const dbPath =
  path.join(
    process.cwd(),
    "database.sqlite"
  );

fs.copyFileSync(
  backupPath,
  dbPath
);

console.log(
  "Database restored"
);