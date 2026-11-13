import Link from "next/link";

export default function Home() {
  return (
    <main className="p-8 max-w-4xl mx-auto flex flex-col items-center text-center mt-12">
      <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight mb-4 text-slate-800 dark:text-white">
        Oyun Dünyasına Hoş Geldiniz 🎮
      </h1>
      <p className="text-lg text-slate-600 dark:text-slate-300 max-w-2xl mb-8">
        En popüler oyunları keşfedin, inceleyin ve favori listenize ekleyin. Responsive ve karanlık mod desteğiyle tüm cihazlarda kesintisiz deneyim.
      </p>
      <div className="flex gap-4">
        <Link
          href="/oyunlar"
          className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg shadow transition"
        >
          Oyunları Keşfet
        </Link>
        <Link
          href="/hakkinda"
          className="px-6 py-3 border border-slate-300 dark:border-slate-600 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-800 dark:text-white font-semibold rounded-lg transition"
        >
          Hakkında
        </Link>
      </div>
    </main>
  );
}
