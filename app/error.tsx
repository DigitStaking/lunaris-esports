"use client";

import { useEffect } from "react";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("🚨 GLOBAL ERROR:", error);
  }, [error]);

  return (
    <html>
      <body className="flex min-h-screen items-center justify-center bg-black text-white">
        <div className="max-w-xl px-6 text-center">
          <p className="mb-3 text-sm uppercase tracking-[0.3em] text-red-500">
            build error
          </p>
          <h1 className="mb-4 text-4xl font-black uppercase">
            something broke
          </h1>
          <p className="mb-6 text-white/70">
            {error.message || "unknown error"}
          </p>
          <button
            onClick={() => reset()}
            className="border border-red-500 bg-red-500 px-6 py-3 text-xs font-bold uppercase tracking-[0.2em] text-white transition hover:bg-transparent hover:text-red-500"
          >
            try again
          </button>
        </div>
      </body>
    </html>
  );
}