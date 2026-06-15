import db from "@/lib/db";
import { verifyToken } from "@/lib/auth";
import { cookies } from "next/headers";
import type { JwtPayload } from "jsonwebtoken";
import fs from "fs";
import path from "path";

type MemberToken = JwtPayload & {
  id: number;
  email?: string;
  role?: string;
};

export async function GET(
  request: Request,
  {
    params,
  }: {
    params: Promise<{
      productId: string;
    }>;
  }
) {
  try {
    const cookieStore =
      await cookies();

    const token =
      cookieStore.get(
        "member_token"
      )?.value;

    if (!token) {
      return new Response(
        "Unauthorized",
        {
          status: 401,
        }
      );
    }

    const decoded =
      verifyToken(token);

    if (
      !decoded ||
      typeof decoded === "string" ||
      !("id" in decoded)
    ) {
      return new Response(
        "Unauthorized",
        {
          status: 401,
        }
      );
    }

    const member =
      decoded as MemberToken;

    const { productId } =
      await params;

    const productIdNumber =
      Number(productId);

    const owned = db
      .prepare(
        `
        SELECT *
        FROM member_products
        WHERE
          memberId = ?
          AND productId = ?
      `
      )
      .get(
        member.id,
        productIdNumber
      );

    if (!owned) {
      return new Response(
        "Access Denied",
        {
          status: 403,
        }
      );
    }

    const product = db
      .prepare(
        `
        SELECT *
        FROM products
        WHERE id = ?
      `
      )
      .get(
        productIdNumber
      ) as any;

    if (
      !product ||
      !product.downloadFile
    ) {
      return new Response(
        "File not found",
        {
          status: 404,
        }
      );
    }

    const download = db
      .prepare(
        `
        SELECT *
        FROM downloads
        WHERE
          memberId = ?
          AND productId = ?
      `
      )
      .get(
        member.id,
        productIdNumber
      ) as any;

    if (download) {
      db.prepare(
        `
        UPDATE downloads
        SET
          downloadCount =
            downloadCount + 1,
          lastDownloadAt =
            CURRENT_TIMESTAMP
        WHERE id = ?
      `
      ).run(download.id);
    } else {
      db.prepare(
        `
        INSERT INTO downloads (
          memberId,
          productId,
          downloadCount,
          lastDownloadAt
        )
        VALUES (
          ?, ?, 1,
          CURRENT_TIMESTAMP
        )
      `
      ).run(
        member.id,
        productIdNumber
      );
    }

    const filePath =
      path.join(
        process.cwd(),
        "public",
        product.downloadFile
      );

    if (
      !fs.existsSync(filePath)
    ) {
      return new Response(
        "File missing",
        {
          status: 404,
        }
      );
    }

    const fileBuffer =
      fs.readFileSync(
        filePath
      );

    const filename =
      path.basename(
        filePath
      );

    return new Response(
      fileBuffer,
      {
        headers: {
          "Content-Type":
            "application/octet-stream",
          "Content-Disposition":
            `attachment; filename="${filename}"`,
        },
      }
    );
  } catch (error) {
    console.error(
      "DOWNLOAD ERROR",
      error
    );

    return new Response(
      "Internal Server Error",
      {
        status: 500,
      }
    );
  }
}