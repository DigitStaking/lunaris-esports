import Link from "next/link";
import { ChevronRight } from "lucide-react";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import { createServerSupabase } from "@/lib/supabase-server";
import PartnersGridClient from "./partners-grid-client";

type Partner = {
  id: number;
  name: string;
  logo: string | null;
  website: string | null;
  description: string | null;
  order_index: number | null;
};

export default async function PartnersPage() {
  const supabase = await createServerSupabase();;

  const { data: partnersData } = await supabase
    .from("partners")
    .select("*")
    .order("order_index", { ascending: true })
    .order("id", { ascending: true });

  const partners = (partnersData ?? []) as Partner[];

  return (
    <main className="min-h-screen bg-[#070809] text-[#F5F5F5]">
      <Navbar />

      <section className="border-b border-white/10 px-4 py-16 sm:px-6 lg:px-12 lg:py-24">
        <div className="mx-auto max-w-6xl">
          <p className="mb-4 text-xs uppercase tracking-[0.3em] text-[#D5182A] sm:text-sm">
            Support
          </p>

          <h1 className="text-4xl font-black uppercase leading-[0.92] sm:text-6xl lg:text-7xl">
            Our Partners
          </h1>

          <div className="mt-8 max-w-4xl">
            <p className="text-sm leading-7 text-white/72 sm:text-base sm:leading-8">
              We Are Proud To Work With Brands That Believe In Gaming,
              Competition, Community, And Youth Culture. Through Esports,
              Content, And Activations, Lunaris Creates Meaningful Opportunities
              For Partners To Connect With Moroccan Gamers.
            </p>

            <div className="mt-8">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 border border-[#D5182A] bg-[#D5182A] px-6 py-3 text-xs font-bold uppercase tracking-[0.2em] text-white transition duration-300 hover:-translate-y-0.5 hover:bg-transparent hover:text-[#D5182A]"
              >
                Get In Touch
                <ChevronRight size={16} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="px-4 py-14 sm:px-6 lg:px-12 lg:py-18">
        <div className="mx-auto max-w-7xl">
          {partners.length ? (
            <PartnersGridClient partners={partners} />
          ) : (
            <div className="border border-white/10 bg-white/[0.03] p-8 text-white/55">
              No Partners Yet.
            </div>
          )}
        </div>
      </section>

      <Footer />
    </main>
  );
}