import db from "@/lib/db";

export async function transaction(
  callback: () => Promise<void> | void
) {
  db.prepare("BEGIN").run();

  try {
    await callback();

    db.prepare(
      "COMMIT"
    ).run();

    return true;
  } catch (error) {
    db.prepare(
      "ROLLBACK"
    ).run();

    throw error;
  }
}