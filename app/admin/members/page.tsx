"use client";

import { useEffect, useState } from "react";

interface Member {
  id: number;
  name: string;
  email: string;
  createdAt: string;
}

export default function MembersPage() {
  const [members, setMembers] =
    useState<Member[]>([]);

  const [loading, setLoading] =
    useState(true);

  useEffect(() => {
    loadMembers();
  }, []);

  async function loadMembers() {
    try {
      setLoading(true);

      const res = await fetch(
        "/api/admin/members",
        {
          cache: "no-store",
        }
      );

      const data =
        await res.json();

      setMembers(
        data.members || []
      );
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
          Members
        </h1>

        <p className="mt-2 text-slate-500">
          Manage customer accounts,
          licenses and downloads
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-4">
        <div className="rounded-3xl border bg-white p-6">
          <div className="text-sm text-slate-500">
            Total Members
          </div>

          <div className="mt-2 text-3xl font-black">
            {members.length}
          </div>
        </div>

        <div className="rounded-3xl border bg-white p-6">
          <div className="text-sm text-slate-500">
            Active Licenses
          </div>

          <div className="mt-2 text-3xl font-black">
            --
          </div>
        </div>

        <div className="rounded-3xl border bg-white p-6">
          <div className="text-sm text-slate-500">
            Downloads
          </div>

          <div className="mt-2 text-3xl font-black">
            --
          </div>
        </div>

        <div className="rounded-3xl border bg-white p-6">
          <div className="text-sm text-slate-500">
            Active Users
          </div>

          <div className="mt-2 text-3xl font-black">
            {members.length}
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

              <th className="p-4 text-left">
                Status
              </th>
            </tr>
          </thead>

          <tbody>
            {loading ? (
              <tr>
                <td
                  colSpan={5}
                  className="p-8 text-center"
                >
                  Loading...
                </td>
              </tr>
            ) : members.length ===
              0 ? (
              <tr>
                <td
                  colSpan={5}
                  className="p-8 text-center text-slate-500"
                >
                  No members found
                </td>
              </tr>
            ) : (
              members.map(
                (member) => (
                  <tr
                    key={member.id}
                    className="border-b"
                  >
                    <td className="p-4">
                      {member.id}
                    </td>

                    <td className="p-4 font-medium">
                      {
                        member.name
                      }
                    </td>

                    <td className="p-4">
                      {
                        member.email
                      }
                    </td>

                    <td className="p-4">
                      {new Date(
                        member.createdAt
                      ).toLocaleDateString(
                        "id-ID"
                      )}
                    </td>

                    <td className="p-4">
                      <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-semibold text-green-700">
                        Active
                      </span>
                    </td>
                  </tr>
                )
              )
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}