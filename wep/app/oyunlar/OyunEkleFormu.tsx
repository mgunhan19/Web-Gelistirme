import { oyunEkleEylemi } from "../actions";

export default function OyunEkleFormu() {
  return (
    <form
      action={oyunEkleEylemi}
      className="grid gap-3 max-w-md p-5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 shadow-sm"
    >
      <h2 className="text-lg font-semibold text-slate-800 dark:text-white">
        Yeni oyun ekle
      </h2>
      <input
        name="baslik"
        placeholder="Başlık"
        required
        className="border border-slate-300 dark:border-slate-600 p-2 rounded bg-transparent text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
      />
      <input
        name="tur"
        placeholder="Tür (örn. Aksiyon)"
        required
        className="border border-slate-300 dark:border-slate-600 p-2 rounded bg-transparent text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
      />
      <textarea
        name="aciklama"
        placeholder="Kısa açıklama"
        rows={3}
        className="border border-slate-300 dark:border-slate-600 p-2 rounded bg-transparent text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
      />
      <button
        type="submit"
        className="bg-blue-600 hover:bg-blue-700 text-white font-medium p-2 rounded transition cursor-pointer"
      >
        Ekle
      </button>
    </form>
  );
}
