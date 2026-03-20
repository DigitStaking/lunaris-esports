import Navbar from "@/components/navbar";
import { createServerSupabase } from "@/lib/supabase-server";
import PartnerForm from "./partner-form";

export default async function EditPartnerPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const supabase = await createServerSupabase();
  const partnerId = Number(id);

  if (Number.isNaN(partnerId)) {
    return (
      <main className="min-h-screen bg-[#070809] text-white">
        <Navbar />
        <section className="px-4 py-12 sm:px-6 lg:px-12">
          <div className="mx-auto max-w-4xl border border-red-500/30 bg-red-500/10 p-6">
            <p className="text-sm uppercase tracking-[0.14em] text-red-400">
              Invalid partner id.
            </p>
          </div>
        </section>
      </main>
    );
  }

  const { data: partner, error } = await supabase
    .from("partners")
    .select("*")
    .eq("id", partnerId)
    .maybeSingle();

  if (error || !partner) {
    return (
      <main className="min-h-screen bg-[#070809] text-white">
        <Navbar />
        <section className="px-4 py-12 sm:px-6 lg:px-12">
          <div className="mx-auto max-w-4xl border border-red-500/30 bg-red-500/10 p-6">
            <p className="text-sm uppercase tracking-[0.14em] text-red-400">
              Partner not found.
            </p>
          </div>
        </section>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#070809] text-white">
      <Navbar />
      <PartnerForm partner={partner} />
    </main>
  );
}