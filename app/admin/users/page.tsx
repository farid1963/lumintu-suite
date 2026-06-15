"use client";

import { useEffect, useState } from "react";

interface Member {
  id: number;
  name: string;
  email: string;
  createdAt: string;
}

export default function UsersPage() {
  const [users, setUsers] = useState<Member[]>([]);
  const [loading, setLoading] =
    useState(true);

  useEffect(() => {
    loadUsers();
  }, []);

  async function loadUsers() {
    try {
      setLoading(true);

      const res = await fetch(
        "/api/admin/users",
        {
          cache: "no-store",
        }
      );

      const data =
        await res.json();

      setUsers(data.users || []);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl font-black">
          Users
        </h1>

        <p className="mt-2 text-slate-500">
          Manage platform users
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-4">
        <div className="rounded-3xl border bg-white p-6">
          <div className="text-sm text-slate-500">
            Total Users
          </div>

          <div className="mt-2 text-3xl font-black">
            {users.length}
          </div>
        </div>

        <div className="rounded-3xl border bg-white p-6">
          <div className="text-sm text-slate-500">
            Customers
          </div>

          <div className="mt-2 text-3xl font-black">
            {users.length}
          </div>
        </div>

        <div className="rounded-3xl border bg-white p-6">
          <div className="text-sm text-slate-500">
            Affiliates
          </div>

          <div className="mt-2 text-3xl font-black">
            0
          </div>
        </div>

        <div className="rounded-3xl border bg-white p-6">
          <div className="text-sm text-slate-500">
            Vendors
          </div>

          <div className="mt-2 text-3xl font-black">
            0
          </div>
        </div>
      </div>

      <div className="overflow-hidden rounded-3xl border bg-white">
        <table className="w-full">
          <thead>
            <tr className="border-b bg-slate-50">
              <th className="p-4 text-left">
                ID
              </th>

              <th className="p-4 text-left">
                Name
              </th>

              <th className="p-4 text-left">
                Email
              </th>

              <th className="p-4 text-left">
                Joined
              </th>
            </tr>
          </thead>

          <tbody>
            {loading ? (
              <tr>
                <td
                  colSpan={4}
                  className="p-8 text-center"
                >
                  Loading...
                </td>
              </tr>
            ) : users.length ===
              0 ? (
              <tr>
                <td
                  colSpan={4}
                  className="p-8 text-center text-slate-500"
                >
                  No users found
                </td>
              </tr>
            ) : (
              users.map((user) => (
                <tr
                  key={user.id}
                  className="border-b"
                >
                  <td className="p-4">
                    {user.id}
                  </td>

                  <td className="p-4 font-medium">
                    {user.name}
                  </td>

                  <td className="p-4">
                    {user.email}
                  </td>

                  <td className="p-4">
                    {new Date(
                      user.createdAt
                    ).toLocaleDateString(
                      "id-ID"
                    )}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}