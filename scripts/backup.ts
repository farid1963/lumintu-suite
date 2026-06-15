import fs from "fs";
import path from "path";

const ROOT = process.cwd();

const backupRoot = path.join(
  ROOT,
  "backups"
);

const timestamp = new Date()
  .toISOString()
  .replace(/:/g, "-");

const backupFolder = path.join(
  backupRoot,
  timestamp
);

if (!fs.existsSync(backupRoot)) {
  fs.mkdirSync(
    backupRoot,
    { recursive: true }
  );
}

if (!fs.existsSync(backupFolder)) {
  fs.mkdirSync(
    backupFolder,
    { recursive: true }
  );
}

function copyIfExists(
  source: string,
  destination: string
) {
  if (
    fs.existsSync(source)
  ) {
    fs.cpSync(
      source,
      destination,
      {
        recursive: true,
      }
    );

    console.log(
      `[BACKUP] Copied ${source}`
    );
  }
}

copyIfExists(
  path.join(
    ROOT,
    "database"
  ),
  path.join(
    backupFolder,
    "database"
  )
);

copyIfExists(
  path.join(
    ROOT,
    "public",
    "uploads"
  ),
  path.join(
    backupFolder,
    "uploads"
  )
);

copyIfExists(
  path.join(
    ROOT,
    ".env.local"
  ),
  path.join(
    backupFolder,
    ".env.local"
  )
);

const manifest = {
  createdAt:
    new Date().toISOString(),

  app: "LUMINTU Suite",

  version: "2.0",

  backupFolder,
};

fs.writeFileSync(
  path.join(
    backupFolder,
    "manifest.json"
  ),
  JSON.stringify(
    manifest,
    null,
    2
  )
);

console.log(
  "[BACKUP] SUCCESS"
);

console.log(
  `[BACKUP] ${backupFolder}`
);