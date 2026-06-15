"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import AssetLibraryModal from "@/components/media/AssetLibraryModal";

interface MediaItem {
  id: number;
  filename: string;
  originalName: string;
  mimeType: string;
  extension: string;
  size: number;
  category: string;
  url: string;
}

export default function NewProductPage() {
  const router = useRouter();

  const [loading, setLoading] =
    useState(false);

  const [thumbnailModal, setThumbnailModal] =
    useState(false);

  const [galleryModal, setGalleryModal] =
    useState(false);

  const [filesModal, setFilesModal] =
    useState(false);

  const [thumbnailAsset, setThumbnailAsset] =
    useState<MediaItem | null>(
      null
    );

  const [galleryAssets, setGalleryAssets] =
    useState<MediaItem[]>([]);

  const [downloadFiles, setDownloadFiles] =
    useState<MediaItem[]>([]);

  const [form, setForm] =
    useState({
      title: "",
      slug: "",

      shortDescription: "",
      description: "",

      category: "",

      price: 0,

      sku: "",

      stock: 999,

      status: "draft",

      featured: 0,

      productType: "digital",

      seoTitle: "",
      seoDescription: "",

      demoUrl: "",

      downloadLimit: 0,

      thumbnail: "",

      thumbnailId:
        null as number | null,

      galleryAssetIds:
        [] as number[],

      downloadFileIds:
        [] as number[],
    });

  async function saveProduct() {
    try {
      setLoading(true);

      const response =
        await fetch(
          "/api/products",
          {
            method: "POST",
            headers: {
              "Content-Type":
                "application/json",
            },
            body: JSON.stringify(
              form
            ),
          }
        );

      const result =
        await response.json();

      if (!result.success) {
        alert(
          result.message ||
            "Failed create product"
        );

        return;
      }

      alert(
        "Product created successfully"
      );

      router.push(
        "/dashboard/products"
      );
    } catch (error) {
      console.error(error);

      alert(
        "Failed create product"
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <AssetLibraryModal
        open={thumbnailModal}
        multiple={false}
        title="Select Thumbnail"
        selectedIds={
          form.thumbnailId
            ? [form.thumbnailId]
            : []
        }
        onClose={() =>
          setThumbnailModal(
            false
          )
        }
        onSelect={(items) => {
          const asset =
            items[0];

          if (!asset) return;

          setThumbnailAsset(
            asset
          );

          setForm({
            ...form,
            thumbnail:
              asset.url,
            thumbnailId:
              asset.id,
          });
        }}
      />

      <AssetLibraryModal
        open={galleryModal}
        multiple={true}
        title="Select Gallery Assets"
        selectedIds={
          form.galleryAssetIds
        }
        onClose={() =>
          setGalleryModal(
            false
          )
        }
        onSelect={(items) => {
          setGalleryAssets(
            items
          );

          setForm({
            ...form,
            galleryAssetIds:
              items.map(
                (item) =>
                  item.id
              ),
          });
        }}
      />

      <AssetLibraryModal
        open={filesModal}
        multiple={true}
        title="Select Download Files"
        selectedIds={
          form.downloadFileIds
        }
        onClose={() =>
          setFilesModal(false)
        }
        onSelect={(items) => {
          setDownloadFiles(
            items
          );

          setForm({
            ...form,
            downloadFileIds:
              items.map(
                (item) =>
                  item.id
              ),
          });
        }}
      />

      <div className="p-6 max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold">
            Create Product
          </h1>

          <p className="text-gray-500 mt-2">
            Product Editor V3
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-white border rounded-xl p-5">
              <h2 className="font-semibold mb-4">
                Product Information
              </h2>

              <div className="space-y-4">
                <input
                  className="w-full border rounded-lg p-3"
                  placeholder="Product Title"
                  value={
                    form.title
                  }
                  onChange={(e) =>
                    setForm({
                      ...form,
                      title:
                        e.target
                          .value,
                    })
                  }
                />

                <input
                  className="w-full border rounded-lg p-3"
                  placeholder="Slug"
                  value={
                    form.slug
                  }
                  onChange={(e) =>
                    setForm({
                      ...form,
                      slug:
                        e.target
                          .value,
                    })
                  }
                />

                <input
                  className="w-full border rounded-lg p-3"
                  placeholder="Category"
                  value={
                    form.category
                  }
                  onChange={(e) =>
                    setForm({
                      ...form,
                      category:
                        e.target
                          .value,
                    })
                  }
                />

                <textarea
                  rows={3}
                  className="w-full border rounded-lg p-3"
                  placeholder="Short Description"
                  value={
                    form.shortDescription
                  }
                  onChange={(e) =>
                    setForm({
                      ...form,
                      shortDescription:
                        e.target
                          .value,
                    })
                  }
                />

                <textarea
                  rows={8}
                  className="w-full border rounded-lg p-3"
                  placeholder="Description"
                  value={
                    form.description
                  }
                  onChange={(e) =>
                    setForm({
                      ...form,
                      description:
                        e.target
                          .value,
                    })
                  }
                />
              </div>
            </div>

            <div className="bg-white border rounded-xl p-5">
              <h2 className="font-semibold mb-4">
                Pricing
              </h2>

              <input
                type="number"
                className="w-full border rounded-lg p-3"
                value={
                  form.price
                }
                onChange={(e) =>
                  setForm({
                    ...form,
                    price:
                      Number(
                        e.target
                          .value
                      ),
                  })
                }
              />
            </div>

            <div className="bg-white border rounded-xl p-5">
              <h2 className="font-semibold mb-4">
                SEO
              </h2>

              <div className="space-y-4">
                <input
                  className="w-full border rounded-lg p-3"
                  placeholder="SEO Title"
                  value={
                    form.seoTitle
                  }
                  onChange={(e) =>
                    setForm({
                      ...form,
                      seoTitle:
                        e.target
                          .value,
                    })
                  }
                />

                <textarea
                  rows={4}
                  className="w-full border rounded-lg p-3"
                  placeholder="SEO Description"
                  value={
                    form.seoDescription
                  }
                  onChange={(e) =>
                    setForm({
                      ...form,
                      seoDescription:
                        e.target
                          .value,
                    })
                  }
                />
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="bg-white border rounded-xl p-5">
              <h2 className="font-semibold mb-4">
                Thumbnail
              </h2>

              {thumbnailAsset ? (
                <img
                  src={
                    thumbnailAsset.url
                  }
                  alt=""
                  className="w-full h-48 object-cover rounded-lg border mb-4"
                />
              ) : (
                <div className="h-48 border rounded-lg flex items-center justify-center mb-4">
                  No Thumbnail
                </div>
              )}

              <button
                onClick={() =>
                  setThumbnailModal(
                    true
                  )
                }
                className="w-full border rounded-lg p-3"
              >
                Select Thumbnail
              </button>
            </div>

            <div className="bg-white border rounded-xl p-5">
              <h2 className="font-semibold mb-4">
                Gallery Assets
              </h2>

              <div className="grid grid-cols-3 gap-2 mb-4">
                {galleryAssets.map(
                  (asset) => (
                    <img
                      key={
                        asset.id
                      }
                      src={
                        asset.url
                      }
                      alt=""
                      className="aspect-square object-cover border rounded-lg"
                    />
                  )
                )}
              </div>

              <button
                onClick={() =>
                  setGalleryModal(
                    true
                  )
                }
                className="w-full border rounded-lg p-3"
              >
                Select Gallery
              </button>
            </div>

            <div className="bg-white border rounded-xl p-5">
              <h2 className="font-semibold mb-4">
                Download Files
              </h2>

              <div className="space-y-2 mb-4">
                {downloadFiles.map(
                  (file) => (
                    <div
                      key={
                        file.id
                      }
                      className="border rounded-lg p-2 text-sm"
                    >
                      {
                        file.originalName
                      }
                    </div>
                  )
                )}
              </div>

              <button
                onClick={() =>
                  setFilesModal(
                    true
                  )
                }
                className="w-full border rounded-lg p-3"
              >
                Select Files
              </button>
            </div>

            <button
              onClick={
                saveProduct
              }
              disabled={
                loading
              }
              className="w-full bg-black text-white rounded-xl p-4"
            >
              {loading
                ? "Saving..."
                : "Create Product"}
            </button>
          </div>
        </div>
      </div>
    </>
  );
}