import Image from "next/image";
import Link from "next/link";
import { Instagram, Youtube, MessageCircle } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#070809] px-4 py-14 text-[#F5F5F5] sm:px-6 lg:px-12">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-10 md:grid-cols-2 xl:grid-cols-4">
          <div>
            <div className="mb-5 flex items-center gap-4">
              <Image
                src="/images/logo/lunaris-logo.png"
                alt="Lunaris Esports"
                width={52}
                height={52}
                className="h-12 w-12 object-contain"
              />

              <div>
                <p className="text-2xl font-black uppercase tracking-[0.12em]">
                  Lunaris
                </p>
                <p className="text-sm uppercase tracking-[0.32em] text-white/60">
                  Esports
                </p>
              </div>
            </div>

            <p className="max-w-sm text-sm leading-7 text-white/68">
              Competitive Teams, Creator Power, Community Growth, And The Future
              Of Esports In Morocco.
            </p>
          </div>

          <div>
            <p className="mb-5 text-xs font-bold uppercase tracking-[0.28em] text-[#D5182A]">
              Navigation
            </p>

            <div className="space-y-3 text-sm text-white/80">
              <Link href="/" className="block transition hover:text-[#D5182A]">
                Home
              </Link>
              <Link href="/about" className="block transition hover:text-[#D5182A]">
                About Lunaris
              </Link>
              <Link href="/teams" className="block transition hover:text-[#D5182A]">
                Teams
              </Link>
              <Link href="/creators" className="block transition hover:text-[#D5182A]">
                Our Creators
              </Link>
              <Link href="/matches" className="block transition hover:text-[#D5182A]">
                Matches
              </Link>
              <Link
                href="/achievements"
                className="block transition hover:text-[#D5182A]"
              >
                Achievements
              </Link>
            </div>
          </div>

          <div>
            <p className="mb-5 text-xs font-bold uppercase tracking-[0.28em] text-[#D5182A]">
              Organization
            </p>

            <div className="space-y-3 text-sm text-white/80">
              <Link href="/partners" className="block transition hover:text-[#D5182A]">
                Partners
              </Link>
              <Link href="/contact" className="block transition hover:text-[#D5182A]">
                Contact
              </Link>
            </div>
          </div>

          <div>
            <p className="mb-5 text-xs font-bold uppercase tracking-[0.28em] text-[#D5182A]">
              Socials
            </p>

            <div className="flex flex-wrap gap-3">
              <a
                href="https://www.instagram.com/lunaris.esports"
                target="_blank"
                rel="noreferrer"
                className="flex h-11 w-11 items-center justify-center border border-white/10 bg-white/[0.03] text-white transition hover:-translate-y-1 hover:border-[#D5182A]/40 hover:text-[#D5182A]"
                aria-label="Instagram"
              >
                <Instagram size={18} />
              </a>

              <a
                href="https://www.youtube.com/@LUNARIS.Esport"
                target="_blank"
                rel="noreferrer"
                className="flex h-11 w-11 items-center justify-center border border-white/10 bg-white/[0.03] text-white transition hover:-translate-y-1 hover:border-[#D5182A]/40 hover:text-[#D5182A]"
                aria-label="YouTube"
              >
                <Youtube size={18} />
              </a>

              <a
                href="https://discord.com/invite/lunaris-esports"
                target="_blank"
                rel="noreferrer"
                className="flex h-11 w-11 items-center justify-center border border-white/10 bg-white/[0.03] text-white transition hover:-translate-y-1 hover:border-[#D5182A]/40 hover:text-[#D5182A]"
                aria-label="Discord"
              >
                <MessageCircle size={18} />
              </a>

              <a
                href="https://x.com/Lunaris_Esports"
                target="_blank"
                rel="noreferrer"
                className="flex h-11 w-11 items-center justify-center border border-white/10 bg-white/[0.03] text-white transition hover:-translate-y-1 hover:border-[#D5182A]/40 hover:text-[#D5182A]"
                aria-label="X"
              >
                <span className="text-sm font-black">X</span>
              </a>
            </div>

            <p className="mt-6 text-sm text-white/65">
              Follow Lunaris For Team Updates, Content, Events, And Community News.
            </p>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-4 border-t border-white/10 pt-6 text-xs uppercase tracking-[0.24em] text-white/45 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 Lunaris Esports</p>
          <p>Morocco • Esports • Community • Culture</p>
        </div>
      </div>
    </footer>
  );
}