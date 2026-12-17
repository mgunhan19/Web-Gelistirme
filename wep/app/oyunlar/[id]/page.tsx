import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { oyunGetir, oyunlariGetir } from "@/lib/oyunlar";

export async function generateStaticParams() {
  const oyunlar = await oyunlariGetir();
  return oyunlar.map((o) => ({ id: String(o.id) }));
}

async function OyunIcerik({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const oyun = await oyunGetir(Number(id));

  if (!oyun) notFound();

  return (
    <div className="p-6 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 shadow">
      <div className="flex items-center justify-between mb-4">
        <h1 className="text-3xl font-bold text-slate-800 dark:text-white">
          {oyun.baslik}
        </h1>
        <span className="px-3 py-1 text-xs font-semibold rounded-full bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200">
          {oyun.tur}
        </span>
      </div>
      <p className="text-slate-600 dark:text-slate-300 leading-relaxed text-base">
        {oyun.aciklama || "Bu oyun için henüz detaylı bir açıklama girilmemiş."}
      </p>
    </div>
  );
}

export default function OyunDetay({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <main className="p-8 max-w-3xl mx-auto space-y-6">
      <Link
        href="/oyunlar"
        className="inline-flex items-center text-sm font-medium text-blue-600 dark:text-blue-400 hover:underline"
      >
        ← Oyunlar Listesine Geri Dön
      </Link>

      <Suspense fallback={<div className="p-6 text-slate-500">Yükleniyor...</div>}>
        <OyunIcerik params={params} />
      </Suspense>
    </main>
  );
}
