"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { products } from "@/lib/products";

export default function MemberPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");

  useEffect(() => {
    const login = localStorage.getItem("isLoggedIn");

    if (!login) {
      router.push("/login");
      return;
    }

    setEmail(
      localStorage.getItem("userEmail") || ""
    );
  }, [router]);

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="mb-10">
        <h1 className="text-4xl font-bold">
          Member Dashboard
        </h1>

        <p className="mt-2 text-gray-500">
          Login sebagai {email}
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {products.map((item) => (
          <div
            key={item.id}
            className="rounded-xl border bg-white p-5 transition hover:shadow-lg"
          >
            <div className="mb-4 h-40 rounded-lg bg-slate-100" />

            <h3 className="text-lg font-bold">
              {item.title}
            </h3>

            <p className="mt-2 text-sm text-slate-500">
              {item.shortDescription}
            </p>

            <div className="mt-4 text-lg font-bold text-purple-600">
              ${item.price}
            </div>

            <Link
              href={`/product/${item.slug}`}
              className="mt-4 block rounded-lg bg-purple-600 py-2 text-center text-white"
            >
              View Product
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}