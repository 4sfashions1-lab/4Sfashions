"use client";

import Image from "next/image";
import { useState } from "react";

export type SareeFormInitialValues = {
  name: string;
  description: string;
  price: number;
  category: string;
  stock: number;
  color: string;
  imageUrl: string | null;
};

const CATEGORIES = ["Kanchipuram", "Banarasi", "Soft Silk", "Cotton", "Festive Cottons", "Other"];

export default function SareeForm({
  action,
  initialValues,
  submitLabel,
}: {
  action: (formData: FormData) => void;
  initialValues?: SareeFormInitialValues;
  submitLabel: string;
}) {
  const [preview, setPreview] = useState<string | null>(initialValues?.imageUrl ?? null);

  return (
    <form action={action} className="mx-auto max-w-5xl space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 rounded-lg border border-gray-200 bg-white p-8 shadow-sm">
        {/* Left Column (Details) */}
        <div className="md:col-span-2 space-y-6">
          <div className="space-y-1">
            <label htmlFor="name" className="text-xs font-medium text-gray-600">
              Saree Name
            </label>
            <input
              id="name"
              name="name"
              type="text"
              defaultValue={initialValues?.name}
              className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
              required
            />
          </div>

          <div className="space-y-1">
            <label htmlFor="description" className="text-xs font-medium text-gray-600">
              Product Description
            </label>
            <textarea
              id="description"
              name="description"
              rows={6}
              defaultValue={initialValues?.description}
              className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
              required
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="space-y-1">
              <label htmlFor="price" className="text-xs font-medium text-gray-600">
                Price (INR)
              </label>
              <input
                id="price"
                name="price"
                type="number"
                step="0.01"
                min="0"
                defaultValue={initialValues?.price}
                className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm"
                required
              />
            </div>
            <div className="space-y-1">
              <label htmlFor="stock" className="text-xs font-medium text-gray-600">
                Stock Quantity
              </label>
              <input
                id="stock"
                name="stock"
                type="number"
                min="0"
                placeholder="10"
                defaultValue={initialValues?.stock}
                className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm"
                required
              />
            </div>
            <div className="space-y-1">
              <label htmlFor="color" className="text-xs font-medium text-gray-600">
                Color
              </label>
              <input
                id="color"
                name="color"
                type="text"
                placeholder="Enter saree color"
                defaultValue={initialValues?.color}
                className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm"
                required
              />
            </div>
            <div className="space-y-1">
              <label htmlFor="category" className="text-xs font-medium text-gray-600">
                Category
              </label>
              <select
                id="category"
                name="category"
                defaultValue={initialValues?.category ?? ""}
                className="w-full rounded-md border border-gray-300 px-3 py-2.5 text-sm bg-white"
                required
              >
                <option value="" disabled>
                  Select a category
                </option>
                {CATEGORIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Right Column (Image) */}
        <div className="space-y-6 pt-8 md:pt-0 border-t md:border-t-0 border-gray-200">
          <div className="space-y-2">
            <span className="text-xs font-medium text-gray-600 block">Saree Image</span>
            {preview && (
              <div className="relative h-40 w-full rounded-lg overflow-hidden border border-gray-200">
                <Image src={preview} alt="Preview" fill className="object-cover" sizes="300px" />
              </div>
            )}
            <label className="flex flex-col items-center justify-center gap-3 rounded-lg border-2 border-dashed border-gray-300 bg-gray-50 p-6 cursor-pointer hover:border-blue-400 transition">
              <UploadIcon className="h-8 w-8 text-gray-400" />
              <span className="text-sm font-medium text-blue-600">
                {initialValues ? "Replace Image (optional)" : "Upload Image"}
              </span>
              <input
                type="file"
                name="image"
                accept="image/*"
                className="hidden"
                required={!initialValues}
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file) setPreview(URL.createObjectURL(file));
                }}
              />
            </label>
          </div>
        </div>
      </div>

      <div className="flex justify-end gap-4 pt-4 border-t border-gray-200">
        <button
          type="submit"
          className="rounded-md bg-blue-600 px-6 py-2.5 text-sm font-medium text-white hover:bg-blue-700 transition"
        >
          {submitLabel}
        </button>
      </div>
    </form>
  );
}

function UploadIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M12 3v12" />
      <path d="M7 8l5-5 5 5" />
      <path d="M5 21h14a2 2 0 0 0 2-2v-5" />
      <path d="M3 21v-5a2 2 0 0 1 2-2" />
    </svg>
  );
}
