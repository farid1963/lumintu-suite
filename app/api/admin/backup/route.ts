import fs from "fs";
import path from "path";

export async function POST() {
  try {
    const source =
      path.join(
        process.cwd(),
        "database.sqlite"
      );

    const backupDir =
      path.join(
        process.cwd(),
        "backups"
      );

    if (
      !fs.existsSync(
        backupDir
      )
    ) {
      fs.mkdirSync(
        backupDir
      );
    }

    const file =
      `backup-${Date.now()}.sqlite`;

    fs.copyFileSync(
      source,
      path.join(
        backupDir,
        file
      )
    );

    return Response.json({
      success: true,
      file,
    });
  } catch {
    return Response.json(
      {
        success: false,
      },
      {
        status: 500,
      }
    );
  }
}