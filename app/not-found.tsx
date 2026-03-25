import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[#0A0B0C] text-white px-6">
      <div className="text-center">
        <h1 className="text-6xl font-black text-[#D5182A]">404</h1>

        <p className="mt-4 text-lg text-white/70">
          Page not found.
        </p>

        <p className="mt-2 text-sm text-white/50">
          The page you are looking for doesn't exist.
        </p>

        <Link
          href="/"
          className="mt-6 inline-block border border-white/20 px-6 py-3 text-sm uppercase tracking-wider hover:border-[#D5182A] hover:text-[#D5182A]"
        >
          Back to Home
        </Link>
      </div>
    </main>
  );
}