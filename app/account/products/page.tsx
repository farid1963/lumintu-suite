import db from "@/lib/db";
import { cookies } from "next/headers";
import { verifyToken } from "@/lib/auth";
import type { JwtPayload } from "jsonwebtoken";

type MemberToken = JwtPayload & {
  id: number;
  email?: string;
  role?: string;
};

export default async function MyProductsPage() {
  const cookieStore = await cookies();

  const token =
    cookieStore.get("member_token")?.value;

  if (!token) {
    return (
      <div className="container mx-auto px-4 py-12">
        Not authenticated
      </div>
    );
  }

  const decoded = verifyToken(token);

  if (
    !decoded ||
    typeof decoded === "string" ||
    !("id" in decoded)
  ) {
    return (
      <div className="container mx-auto px-4 py-12">
        Invalid session
      </div>
    );
  }

  const member = decoded as MemberToken;

  const products = db
    .prepare(
      `
      SELECT
        mp.id,
        mp.createdAt,
        p.id as productId,
        p.title,
        p.image,
        p.price,
        lk.licenseKey
      FROM member_products mp

      INNER JOIN products p
        ON p.id = mp.productId

      LEFT JOIN license_keys lk
        ON lk.productId = p.id
        AND lk.memberId = mp.memberId

      WHERE mp.memberId = ?

      ORDER BY mp.id DESC
    `
    )
    .all(member.id) as any[];

  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="mb-8 text-4xl font-bold">
        My Products
      </h1>

      {products.length === 0 ? (
        <div className="rounded-xl border p-8">
          No products purchased yet.
        </div>
      ) : (
        <div className="grid gap-6">
          {products.map((product) => (
            <div
              key={product.id}
              className="rounded-2xl border p-6"
            >
              <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                <div className="flex gap-4">
                  {product.image ? (
                    <img
                      src={product.image}
                      alt={product.title}
                      className="h-24 w-24 rounded-lg border object-cover"
                    />
                  ) : (
                    <div className="h-24 w-24 rounded-lg border bg-gray-100" />
                  )}

                  <div>
                    <h2 className="text-xl font-bold">
                      {product.title}
                    </h2>

                    <p className="text-sm text-gray-500">
                      Purchased: {product.createdAt}
                    </p>

                    <p className="mt-2 font-mono text-sm">
                      License:{" "}
                      {product.licenseKey ||
                        "Pending"}
                    </p>
                  </div>
                </div>

                <div>
                  <button className="rounded-lg bg-black px-5 py-3 text-white">
                    Download
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}