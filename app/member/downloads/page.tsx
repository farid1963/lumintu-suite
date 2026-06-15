"use client";

import { useEffect, useState } from "react";

export default function DownloadsPage() {
  const [products, setProducts] =
    useState<any[]>([]);

  const memberId = 1;

  useEffect(() => {
    loadProducts();
  }, []);

  async function loadProducts() {
    const response =
      await fetch(
        `/api/member-products?memberId=${memberId}`
      );

    const result =
      await response.json();

    if (result.success) {
      setProducts(
        result.products
      );
    }
  }

  async function downloadFiles(
    productId: number
  ) {
    const response =
      await fetch(
        `/api/downloads?memberId=${memberId}&productId=${productId}`
      );

    const result =
      await response.json();

    if (!result.success) {
      return;
    }

    for (const file of result.files) {
      await fetch(
        "/api/downloads/log",
        {
          method: "POST",
          headers: {
            "Content-Type":
              "application/json",
          },
          body: JSON.stringify({
            memberId,
            productId,
            mediaId:
              file.mediaId,
          }),
        }
      );

      window.open(
        file.url,
        "_blank"
      );
    }
  }

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <h1 className="text-3xl font-bold mb-8">
        My Downloads
      </h1>

      <div className="grid md:grid-cols-3 gap-6">
        {products.map(
          (product) => (
            <div
              key={
                product.productId
              }
              className="bg-white border rounded-xl overflow-hidden"
            >
              {product.thumbnail ? (
                <img
                  src={
                    product.thumbnail
                  }
                  alt=""
                  className="h-48 w-full object-cover"
                />
              ) : (
                <div className="h-48 bg-gray-100" />
              )}

              <div className="p-5">
                <h2 className="font-semibold mb-3">
                  {
                    product.title
                  }
                </h2>

                <button
                  onClick={() =>
                    downloadFiles(
                      product.productId
                    )
                  }
                  className="w-full bg-black text-white rounded-lg p-3"
                >
                  Download
                </button>
              </div>
            </div>
          )
        )}
      </div>
    </div>
  );
}