import Link from "next/link";
import { oyunlariGetir } from "@/lib/oyunlar";
import OyunKarti from "../components/OyunKarti";
import OyunEkleFormu from "./OyunEkleFormu";

export default async function OyunlarSayfasi() {
  const oyunlar = await oyunlariGetir();

  return (
    <main className="p-6 max-w-6xl mx-auto w-full space-y-8">
      <div>
        <h1 className="text-3xl font-bold mb-2 text-slate-800 dark:text-white">
          Oyunlar
        </h1>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          Kataloğumuzdaki tüm oyunları inceleyebilir, detaylarına tıklayarak ulaşabilirsiniz.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {oyunlar.map((oyun) => (
          <Link key={oyun.id} href={`/oyunlar/${oyun.id}`} className="block transition hover:scale-[1.01]">
            <OyunKarti baslik={oyun.baslik} tur={oyun.tur} />
          </Link>
        ))}
      </div>

      <div className="pt-6 border-t border-slate-200 dark:border-slate-700">
        <OyunEkleFormu />
      </div>
    </main>
  );
}
