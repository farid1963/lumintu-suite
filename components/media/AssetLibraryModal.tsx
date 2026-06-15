"use client";

import { useEffect, useState } from "react";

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

interface AssetLibraryModalProps {
  open: boolean;
  multiple?: boolean;
  title?: string;

  selectedIds: number[];

  onClose: () => void;

  onSelect: (
    items: MediaItem[]
  ) => void;
}

export default function AssetLibraryModal({
  open,
  multiple = false,
  title = "Asset Library",

  selectedIds,

  onClose,

  onSelect,
}: AssetLibraryModalProps) {
  const [loading, setLoading] =
    useState(false);

  const [media, setMedia] =
    useState<MediaItem[]>([]);

  const [search, setSearch] =
    useState("");

  const [selected, setSelected] =
    useState<number[]>(
      selectedIds || []
    );

  useEffect(() => {
    setSelected(
      selectedIds || []
    );
  }, [selectedIds]);

  useEffect(() => {
    if (!open) return;

    loadMedia();
  }, [open]);

  async function loadMedia() {
    try {
      setLoading(true);

      const response =
        await fetch("/api/media");

      const result =
        await response.json();

      if (
        result.success
      ) {
        setMedia(
          result.media || []
        );
      }
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  }

  function toggleAsset(
    id: number
  ) {
    if (!multiple) {
      setSelected([id]);
      return;
    }

    if (
      selected.includes(id)
    ) {
      setSelected(
        selected.filter(
          (item) =>
            item !== id
        )
      );
      return;
    }

    setSelected([
      ...selected,
      id,
    ]);
  }

  function handleConfirm() {
    const assets =
      media.filter((item) =>
        selected.includes(
          item.id
        )
      );

    onSelect(assets);
    onClose();
  }

  if (!open) {
    return null;
  }

  const filtered =
    media.filter((item) => {
      const keyword =
        search.toLowerCase();

      return (
        item.filename
          ?.toLowerCase()
          .includes(
            keyword
          ) ||
        item.originalName
          ?.toLowerCase()
          .includes(
            keyword
          )
      );
    });

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-6">
      <div className="bg-white rounded-2xl w-full max-w-6xl max-h-[90vh] overflow-hidden shadow-2xl">
        <div className="border-b px-6 py-4 flex items-center justify-between">
          <h2 className="text-xl font-semibold">
            {title}
          </h2>

          <button
            onClick={
              onClose
            }
            className="border rounded-lg px-4 py-2"
          >
            Close
          </button>
        </div>

        <div className="p-6 border-b">
          <input
            className="w-full border rounded-xl p-3"
            placeholder="Search asset..."
            value={search}
            onChange={(e) =>
              setSearch(
                e.target.value
              )
            }
          />
        </div>

        <div className="p-6 overflow-y-auto max-h-[60vh]">
          {loading ? (
            <div className="text-center py-20">
              Loading Assets...
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-4 xl:grid-cols-5 gap-4">
              {filtered.map(
                (item) => {
                  const isImage =
                    item.mimeType?.startsWith(
                      "image"
                    );

                  const active =
                    selected.includes(
                      item.id
                    );

                  return (
                    <div
                      key={
                        item.id
                      }
                      onClick={() =>
                        toggleAsset(
                          item.id
                        )
                      }
                      className={`cursor-pointer border rounded-xl overflow-hidden transition ${
                        active
                          ? "border-black ring-2 ring-black"
                          : ""
                      }`}
                    >
                      <div className="aspect-square bg-gray-100 flex items-center justify-center overflow-hidden">
                        {isImage ? (
                          <img
                            src={
                              item.url
                            }
                            alt={
                              item.originalName
                            }
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <div className="text-center p-3 text-xs">
                            FILE
                          </div>
                        )}
                      </div>

                      <div className="p-3">
                        <p className="text-xs font-medium truncate">
                          {
                            item.originalName
                          }
                        </p>

                        <p className="text-xs text-gray-500 truncate">
                          {
                            item.extension
                          }
                        </p>
                      </div>
                    </div>
                  );
                }
              )}
            </div>
          )}
        </div>

        <div className="border-t p-4 flex justify-between items-center">
          <div className="text-sm text-gray-500">
            {selected.length}
            {" "}
            asset selected
          </div>

          <button
            onClick={
              handleConfirm
            }
            className="bg-black text-white px-5 py-3 rounded-xl"
          >
            Use Selected
          </button>
        </div>
      </div>
    </div>
  );
}