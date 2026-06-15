import db from "@/lib/db";
import { cookies } from "next/headers";
import { verifyToken } from "@/lib/auth";
import { JwtPayload } from "jsonwebtoken";

type MemberToken = JwtPayload & {
  id: number;
  email?: string;
  name?: string;
};

export default async function LicensesPage() {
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

  const licenses = db
    .prepare(
      `
      SELECT
        lk.id,
        lk.licenseKey,
        lk.status,
        lk.createdAt,
        p.title
      FROM license_keys lk

      INNER JOIN products p
        ON p.id = lk.productId

      WHERE lk.memberId = ?

      ORDER BY lk.id DESC
    `
    )
    .all(
      member.id
    ) as any[];

  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="mb-8 text-4xl font-bold">
        My Licenses
      </h1>

      {licenses.length ===
      0 ? (
        <div className="rounded-xl border p-8">
          No licenses found.
        </div>
      ) : (
        <div className="space-y-4">
          {licenses.map(
            (license) => (
              <div
                key={license.id}
                className="rounded-2xl border p-6"
              >
                <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                  <div>
                    <h2 className="text-xl font-bold">
                      {license.title}
                    </h2>

                    <p className="mt-2 font-mono text-sm">
                      {
                        license.licenseKey
                      }
                    </p>

                    <p className="mt-2 text-sm text-gray-500">
                      Created:{" "}
                      {
                        license.createdAt
                      }
                    </p>
                  </div>

                  <div className="flex items-center gap-3">
                    <span
                      className={`rounded-full px-3 py-1 text-sm font-semibold ${
                        license.status ===
                        "active"
                          ? "bg-green-100 text-green-700"
                          : "bg-gray-100 text-gray-700"
                      }`}
                    >
                      {license.status}
                    </span>

                    <span className="rounded-lg border px-4 py-2">
                      Copy
                    </span>
                  </div>
                </div>
              </div>
            )
          )}
        </div>
      )}
    </div>
  );
}