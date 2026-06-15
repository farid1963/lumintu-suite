import db from "@/lib/db";
import { cookies } from "next/headers";
import { verifyToken } from "@/lib/auth";
import Link from "next/link";
import { JwtPayload } from "jsonwebtoken";

type MemberToken = JwtPayload & {
  id: number;
  email?: string;
  name?: string;
};

export default async function DownloadsPage() {
  const cookieStore =
    await cookies();

  const token =
    cookieStore.get(
      "member_token"
    )?.value;

  if (!token) {
    return (
      <div className="container mx-auto px-4 py-12">
        Not authenticated
      </div>
    );
  }

  const payload =
    verifyToken(token);

  if (
    !payload ||
    typeof payload ===
      "string" ||
    !("id" in payload)
  ) {
    return (
      <div className="container mx-auto px-4 py-12">
        Invalid session
      </div>
    );
  }

  const member =
    payload as MemberToken;

  const downloads = db
    .prepare(
      `
      SELECT
        d.id,
        d.downloadCount,
        d.lastDownloadAt,
        p.id as productId,
        p.title,
        p.image,
        p.downloadFile
      FROM downloads d

      INNER JOIN products p
        ON p.id = d.productId

      WHERE d.memberId = ?

      ORDER BY d.id DESC
    `
    )
    .all(member.id) as any[];

  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="mb-8 text-4xl font-bold">
        Downloads
      </h1>

      {downloads.length === 0 ? (
        <div className="rounded-xl border p-8">
          No downloads available.
        </div>
      ) : (
        <div className="grid gap-6">
          {downloads.map(
            (item) => (
              <div
                key={item.id}
                className="rounded-2xl border p-6"
              >
                <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                  <div className="flex gap-4">
                    {item.image ? (
                      <img
                        src={item.image}
                        alt={item.title}
                        className="h-24 w-24 rounded-lg border object-cover"
                      />
                    ) : (
                      <div className="h-24 w-24 rounded-lg border bg-gray-100" />
                    )}

                    <div>
                      <h2 className="text-xl font-bold">
                        {item.title}
                      </h2>

                      <p className="mt-2 text-sm text-gray-500">
                        Downloads:{" "}
                        {
                          item.downloadCount
                        }
                      </p>

                      <p className="text-sm text-gray-500">
                        Last Download:{" "}
                        {item.lastDownloadAt ||
                          "-"}
                      </p>
                    </div>
                  </div>

                  <Link
                    href={`/api/download/${item.productId}`}
                    className="rounded-lg bg-black px-5 py-3 text-white"
                  >
                    Download
                  </Link>
                </div>
              </div>
            )
          )}
        </div>
      )}
    </div>
  );
}