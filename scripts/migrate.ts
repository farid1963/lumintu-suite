import {
  runMigrations,
} from "../lib/migrations";

async function main() {
  runMigrations();

  console.log(
    "Migrations completed"
  );
}

main();