# Oyun Portalı — Web Programlama Dönem Projesi (Faz-1)

**Geliştirici:** Mehmet Günhan  
**Ders:** Web Programlama · Dijital Oyun Geliştirme Lisans Programı

Bu proje, Next.js (App Router), TypeScript ve Tailwind CSS kullanılarak geliştirilmiş, responsive ve dark mode destekli modern bir oyun tanıtım ve katalog platformudur.

---

## 📌 Proje Faz-1 Kapsamı ve Özellikleri

- **Modern Mimari (Next.js App Router):**
  - Dosya tabanlı yönlendirme ve sunucu bileşenleri (Server Components) ile hızlı sayfa render performansı.
  - Dinamik rota yapısı: `/oyunlar/[id]` ile her oyunun özel detay sayfası.
  - 404 hata yönetimi (`notFound()` ve `not-found.tsx`).

- **Responsive Tasarım & Dark Mode (Tailwind CSS):**
  - Mobile-first yaklaşımı ile mobil, tablet (`md:`) ve masaüstü (`lg:`) ekranlarla tam uyumlu ızgara düzeni (`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3`).
  - React Context tabanlı tema sağlayıcısı (`TemaSaglayici`) ve tek tıkla açık/koyu tema geçişi sağlayan `TemaButonu`.

- **Veri Katmanı & Route Handlers (API Uçları):**
  - `lib/oyunlar.ts`: Bellek içi veri yönetimi ve asenkron CRUD fonksiyonları.
  - `GET /api/oyunlar`: Tüm oyunları listeler.
  - `GET /api/oyunlar?tur=Aksiyon`: Kategoriye göre filtreler.
  - `GET /api/oyunlar/[id]`: İlgili id'ye sahip oyunu döndürür, yoksa `404 Not Found` verir.
  - `POST /api/oyunlar`: Yeni oyun ekler (`400 Bad Request` ve `201 Created` durum kodları).

- **Server Actions:**
  - `oyunEkleEylemi`: Kullanıcı arayüzünden doğrudan sunucu tarafında çalışan ve form gönderimi sonrası `revalidatePath("/oyunlar")` ile listeyi otomatik tazeleyen form yapısı.

---

## 📁 Sayfa ve Rota Yapısı

| Rota | Açıklama |
|---|---|
| `/` | Ana Sayfa (Karşılama ve hızlı yönlendirmeler) |
| `/oyunlar` | Oyun Kataloğu (Responsive kart listesi + Yeni Oyun Ekle formu) |
| `/oyunlar/[id]` | Oyun Detay Sayfası (Dinamik rota) |
| `/hakkinda` | Proje Hakkında Sayfası |
| `/api/oyunlar` | REST API — Oyun listeleme ve ekleme |
| `/api/oyunlar/[id]` | REST API — Tek oyun getirme |

---

## 🚀 Kurulum ve Çalıştırma

Projeyi yerel makinenizde çalıştırmak için:

1. Depoyu klonlayın:
   ```bash
   git clone https://github.com/mgunhan19/Web-Gelistirme.git
   cd Web-Gelistirme/wep
   ```

2. Bağımlılıkları yükleyin:
   ```bash
   npm install
   ```

3. Geliştirici sunucusunu başlatın:
   ```bash
   npm run dev
   ```

4. Tarayıcınızda [http://localhost:3000](http://localhost:3000) adresini açın.

---

## 🧪 API Testleri (cURL Örnekleri)

- **Tüm oyunları listele:**
  ```bash
  curl http://localhost:3000/api/oyunlar
  ```

- **Türüne göre filtrele:**
  ```bash
  curl http://localhost:3000/api/oyunlar?tur=Aksiyon
  ```

- **Tek bir oyunu getir:**
  ```bash
  curl http://localhost:3000/api/oyunlar/2
  ```

- **Olmayan id için 404 kontrolü:**
  ```bash
  curl -i http://localhost:3000/api/oyunlar/99
  ```

- **Yeni oyun ekle (POST):**
  ```bash
  curl -i -X POST http://localhost:3000/api/oyunlar \
    -H "Content-Type: application/json" \
    -d '{"baslik":"Zindan Ustası","tur":"RPG","aciklama":"Zindanları keşfet."}'
  ```

- **Eksik alanla ekleme testi (400 Bad Request):**
  ```bash
  curl -i -X POST http://localhost:3000/api/oyunlar \
    -H "Content-Type: application/json" \
    -d '{"tur":"RPG"}'
  ```
