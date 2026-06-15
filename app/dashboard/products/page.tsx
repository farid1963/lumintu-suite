"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

interface Product {
  id: number;

  title: string;
  slug: string;

  category: string;

  price: number;

  thumbnail?: string;

  status?: string;

  featured?: number;

  productType?: string;

  stock?: number;

  createdAt?: string;
}

export default function ProductsPage() {
  const [loading, setLoading] =
    useState(true);

  const [products, setProducts] =
    useState<Product[]>([]);

  const [search, setSearch] =
    useState("");

  async function loadProducts() {
    try {
      setLoading(true);

      const response =
        await fetch(
          "/api/products"
        );

      const result =
        await response.json();

      if (result.success) {
        setProducts(
          result.products || []
        );
      }
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  }

  async function deleteProduct(
    id: number
  ) {
    const confirmed =
      window.confirm(
        "Delete this product?"
      );

    if (!confirmed) {
      return;
    }

    try {
      const response =
        await fetch(
          `/api/products/${id}`,
          {
            method: "DELETE",
          }
        );

      const result =
        await response.json();

      if (!result.success) {
        alert(
          result.message ||
            "Failed delete product"
        );

        return;
      }

      await loadProducts();

      alert(
        "Product deleted"
      );
    } catch (error) {
      console.error(error);

      alert(
        "Failed delete product"
      );
    }
  }

  useEffect(() => {
    loadProducts();
  }, []);

  const filteredProducts =
    products.filter(
      (product) => {
        const keyword =
          search.toLowerCase();

        return (
          product.title
            ?.toLowerCase()
            .includes(
              keyword
            ) ||
          product.slug
            ?.toLowerCase()
            .includes(
              keyword
            ) ||
          product.category
            ?.toLowerCase()
            .includes(
              keyword
            )
        );
      }
    );

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-bold">
            Products
          </h1>

          <p className="text-gray-500 mt-1">
            Manage all products
          </p>
        </div>

        <div className="flex gap-3">
          <button
            onClick={
              loadProducts
            }
            className="border rounded-xl px-4 py-3"
          >
            Refresh
          </button>

          <Link
            href="/dashboard/products/new"
            className="bg-black text-white rounded-xl px-5 py-3"
          >
            Create Product
          </Link>
        </div>
      </div>

      <div className="bg-white border rounded-2xl p-5 mb-6">
        <div className="grid md:grid-cols-4 gap-4">
          <div className="border rounded-xl p-4">
            <p className="text-sm text-gray-500">
              Total Products
            </p>

            <p className="text-3xl font-bold mt-2">
              {products.length}
            </p>
          </div>

          <div className="border rounded-xl p-4">
            <p className="text-sm text-gray-500">
              Published
            </p>

            <p className="text-3xl font-bold mt-2">
              {
                products.filter(
                  (item) =>
                    item.status ===
                    "published"
                ).length
              }
            </p>
          </div>

          <div className="border rounded-xl p-4">
            <p className="text-sm text-gray-500">
              Featured
            </p>

            <p className="text-3xl font-bold mt-2">
              {
                products.filter(
                  (item) =>
                    item.featured ===
                    1
                ).length
              }
            </p>
          </div>

          <div className="border rounded-xl p-4">
            <p className="text-sm text-gray-500">
              Digital
            </p>

            <p className="text-3xl font-bold mt-2">
              {
                products.filter(
                  (item) =>
                    item.productType ===
                    "digital"
                ).length
              }
            </p>
          </div>
        </div>
      </div>

      <div className="bg-white border rounded-2xl p-5 mb-6">
        <input
          className="w-full border rounded-xl p-3"
          placeholder="Search products..."
          value={search}
          onChange={(e) =>
            setSearch(
              e.target.value
            )
          }
        />
      </div>

      <div className="bg-white border rounded-2xl overflow-hidden">
        {loading ? (
          <div className="p-12 text-center">
            Loading products...
          </div>
        ) : filteredProducts.length ===
          0 ? (
          <div className="p-16 text-center">
            <h3 className="text-xl font-semibold mb-3">
              No Products Found
            </h3>

            <p className="text-gray-500 mb-6">
              Create your first
              product.
            </p>

            <Link
              href="/dashboard/products/new"
              className="bg-black text-white px-5 py-3 rounded-xl inline-block"
            >
              Create Product
            </Link>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b bg-gray-50">
                  <th className="text-left p-4">
                    Product
                  </th>

                  <th className="text-left p-4">
                    Category
                  </th>

                  <th className="text-left p-4">
                    Price
                  </th>

                  <th className="text-left p-4">
                    Type
                  </th>

                  <th className="text-left p-4">
                    Status
                  </th>

                  <th className="text-left p-4">
                    Featured
                  </th>

                  <th className="text-right p-4">
                    Actions
                  </th>
                </tr>
              </thead>

              <tbody>
                {filteredProducts.map(
                  (product) => (
                    <tr
                      key={
                        product.id
                      }
                      className="border-b"
                    >
                      <td className="p-4">
                        <div className="flex items-center gap-4">
                          {product.thumbnail ? (
                            <img
                              src={
                                product.thumbnail
                              }
                              alt=""
                              className="w-14 h-14 rounded-lg object-cover border"
                            />
                          ) : (
                            <div className="w-14 h-14 rounded-lg border flex items-center justify-center">
                              📦
                            </div>
                          )}

                          <div>
                            <p className="font-medium">
                              {
                                product.title
                              }
                            </p>

                            <p className="text-sm text-gray-500">
                              {
                                product.slug
                              }
                            </p>
                          </div>
                        </div>
                      </td>

                      <td className="p-4">
                        {
                          product.category
                        }
                      </td>

                      <td className="p-4">
                        Rp{" "}
                        {Number(
                          product.price
                        ).toLocaleString()}
                      </td>

                      <td className="p-4">
                        <span className="border rounded-full px-3 py-1 text-xs">
                          {product.productType ||
                            "digital"}
                        </span>
                      </td>

                      <td className="p-4">
                        <span
                          className={`px-3 py-1 rounded-full text-xs ${
                            product.status ===
                            "published"
                              ? "bg-green-100"
                              : "bg-yellow-100"
                          }`}
                        >
                          {product.status}
                        </span>
                      </td>

                      <td className="p-4">
                        {product.featured ===
                        1 ? (
                          <span className="bg-purple-100 px-3 py-1 rounded-full text-xs">
                            Featured
                          </span>
                        ) : (
                          "-"
                        )}
                      </td>

                      <td className="p-4">
                        <div className="flex justify-end gap-2">
                          <Link
                            href={`/dashboard/products/${product.id}`}
                            className="border rounded-lg px-3 py-2"
                          >
                            Edit
                          </Link>

                          <button
                            onClick={() =>
                              deleteProduct(
                                product.id
                              )
                            }
                            className="border rounded-lg px-3 py-2"
                          >
                            Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  )
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}