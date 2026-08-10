"use server";

import { put } from "@vercel/blob";
import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

function parseSareeFields(formData: FormData) {
  const name = (formData.get("name") as string)?.trim();
  const description = (formData.get("description") as string)?.trim();
  const price = parseFloat(formData.get("price") as string);
  const category = (formData.get("category") as string)?.trim();
  const stock = parseInt(formData.get("stock") as string, 10);
  const color = (formData.get("color") as string)?.trim();

  if (!name || !description || !category || !color) {
    throw new Error("Missing required saree fields.");
  }
  if (Number.isNaN(price) || price < 0) {
    throw new Error("Price must be a valid non-negative number.");
  }
  if (Number.isNaN(stock) || stock < 0) {
    throw new Error("Stock must be a valid non-negative integer.");
  }

  return { name, description, price, category, stock, color };
}

// Create a new saree. Image upload is required on create.
export async function saveSaree(formData: FormData) {
  const fields = parseSareeFields(formData);
  const imageFile = formData.get("image") as File | null;

  let imageUrl: string | undefined;
  if (imageFile && imageFile.size > 0) {
    const blob = await put(imageFile.name, imageFile, {
      access: "public",
      addRandomSuffix: true,
    });
    imageUrl = blob.url;
  }

  await prisma.saree.create({
    data: { ...fields, imageUrl },
  });

  revalidatePath("/admin/products");
  revalidatePath("/admin/inventory");
  revalidatePath("/shop");
  revalidatePath("/");
  redirect("/admin/products");
}

// Update an existing saree. Image is optional — only replaced if a new file is provided.
export async function updateSaree(id: string, formData: FormData) {
  const fields = parseSareeFields(formData);
  const imageFile = formData.get("image") as File | null;

  let imageUrl: string | undefined;
  if (imageFile && imageFile.size > 0) {
    const blob = await put(imageFile.name, imageFile, {
      access: "public",
      addRandomSuffix: true,
    });
    imageUrl = blob.url;
  }

  await prisma.saree.update({
    where: { id },
    data: { ...fields, ...(imageUrl ? { imageUrl } : {}) },
  });

  revalidatePath("/admin/products");
  revalidatePath("/admin/inventory");
  revalidatePath("/shop");
  revalidatePath(`/product/${id}`);
  revalidatePath("/");
  redirect("/admin/products");
}

// Delete a saree. Blocked if it has existing orders (referential integrity) —
// surfaces as a thrown error the caller can show to the admin.
export async function deleteSaree(id: string) {
  const orderCount = await prisma.order.count({ where: { sareeId: id } });
  if (orderCount > 0) {
    throw new Error(
      `Cannot delete this saree: it is referenced by ${orderCount} existing order(s). Consider setting stock to 0 instead.`
    );
  }
  await prisma.saree.delete({ where: { id } });

  revalidatePath("/admin/products");
  revalidatePath("/admin/inventory");
  revalidatePath("/shop");
  revalidatePath("/");
}