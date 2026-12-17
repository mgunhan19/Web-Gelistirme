import Link from "next/link";

export default function NotFound() {
  return (
    <main className="p-8 max-w-md mx-auto text-center space-y-4 my-16">
      <h2 className="text-4xl font-extrabold text-slate-800 dark:text-white">404</h2>
      <p className="text-slate-600 dark:text-slate-300">Aradığınız oyun veya sayfa bulunamadı.</p>
      <div>
        <Link
          href="/oyunlar"
          className="inline-block px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition"
        >
          Oyunlar Listesine Dön
        </Link>
      </div>
    </main>
  );
}
