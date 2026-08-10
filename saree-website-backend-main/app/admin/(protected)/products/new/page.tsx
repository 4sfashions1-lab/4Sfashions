import { saveSaree } from "@/lib/actions";
import SareeForm from "@/components/SareeForm";

export default function NewSareePage() {
  return (
    <main className="flex-1 overflow-y-auto p-6 md:p-10 bg-gray-100 min-h-screen">
      <div className="mx-auto max-w-5xl mb-6">
        <h1 className="text-lg font-semibold text-gray-900">Add New Saree</h1>
      </div>
      <SareeForm action={saveSaree} submitLabel="Submit Saree" />
    </main>
  );
}
