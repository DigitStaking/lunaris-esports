import Image from "next/image";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";

const logos = [
  {
    title: "logo",
    file: "/images/logo/lunaris-logo.png",
    bgClass: "bg-black/40",
  },
  {
    title: "lunaris full",
    file: "/images/logo/lunaris-full.png",
    bgClass: "bg-black/40",
  },
  {
    title: "lunaris black",
    file: "/images/logo/lunaris-black.png",
    bgClass: "bg-white",
  },
];

function DownloadIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className="h-4 w-4"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M12 3v11" />
      <path d="M8 10l4 4 4-4" />
      <path d="M4 21h16" />
    </svg>
  );
}

export default function BrandPage() {
  return (
    <main className="min-h-screen bg-[#0A0B0C] text-[#F5F5F5]">
      <Navbar />

      <section className="border-b border-white/10 px-6 py-20 lg:px-12">
        <div className="mx-auto max-w-6xl text-center">
          <p className="mb-4 text-sm uppercase tracking-[0.35em] text-[#D5182A]">
            brand guidelines
          </p>

          <h1 className="text-5xl font-black uppercase leading-none sm:text-7xl">
            using the lunaris brand correctly
          </h1>

          <p className="mx-auto mt-6 max-w-3xl text-base leading-7 text-white/70 sm:text-lg">
            These guidelines explain how to use the lunaris name, logo, colors,
            and brand presentation consistently across social media, content,
            partnerships, and public communication.
          </p>
        </div>
      </section>

      <section className="px-6 py-16 lg:px-12">
        <div className="mx-auto max-w-6xl">
          <div className="grid gap-8 lg:grid-cols-2">
            <div className="border border-white/10 bg-white/[0.03] p-8">
  <p className="mb-6 text-sm uppercase tracking-[0.3em] text-[#D5182A]">
    logos
  </p>

  <div className="grid gap-6 sm:grid-cols-3">

    <a
      href="/images/logo/lunaris-logo.png"
      target="_blank"
      rel="noreferrer"
      className="flex h-[180px] items-center justify-center border border-white/10 bg-black/40 transition hover:border-[#D5182A]/40"
    >
      <Image
        src="/images/logo/lunaris-logo.png"
        alt="lunaris logo"
        width={260}
        height={160}
        className="max-h-[150px] w-auto object-contain"
      />
    </a>

    <a
      href="/images/logo/lunaris-full.png"
      target="_blank"
      rel="noreferrer"
      className="flex h-[180px] items-center justify-center border border-white/10 bg-black/40 transition hover:border-[#D5182A]/40"
    >
      <Image
        src="/images/logo/lunaris-full.png"
        alt="lunaris full"
        width={260}
        height={160}
        className="max-h-[150px] w-auto object-contain"
      />
    </a>

    <a
      href="/images/logo/lunaris-black.png"
      target="_blank"
      rel="noreferrer"
      className="flex h-[180px] items-center justify-center border border-white/10 bg-white transition hover:border-[#D5182A]/40"
    >
      <Image
        src="/images/logo/lunaris-black.png"
        alt="lunaris black"
        width={260}
        height={160}
        className="max-h-[150px] w-auto object-contain"
      />
    </a>

  </div>
</div>

            <div className="space-y-6">
              <div className="border border-white/10 bg-white/[0.03] p-6">
                <h2 className="text-2xl font-black uppercase">logo usage</h2>
                <p className="mt-4 text-sm leading-7 text-white/70">
                  Always keep the logo clear, sharp, and properly spaced. do not
                  stretch, distort, rotate, or change the proportions of the
                  lunaris mark.
                </p>
              </div>

              <div className="border border-white/10 bg-white/[0.03] p-6">
                <h2 className="text-2xl font-black uppercase">colors</h2>
                <div className="mt-4 grid gap-4 sm:grid-cols-3">
                  <div className="border border-white/10 p-4">
                    <div className="h-16 bg-[#D5182A]" />
                    <p className="mt-3 text-xs font-bold uppercase tracking-[0.15em]">
                      red
                    </p>
                    <p className="mt-1 text-sm text-white/65">#D5182A</p>
                  </div>

                  <div className="border border-white/10 p-4">
                    <div className="h-16 bg-[#0A0B0C]" />
                    <p className="mt-3 text-xs font-bold uppercase tracking-[0.15em]">
                      black
                    </p>
                    <p className="mt-1 text-sm text-white/65">#0A0B0C</p>
                  </div>

                  <div className="border border-white/10 p-4">
                    <div className="h-16 bg-[#F5F5F5]" />
                    <p className="mt-3 text-xs font-bold uppercase tracking-[0.15em]">
                      white
                    </p>
                    <p className="mt-1 text-sm text-white/65">#F5F5F5</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            <div className="border border-white/10 bg-white/[0.03] p-6">
              <h3 className="text-2xl font-black uppercase">do</h3>
              <ul className="mt-4 space-y-3 text-sm leading-7 text-white/70">
                <li>Use high quality logo files</li>
                <li>Keep red, black, and white consistent</li>
                <li>Maintain clear spacing around the logo</li>
                <li>Use clean and bold visual layouts</li>
              </ul>
            </div>

            <div className="border border-white/10 bg-white/[0.03] p-6">
              <h3 className="text-2xl font-black uppercase">don&apos;t</h3>
              <ul className="mt-4 space-y-3 text-sm leading-7 text-white/70">
                <li>Do not stretch or squash the logo</li>
                <li>Do not apply random colors</li>
                <li>Do not place the logo on busy unreadable backgrounds</li>
                <li>Do not use low resolution versions</li>
              </ul>
            </div>

            <div className="border border-white/10 bg-white/[0.03] p-6">
              <h3 className="text-2xl font-black uppercase">tone</h3>
              <p className="mt-4 text-sm leading-7 text-white/70">
                Lunaris communication should feel competitive, modern, bold, and
                confident. visuals and messaging should stay clean, strong, and
                premium.
              </p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}