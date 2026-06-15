import db from "@/lib/db";

export async function GET() {
  try {
    const media = db
      .prepare(
        `
        SELECT *
        FROM media
        ORDER BY id DESC
      `
      )
      .all();

    return Response.json({
      success: true,
      media,
    });
  } catch (error) {
    console.error(error);

    return Response.json(
      {
        success: false,
        message:
          "Failed load media",
      },
      {
        status: 500,
      }
    );
  }
}

export async function POST(
  request: Request
) {
  try {
    const body =
      await request.json();

    const {
      filename,
      originalName,
      mimeType,
      extension,
      size,
      category,
      url,
      uploadedBy,
    } = body;

    if (!filename || !url) {
      return Response.json(
        {
          success: false,
          message:
            "Filename and URL are required",
        },
        {
          status: 400,
        }
      );
    }

    const result = db
      .prepare(
        `
        INSERT INTO media (
          filename,
          originalName,
          mimeType,
          extension,
          size,
          category,
          url,
          uploadedBy
        )
        VALUES (
          ?, ?, ?, ?, ?,
          ?, ?, ?
        )
      `
      )
      .run(
        filename,
        originalName || filename,
        mimeType || "",
        extension || "",
        Number(size) || 0,
        category || "file",
        url,
        uploadedBy || null
      );

    const media = db
      .prepare(
        `
        SELECT *
        FROM media
        WHERE id = ?
      `
      )
      .get(
        Number(
          result.lastInsertRowid
        )
      );

    return Response.json({
      success: true,
      media,
    });
  } catch (error) {
    console.error(error);

    return Response.json(
      {
        success: false,
        message:
          "Failed create media",
      },
      {
        status: 500,
      }
    );
  }
}