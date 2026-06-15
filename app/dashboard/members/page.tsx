"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

export default function MembersPage() {
  const [members, setMembers] =
    useState<any[]>([]);

  const [loading, setLoading] =
    useState(true);

  async function loadMembers() {
    try {
      const response =
        await fetch(
          "/api/members"
        );

      const result =
        await response.json();

      if (result.success) {
        setMembers(
          result.members || []
        );
      }
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadMembers();
  }, []);

  return (
    <div className="p-6">
      <div className="flex justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold">
            Members
          </h1>

          <p className="text-gray-500">
            Membership Management
          </p>
        </div>
      </div>

      <div className="bg-white border rounded-xl overflow-hidden">
        {loading ? (
          <div className="p-10">
            Loading...
          </div>
        ) : (
          <table className="w-full">
            <thead>
              <tr className="border-b">
                <th className="p-4 text-left">
                  Name
                </th>

                <th className="p-4 text-left">
                  Email
                </th>

                <th className="p-4 text-left">
                  Role
                </th>

                <th className="p-4 text-right">
                  Action
                </th>
              </tr>
            </thead>

            <tbody>
              {members.map(
                (member) => (
                  <tr
                    key={
                      member.id
                    }
                    className="border-b"
                  >
                    <td className="p-4">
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
                      {
                        member.role
                      }
                    </td>

                    <td className="p-4 text-right">
                      <Link
                        href={`/dashboard/members/${member.id}`}
                        className="border px-3 py-2 rounded-lg"
                      >
                        View
                      </Link>
                    </td>
                  </tr>
                )
              )}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}