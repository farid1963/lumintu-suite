import { writeFile } from "fs/promises";
import { existsSync, mkdirSync } from "fs";
import path from "path";
import crypto from "crypto";

const MAX_FILE_SIZE =
  1024 * 1024 * 100; // 100MB

const ALLOWED_EXTENSIONS = [
  ".jpg",
  ".jpeg",
  ".png",
  ".webp",
  ".gif",
  ".zip",
  ".rar",
  ".7z",
  ".pdf",
  ".txt",
  ".doc",
  ".docx",
  ".xlsx",
  ".xls",
];

export async function POST(
  request: Request
) {
  try {
    const data =
      await request.formData();

    const file = data.get(
      "file"
    ) as File | null;

    if (!file) {
      return Response.json(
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

    if (
      file.size >
      MAX_FILE_SIZE
    ) {
      return Response.json(
        {
          success: false,
          message:
            "File too large",
        },
        {
          status: 400,
        }
      );
    }

    const extension =
      path.extname(
        file.name
      ).toLowerCase();

    if (
      !ALLOWED_EXTENSIONS.includes(
        extension
      )
    ) {
      return Response.json(
        {
          success: false,
          message:
            "File type not allowed",
        },
        {
          status: 400,
        }
      );
    }

    const uploadDir =
      path.join(
        process.cwd(),
        "public",
        "uploads",
        "products"
      );

    if (
      !existsSync(uploadDir)
    ) {
      mkdirSync(
        uploadDir,
        {
          recursive: true,
        }
      );
    }

    const bytes =
      await file.arrayBuffer();

    const buffer =
      Buffer.from(bytes);

    const filename =
      `${Date.now()}-${crypto.randomUUID()}${extension}`;

    const filepath =
      path.join(
        uploadDir,
        filename
      );

    await writeFile(
      filepath,
      buffer
    );

    return Response.json({
      success: true,
      filename,
      path:
        `/uploads/products/${filename}`,
      size: file.size,
    });
  } catch (error) {
    console.error(
      "UPLOAD ERROR",
      error
    );

    return Response.json(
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