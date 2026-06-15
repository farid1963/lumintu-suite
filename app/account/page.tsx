import Link from "next/link";

export default function AccountPage() {
  return (
    <div className="container mx-auto px-4 py-12">
      <div className="mb-8">
        <h1 className="text-4xl font-bold">
          My Account
        </h1>

        <p className="mt-2 text-gray-500">
          Manage your products,
          licenses and downloads.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        <Link
          href="/account/products"
          className="rounded-xl border p-6 hover:bg-gray-50"
        >
          <h2 className="mb-2 text-xl font-semibold">
            My Products
          </h2>

          <p className="text-sm text-gray-500">
            View purchased products.
          </p>
        </Link>

        <Link
          href="/account/licenses"
          className="rounded-xl border p-6 hover:bg-gray-50"
        >
          <h2 className="mb-2 text-xl font-semibold">
            My Licenses
          </h2>

          <p className="text-sm text-gray-500">
            Manage license keys.
          </p>
        </Link>

        <Link
          href="/account/downloads"
          className="rounded-xl border p-6 hover:bg-gray-50"
        >
          <h2 className="mb-2 text-xl font-semibold">
            Downloads
          </h2>

          <p className="text-sm text-gray-500">
            Download purchased files.
          </p>
        </Link>
      </div>

      <div className="mt-10">
        <form
          action="/api/auth/logout"
          method="POST"
        >
          <button
            type="submit"
            className="rounded-lg bg-red-600 px-5 py-3 text-white"
          >
            Logout
          </button>
        </form>
      </div>
    </div>
  );
}