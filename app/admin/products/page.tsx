"use client";

import { useEffect, useMemo, useState } from "react";

interface Product {
  id: number;
  title: string;
  price: number;
  image?: string;
  category?: string;
  status?: string;
  productType?: string;
  stock?: number;
  featured?: number;
  createdAt?: string;
}

export default function ProductsPage() {
  const [products, setProducts] =
    useState<Product[]>([]);

  const [loading, setLoading] =
    useState(true);

  const [search, setSearch] =
    useState("");

  const [categoryFilter, setCategoryFilter] =
    useState("all");

  const [statusFilter, setStatusFilter] =
    useState("all");

  const [selectedProducts, setSelectedProducts] =
    useState<number[]>([]);

  useEffect(() => {
    loadProducts();
  }, []);

  async function loadProducts() {
    try {
      setLoading(true);

      const res = await fetch(
        "/api/products",
        {
          cache: "no-store",
        }
      );

      const data =
        await res.json();

      if (Array.isArray(data)) {
        setProducts(data);
      } else if (
        data?.success &&
        Array.isArray(data.products)
      ) {
        setProducts(data.products);
      } else {
        console.warn(
          "Unexpected products response:",
          data
        );

        setProducts([]);
      }
    } catch (error) {
      console.error(
        "Failed loading products:",
        error
      );

      setProducts([]);
    } finally {
      setLoading(false);
    }
  }

  const categories =
    useMemo(() => {
      const items = products
        .map((p) => p.category)
        .filter(Boolean);

      return [...new Set(items)];
    }, [products]);

  const filteredProducts =
    useMemo(() => {
      return products.filter(
        (product) => {
          const matchSearch =
            product.title
              ?.toLowerCase()
              .includes(
                search.toLowerCase()
              );

          const matchCategory =
            categoryFilter ===
              "all" ||
            product.category ===
              categoryFilter;

          const matchStatus =
            statusFilter ===
              "all" ||
            product.status ===
              statusFilter;

          return (
            matchSearch &&
            matchCategory &&
            matchStatus
          );
        }
      );
    }, [
      products,
      search,
      categoryFilter,
      statusFilter,
    ]);

  function toggleSelection(
    id: number
  ) {
    setSelectedProducts(
      (prev) =>
        prev.includes(id)
          ? prev.filter(
              (x) => x !== id
            )
          : [...prev, id]
    );
  }

  function selectAll() {
    if (
      selectedProducts.length ===
      filteredProducts.length
    ) {
      setSelectedProducts([]);
      return;
    }

    setSelectedProducts(
      filteredProducts.map(
        (p) => p.id
      )
    );
  }

  const totalValue =
    filteredProducts.reduce(
      (total, product) =>
        total +
        Number(product.price || 0),
      0
    );

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-black">
            Products
          </h1>

          <p className="mt-2 text-slate-500">
            Marketplace Product
            Manager
          </p>
        </div>

        <button className="rounded-2xl bg-purple-600 px-6 py-3 font-bold text-white">
          Add Product
        </button>
      </div>

      <div className="grid gap-4 md:grid-cols-5">
        <div className="rounded-3xl border bg-white p-6">
          <div className="text-sm text-slate-500">
            Products
          </div>

          <div className="mt-2 text-3xl font-black">
            {products.length}
          </div>
        </div>

        <div className="rounded-3xl border bg-white p-6">
          <div className="text-sm text-slate-500">
            Published
          </div>

          <div className="mt-2 text-3xl font-black text-green-600">
            {
              products.filter(
                (p) =>
                  p.status ===
                  "published"
              ).length
            }
          </div>
        </div>

        <div className="rounded-3xl border bg-white p-6">
          <div className="text-sm text-slate-500">
            Draft
          </div>

          <div className="mt-2 text-3xl font-black text-yellow-600">
            {
              products.filter(
                (p) =>
                  p.status ===
                  "draft"
              ).length
            }
          </div>
        </div>

        <div className="rounded-3xl border bg-white p-6">
          <div className="text-sm text-slate-500">
            Featured
          </div>

          <div className="mt-2 text-3xl font-black text-purple-600">
            {
              products.filter(
                (p) =>
                  p.featured === 1
              ).length
            }
          </div>
        </div>

        <div className="rounded-3xl border bg-white p-6">
          <div className="text-sm text-slate-500">
            Value
          </div>

          <div className="mt-2 text-3xl font-black">
            Rp{" "}
            {totalValue.toLocaleString(
              "id-ID"
            )}
          </div>
        </div>
      </div>

      <div className="rounded-3xl border bg-white p-6">
        <div className="grid gap-4 md:grid-cols-4">
          <input
            value={search}
            onChange={(e) =>
              setSearch(
                e.target.value
              )
            }
            placeholder="Search product..."
            className="rounded-2xl border p-3"
          />

          <select
            value={
              categoryFilter
            }
            onChange={(e) =>
              setCategoryFilter(
                e.target.value
              )
            }
            className="rounded-2xl border p-3"
          >
            <option value="all">
              All Categories
            </option>

            {categories.map(
              (category) => (
                <option
                  key={category}
                  value={category}
                >
                  {category}
                </option>
              )
            )}
          </select>

          <select
            value={statusFilter}
            onChange={(e) =>
              setStatusFilter(
                e.target.value
              )
            }
            className="rounded-2xl border p-3"
          >
            <option value="all">
              All Status
            </option>

            <option value="published">
              Published
            </option>

            <option value="draft">
              Draft
            </option>
          </select>

          <select className="rounded-2xl border p-3">
            <option>
              Bulk Action
            </option>

            <option>
              Publish
            </option>

            <option>
              Draft
            </option>

            <option>
              Delete
            </option>

            <option>
              Featured
            </option>
          </select>
        </div>
      </div>

      <div className="overflow-hidden rounded-3xl border bg-white">
        <table className="w-full">
          <thead>
            <tr className="border-b bg-slate-50">
              <th className="p-4">
                <input
                  type="checkbox"
                  checked={
                    selectedProducts.length >
                      0 &&
                    selectedProducts.length ===
                      filteredProducts.length
                  }
                  onChange={
                    selectAll
                  }
                />
              </th>

              <th className="p-4 text-left">
                Product
              </th>

              <th className="p-4 text-left">
                Category
              </th>

              <th className="p-4 text-left">
                Type
              </th>

              <th className="p-4 text-left">
                Price
              </th>

              <th className="p-4 text-left">
                Stock
              </th>

              <th className="p-4 text-left">
                Status
              </th>

              <th className="p-4 text-left">
                Featured
              </th>
            </tr>
          </thead>

          <tbody>
            {loading ? (
              <tr>
                <td
                  colSpan={8}
                  className="p-8 text-center"
                >
                  Loading...
                </td>
              </tr>
            ) : filteredProducts.length ===
              0 ? (
              <tr>
                <td
                  colSpan={8}
                  className="p-8 text-center"
                >
                  No products found
                </td>
              </tr>
            ) : (
              filteredProducts.map(
                (product) => (
                  <tr
                    key={product.id}
                    className="border-b"
                  >
                    <td className="p-4">
                      <input
                        type="checkbox"
                        checked={selectedProducts.includes(
                          product.id
                        )}
                        onChange={() =>
                          toggleSelection(
                            product.id
                          )
                        }
                      />
                    </td>

                    <td className="p-4">
                      <div className="flex items-center gap-3">
                        <div className="h-12 w-12 overflow-hidden rounded-xl border bg-slate-100">
                          {product.image ? (
                            <img
                              src={
                                product.image
                              }
                              alt={
                                product.title
                              }
                              className="h-full w-full object-cover"
                            />
                          ) : null}
                        </div>

                        <div>
                          <div className="font-semibold">
                            {
                              product.title
                            }
                          </div>

                          <div className="text-xs text-slate-500">
                            ID #
                            {
                              product.id
                            }
                          </div>
                        </div>
                      </div>
                    </td>

                    <td className="p-4">
                      {product.category ||
                        "-"}
                    </td>

                    <td className="p-4">
                      {product.productType ||
                        "digital"}
                    </td>

                    <td className="p-4 font-semibold">
                      Rp{" "}
                      {Number(
                        product.price
                      ).toLocaleString(
                        "id-ID"
                      )}
                    </td>

                    <td className="p-4">
                      {product.stock ??
                        "-"}
                    </td>

                    <td className="p-4">
                      <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-semibold text-green-700">
                        {product.status ||
                          "published"}
                      </span>
                    </td>

                    <td className="p-4">
                      {product.featured ===
                      1
                        ? "⭐"
                        : "-"}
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