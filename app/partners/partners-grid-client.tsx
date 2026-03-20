"use client";

import Image from "next/image";
import { ExternalLink, ChevronRight, ChevronUp } from "lucide-react";
import { useState } from "react";

type Partner = {
  id: number;
  name: string;
  logo: string | null;
  website: string | null;
  description: string | null;
};

export default function PartnersGridClient({
  partners,
}: {
  partners: Partner[];
}) {
  const [openId, setOpenId] = useState<number | null>(null);

  return (
    <div className="grid items-start gap-6 lg:grid-cols-2">
      {partners.map((partner) => {
        const isOpen = openId === partner.id;

        return (
          <div
            key={partner.id}
            className={`self-start overflow-hidden border border-white/10 bg-white/[0.02] transition-all duration-300 hover:border-[#D5182A]/35 hover:bg-white/[0.04] ${
              isOpen ? "shadow-[0_0_24px_rgba(213,24,42,0.10)]" : ""
            }`}
          >
            <div className="grid grid-cols-1 md:grid-cols-[240px_1fr]">
              <div className="flex min-h-[220px] items-center justify-center border-b border-white/10 bg-[#0A0B0C] p-8 md:min-h-[270px] md:border-b-0 md:border-r">
                {partner.logo ? (
                  <Image
                    src={partner.logo}
                    alt={partner.name}
                    width={220}
                    height={120}
                    className="max-h-28 w-auto object-contain transition duration-300 hover:scale-105"
                  />
                ) : (
                  <span className="text-center text-2xl font-black uppercase text-white">
                    {partner.name}
                  </span>
                )}
              </div>

              <div className="p-6 sm:p-8">
                <div className="mb-4 flex items-start justify-between gap-4">
                  <h2 className="text-2xl font-black uppercase sm:text-3xl">
                    {partner.name}
                  </h2>

                  {partner.website ? (
                    <a
                      href={partner.website}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-1 shrink-0 text-white/70 transition duration-300 hover:text-[#D5182A]"
                      aria-label={`Visit ${partner.name}`}
                    >
                      <ExternalLink size={20} />
                    </a>
                  ) : (
                    <ExternalLink size={20} className="mt-1 shrink-0 text-white/30" />
                  )}
                </div>

                <div
                  className={`overflow-hidden text-sm leading-7 text-white/72 transition-all duration-300 sm:text-base sm:leading-8 ${
                    isOpen ? "max-h-[500px]" : "max-h-[130px]"
                  }`}
                >
                  <p>
                    {partner.description?.trim()
                      ? partner.description
                      : `${partner.name} Is One Of The Brands Working With Lunaris Through Gaming, Esports, Community, Or Partnership Activations.`}
                  </p>
                </div>

                <div className="mt-8 flex items-center justify-between gap-4">
                  <button
                    type="button"
                    onClick={() => setOpenId(isOpen ? null : partner.id)}
                    className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-white/75 transition hover:text-[#D5182A]"
                  >
                    {isOpen ? "Read Less" : "Read More"}
                    {isOpen ? <ChevronUp size={16} /> : <ChevronRight size={16} />}
                  </button>

                  {partner.website ? (
                    <a
                      href={partner.website}
                      target="_blank"
                      rel="noreferrer"
                      className="text-xs font-bold uppercase tracking-[0.2em] text-white/55 transition hover:text-[#D5182A]"
                    >
                      Visit Site
                    </a>
                  ) : null}
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}