"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";

export default function MemberDetailPage() {
  const params =
    useParams();

  const [member, setMember] =
    useState<any>(null);

  const [loading, setLoading] =
    useState(true);

  async function loadMember() {
    try {
      const response =
        await fetch(
          `/api/members/${params.id}`
        );

      const result =
        await response.json();

      if (result.success) {
        setMember(
          result.member
        );
      }
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadMember();
  }, []);

  if (loading) {
    return (
      <div className="p-6">
        Loading...
      </div>
    );
  }

  if (!member) {
    return (
      <div className="p-6">
        Member not found
      </div>
    );
  }

  return (
    <div className="p-6 max-w-6xl mx-auto">
      <div className="bg-white border rounded-xl p-6 mb-6">
        <h1 className="text-3xl font-bold">
          {member.name}
        </h1>

        <p className="text-gray-500">
          {member.email}
        </p>

        <p className="mt-2">
          Role: {member.role}
        </p>
      </div>

      <div className="bg-white border rounded-xl overflow-hidden">
        <div className="p-5 border-b">
          <h2 className="font-semibold">
            Purchased Products
          </h2>
        </div>

        <table className="w-full">
          <thead>
            <tr className="border-b">
              <th className="p-4 text-left">
                Product
              </th>

              <th className="p-4 text-left">
                Order
              </th>
            </tr>
          </thead>

          <tbody>
            {member.products?.map(
              (product: any) => (
                <tr
                  key={
                    product.id
                  }
                  className="border-b"
                >
                  <td className="p-4">
                    {
                      product.title
                    }
                  </td>

                  <td className="p-4">
                    #
                    {
                      product.orderId
                    }
                  </td>
                </tr>
              )
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}