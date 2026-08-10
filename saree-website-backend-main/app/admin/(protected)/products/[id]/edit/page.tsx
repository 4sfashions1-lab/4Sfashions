import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { updateSaree } from "@/lib/actions";
import SareeForm from "@/components/SareeForm";

export default async function EditSareePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const saree = await prisma.saree.findUnique({ where: { id } });

  if (!saree) notFound();

  const updateSareeWithId = updateSaree.bind(null, id);

  return (
    <main className="flex-1 overflow-y-auto p-6 md:p-10 bg-gray-100 min-h-screen">
      <div className="mx-auto max-w-5xl mb-6">
        <h1 className="text-lg font-semibold text-gray-900">Edit Saree</h1>
        <p className="text-xs text-gray-500 mt-1">{saree.name}</p>
      </div>
      <SareeForm
        action={updateSareeWithId}
        submitLabel="Save Changes"
        initialValues={{
          name: saree.name,
          description: saree.description,
          price: saree.price,
          category: saree.category,
          stock: saree.stock,
          color: saree.color,
          imageUrl: saree.imageUrl,
        }}
      />
    </main>
  );
}
