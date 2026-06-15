import fs from "fs";
import path from "path";
import db from "@/lib/db";

export function ensureMigrationTable() {
  db.prepare(`
    CREATE TABLE IF NOT EXISTS migrations (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT UNIQUE,
      executedAt DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `).run();
}

export function getExecutedMigrations() {
  return db
    .prepare(`
      SELECT name
      FROM migrations
    `)
    .all() as {
    name: string;
  }[];
}

export function runMigrations() {
  ensureMigrationTable();

  const migrationDir =
    path.join(
      process.cwd(),
      "database",
      "migrations"
    );

  const files =
    fs.readdirSync(
      migrationDir
    );

  const executed =
    getExecutedMigrations().map(
      (m) => m.name
    );

  for (const file of files) {
    if (
      executed.includes(file)
    ) {
      continue;
    }

    const sql =
      fs.readFileSync(
        path.join(
          migrationDir,
          file
        ),
        "utf8"
      );

    db.exec(sql);

    db.prepare(`
      INSERT INTO migrations (
        name
      )
      VALUES (?)
    `).run(file);

    console.log(
      "Migration:",
      file
    );
  }
}