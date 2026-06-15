import bcrypt from "bcryptjs";

import db from "../lib/db";

async function main() {
  const password =
    await bcrypt.hash(
      "admin123",
      10
    );

  const existing =
    db.prepare(`
      SELECT id
      FROM members
      WHERE email = ?
    `).get(
      "admin@lumintu.com"
    );

  if (existing) {
    console.log(
      "Admin exists"
    );
    return;
  }

  db.prepare(`
    INSERT INTO members (
      name,
      email,
      password,
      role
    )
    VALUES (?, ?, ?, ?)
  `).run(
    "Administrator",
    "admin@lumintu.com",
    password,
    "admin"
  );

  console.log(
    "Admin created"
  );
}

main();