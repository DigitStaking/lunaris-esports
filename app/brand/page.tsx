import Image from "next/image";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";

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
            these guidelines explain how to use the lunaris name, logo, colors,
            and brand presentation consistently across social media, content,
            partnerships, and public communication.
          </p>
        </div>
      </section>

      <section className="px-6 py-16 lg:px-12">
        <div className="mx-auto max-w-6xl">
          <div className="grid gap-8 lg:grid-cols-2">
            <div className="border border-white/10 bg-white/[0.03] p-8">
              <p className="mb-3 text-sm uppercase tracking-[0.3em] text-[#D5182A]">
                logo
              </p>
              <div className="flex min-h-[260px] items-center justify-center border border-white/10 bg-black/40 p-8">
                <Image
                  src="/images/logo/lunaris-logo.png"
                  alt="Lunaris logo"
                  width={260}
                  height={260}
                  className="h-auto w-[180px] object-contain sm:w-[220px]"
                />
              </div>
            </div>

            <div className="space-y-6">
              <div className="border border-white/10 bg-white/[0.03] p-6">
                <h2 className="text-2xl font-black uppercase">logo usage</h2>
                <p className="mt-4 text-sm leading-7 text-white/70">
                  always keep the logo clear, sharp, and properly spaced. do not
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
                    <p className="mt-3 text-xs font-bold uppercase tracking-[0.15em] text-black">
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
                <li>use high-quality logo files</li>
                <li>keep red, black, and white consistent</li>
                <li>maintain clear spacing around the logo</li>
                <li>use clean and bold visual layouts</li>
              </ul>
            </div>

            <div className="border border-white/10 bg-white/[0.03] p-6">
              <h3 className="text-2xl font-black uppercase">don&apos;t</h3>
              <ul className="mt-4 space-y-3 text-sm leading-7 text-white/70">
                <li>do not stretch or squash the logo</li>
                <li>do not apply random colors</li>
                <li>do not place the logo on busy unreadable backgrounds</li>
                <li>do not use low-resolution versions</li>
              </ul>
            </div>

            <div className="border border-white/10 bg-white/[0.03] p-6">
              <h3 className="text-2xl font-black uppercase">tone</h3>
              <p className="mt-4 text-sm leading-7 text-white/70">
                lunaris communication should feel competitive, modern, bold, and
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