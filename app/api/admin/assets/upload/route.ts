import { NextRequest, NextResponse } from "next/server";
import path from "path";
import fs from "fs/promises";
import { query } from "@/lib/postgres";

export async function POST(
  request: NextRequest
) {
  try {
    const formData =
      await request.formData();

    const file =
      formData.get(
        "file"
      ) as File | null;

    if (!file) {
      return NextResponse.json(
        {
          success: false,
          message:
            "No file uploaded",
        },
        {
          status: 400,
        }
      );
    }

    const bytes =
      await file.arrayBuffer();

    const buffer =
      Buffer.from(bytes);

    const uploadDir =
      path.join(
        process.cwd(),
        "public",
        "uploads"
      );

    await fs.mkdir(
      uploadDir,
      {
        recursive: true,
      }
    );

    const timestamp =
      Date.now();

    const safeName =
      file.name.replace(
        /\s+/g,
        "-"
      );

    const filename =
      `${timestamp}-${safeName}`;

    const filepath =
      path.join(
        uploadDir,
        filename
      );

    await fs.writeFile(
      filepath,
      buffer
    );

    const url =
      `/uploads/${filename}`;

    const extension =
      path.extname(
        file.name
      );

    let category =
      "file";

    if (
      file.type.startsWith(
        "image/"
      )
    ) {
      category = "image";
    } else if (
      file.type.startsWith(
        "video/"
      )
    ) {
      category = "video";
    } else if (
      file.type.includes(
        "pdf"
      )
    ) {
      category =
        "document";
    } else if (
      [
        ".zip",
        ".rar",
        ".7z",
      ].includes(
        extension.toLowerCase()
      )
    ) {
      category =
        "archive";
    }

    const result =
      await query(
        `
        INSERT INTO media (
          filename,
          originalName,
          mimeType,
          extension,
          size,
          category,
          url
        )
        VALUES (
          $1,$2,$3,$4,$5,$6,$7
        )
        RETURNING id
        `,
        [
          filename,
          file.name,
          file.type,
          extension,
          file.size,
          category,
          url,
        ]
      );

    return NextResponse.json({
      success: true,
      id:
        result.rows[0]?.id,
      url,
      filename,
    });
  } catch (error) {
    console.error(
      error
    );

    return NextResponse.json(
      {
        success: false,
        message:
          "Upload failed",
      },
      {
        status: 500,
      }
    );
  }
}