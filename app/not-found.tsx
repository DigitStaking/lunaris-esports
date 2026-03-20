export default function NotFound() {
  console.log("❌ ROUTE NOT FOUND");

  return (
    <div className="flex h-screen items-center justify-center bg-black text-white">
      <div className="text-center">
        <h1 className="text-5xl font-black text-red-500">404</h1>
        <p className="mt-4 text-white/70">
          This route does not exist.
        </p>

        <p className="mt-2 text-sm text-white/40">
          Check your /app folder structure.
        </p>
      </div>
    </div>
  );
}