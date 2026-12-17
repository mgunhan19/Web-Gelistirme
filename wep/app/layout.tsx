import "./globals.css";
import Link from "next/link";
import TemaSaglayici from "./components/TemaSaglayici";
import TemaButonu from "./components/TemaButonu";

export const metadata = {
  title: "Oyun Portalı",
  description: "Tailwind CSS ile Responsive ve Dark Mode Destekli Oyun Portalı",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="tr">
      <body className="bg-white text-slate-900 dark:bg-slate-900 dark:text-white min-h-screen">
        <TemaSaglayici>
          <nav className="flex items-center justify-between p-4 border-b border-slate-200 dark:border-slate-700">
            <span className="text-lg font-bold">Oyun Portalı</span>
            <div className="flex items-center gap-6">
              <Link href="/" className="hover:text-blue-500 transition">Ana Sayfa</Link>
              <Link href="/oyunlar" className="hover:text-blue-500 transition">Oyunlar</Link>
              <Link href="/gorevler" className="hover:text-blue-500 transition">Görevler</Link>
              <Link href="/hakkinda" className="hover:text-blue-500 transition">Hakkında</Link>
              <TemaButonu />
            </div>
          </nav>
          {children}
        </TemaSaglayici>
      </body>
    </html>
  );
}
