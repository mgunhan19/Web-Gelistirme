import { useState, useEffect } from 'react';

// Oyun içinde kullanılacak olan kartların yüzeyindeki semboller (emojiler)
const CARD_SYMBOLS = ['🚀', '🎸', '🎨', '🍕', '🎮', '🏀', '👽', '👻'];

export default function MemoryGame() {
  // --- DURUM (STATE) YÖNETİMİ ---
  
  // Kullanıcının başlangıç ekranında mı yoksa oyun içinde mi olduğunu tutar
  const [isPlaying, setIsPlaying] = useState(false);

  // Oyun tahtasındaki tüm kartların listesini (id ve sembolleriyle birlikte) tutar
  const [cards, setCards] = useState([]);
  
  // O an tıklanıp yüzü çevrilmiş (açık olan) kartların indekslerini tutar
  const [flippedIndices, setFlippedIndices] = useState([]);
  
  // Birbiriyle başarılı şekilde eşleştirilmiş kartların indekslerini tutar
  const [matchedIndices, setMatchedIndices] = useState([]);
  
  // Oyuncunun yaptığı toplam hamle (iki kart açma) sayısını tutar
  const [moves, setMoves] = useState(0);
  
  // İki kart açıldığında, eşleşme kontrolü yapılırken sistem meşgulken başka karta tıklanmasını engeller
  const [isChecking, setIsChecking] = useState(false);

  // --- OYUN MANTIĞI FONKSİYONLARI ---

  // Oyunu sıfırlayan, kartları karıştıran ve başlatan fonksiyon
  const initializeGame = () => {
    // 1. Orijinal sembol dizisini kendisiyle birleştirerek her sembolden iki tane olmasını sağlıyoruz
    // 2. Math.random() - 0.5 kullanarak dizideki elemanları rastgele sıralıyoruz (karıştırıyoruz)
    // 3. Her bir karta benzersiz bir 'id' ve 'symbol' atayarak yeni bir nesne dizisi oluşturuyoruz
    const shuffledCards = [...CARD_SYMBOLS, ...CARD_SYMBOLS]
      .sort(() => Math.random() - 0.5)
      .map((symbol, index) => ({ id: index, symbol }));

    // Karıştırılmış yeni kartları state'e kaydediyoruz
    setCards(shuffledCards);
    // Açık kartları sıfırlıyoruz
    setFlippedIndices([]);
    // Eşleşmiş kartları sıfırlıyoruz
    setMatchedIndices([]);
    // Hamle sayısını sıfırlıyoruz
    setMoves(0);
    // Oyun ekranını görünür yapıyoruz
    setIsPlaying(true); 
  };

  // Bir karta tıklandığında çalışacak olan fonksiyon
  const handleCardClick = (index) => {
    // Eğer:
    // 1. Sistem şu an eşleşme kontrolü yapıyorsa (isChecking)
    // 2. Tıklanan kart zaten şu an açıksa (flippedIndices.includes)
    // 3. Tıklanan kart zaten eşleşmiş bir kartsa (matchedIndices.includes)
    // İşlem yapmadan fonksiyondan çık (return) ve tıklamayı yoksay
    if (
      isChecking ||
      flippedIndices.includes(index) ||
      matchedIndices.includes(index)
    ) {
      return; 
    }

    // Tıklanan kartın indeksini, mevcut açık kartlar listesine ekle
    const newFlippedIndices = [...flippedIndices, index];
    setFlippedIndices(newFlippedIndices);

    // Eğer tam olarak iki kart açıldıysa, eşleşme kontrolü yapma zamanı gelmiştir
    if (newFlippedIndices.length === 2) {
      // Eşleşme kontrolü sırasında başka karta tıklanmasını engelle
      setIsChecking(true);
      // Hamle sayısını 1 artır
      setMoves((prev) => prev + 1);

      // Açılan birinci ve ikinci kartın indekslerini değişkene al
      const [firstIndex, secondIndex] = newFlippedIndices;
      
      // İki kartın üzerindeki semboller aynı mı diye kontrol et
      if (cards[firstIndex].symbol === cards[secondIndex].symbol) {
        // Eşleşme BAŞARILI:
        // Bu iki kartın indeksini kalıcı olarak eşleşenler listesine ekle
        setMatchedIndices((prev) => [...prev, firstIndex, secondIndex]);
        // Açık kartlar (flipped) listesini temizle
        setFlippedIndices([]);
        // Kontrol aşamasını bitir, yeni tıklamalara izin ver
        setIsChecking(false);
      } else {
        // Eşleşme BAŞARISIZ:
        // Oyuncunun kartları görebilmesi için 1 saniye (1000ms) bekle
        setTimeout(() => {
          // Açık olan kartları geri kapat (listeden çıkar)
          setFlippedIndices([]);
          // Kontrol aşamasını bitir, yeni tıklamalara izin ver
          setIsChecking(false);
        }, 1000);
      }
    }
  };

  // Oyun bitti mi kontrolü: 
  // Kartlar belleğe yüklenmişse VE eşleşen kart sayısı toplam kart sayısına eşitse oyun bitmiştir
  const isGameOver =
    cards.length > 0 && matchedIndices.length === cards.length;

  // --- GİRİŞ EKRANI ARAYÜZÜ (UI) ---
  
  // Eğer isPlaying false ise sadece bu başlangıç ekranını ekrana çiz (render et)
  if (!isPlaying) {
    return (
      <div style={styles.container}>
        <div style={styles.welcomeBox}>
          <h1 style={{ fontSize: '3rem', marginBottom: '10px' }}>🧠 Hafıza Oyunu</h1>
          <p style={{ fontSize: '1.2rem', color: '#555', marginBottom: '30px' }}>
            Kartları eşleştir ve hafızanı test et!
          </p>
          {/* Tıklandığında initializeGame fonksiyonunu çalıştırıp oyunu başlatan buton */}
          <button style={styles.startButton} onClick={initializeGame}>
            Oyuna Başla 🎮
          </button>
        </div>
      </div>
    );
  }

  // --- OYUN EKRANI ARAYÜZÜ (UI) ---
  
  // Eğer isPlaying true ise ana oyun alanını ekrana çiz
  return (
    <div style={styles.container}>
      <h1 style={{ marginBottom: '10px' }}>Hafıza Oyunu</h1>
      
      {/* Üst Bilgi Alanı: Hamle sayısı ve Yeniden Başlat butonu */}
      <div style={styles.headerInfo}>
        <p>Hamle Sayısı: <strong>{moves}</strong></p>
        <button style={styles.resetButton} onClick={initializeGame}>
          Yeniden Başlat
        </button>
      </div>

      {/* Oyun Bitiş Mesajı: isGameOver true (oyun bitmiş) ise ekranda görünür */}
      {isGameOver && (
        <div style={styles.winMessage}>
          Tebrikler! Oyunu <strong>{moves}</strong> hamlede bitirdiniz! 🎉
        </div>
      )}

      {/* Oyun Tahtası: Tüm kartların ızgara (grid) yapısında sıralandığı alan */}
      <div style={styles.grid}>
        {/* cards dizisindeki her bir elemanı dönerek ekrana bir kart div'i basıyoruz */}
        {cards.map((card, index) => {
          // Bir kartın yüzünün dönük (açık) görünmesi için şartlar: 
          // Ya şu an yeni tıklanmış olmalı (flippedIndices) ya da daha önceden eşleşmiş olmalı (matchedIndices)
          const isFlipped =
            flippedIndices.includes(index) || matchedIndices.includes(index);
          
          return (
            <div
              key={card.id} // React'in listedeki elemanları takip edebilmesi için gereken benzersiz anahtar
              onClick={() => handleCardClick(index)} // Karta tıklandığında çalışacak olay
              style={{
                ...styles.card, // Temel kart CSS stillerini al
                // Kart açıksa arka plan beyaz, kapalıysa mavi (#4a90e2) yap
                backgroundColor: isFlipped ? '#fff' : '#4a90e2',
                // Kart açıksa fare imlecini normal ok (default), kapalıysa tıklanabilir el işareti (pointer) yap
                cursor: isFlipped ? 'default' : 'pointer',
                // Kart eşleşmişse kenarlığını yeşil (#4caf50), normalde koyu gri (#333) yap
                borderColor: matchedIndices.includes(index) ? '#4caf50' : '#333'
              }}
            >
              {/* Eğer kart açıksa sembolü göster, kapalıysa soru işareti (?) göster */}
              {isFlipped ? (
                <span style={{ fontSize: '40px' }}>{card.symbol}</span>
              ) : (
                <span style={{ fontSize: '40px', color: '#fff' }}>?</span>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

// --- STİL OBJELERİ (CSS) ---

// Bileşenlerin görünümünü düzenleyen satır içi stiller (inline css) nesnesi
const styles = {
  // Tüm sayfanın dış çerçevesi (Ekranı ortalama ve arka plan rengi ayarları)
  container: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: '100vh',
    fontFamily: 'system-ui, -apple-system, sans-serif',
    backgroundColor: '#f5f5f5',
    padding: '20px',
  },
  // Başlangıç ekranındaki gölgeli beyaz bilgilendirme kutusu
  welcomeBox: {
    textAlign: 'center',
    backgroundColor: 'white',
    padding: '50px',
    borderRadius: '15px',
    boxShadow: '0 10px 25px rgba(0,0,0,0.1)',
  },
  // Başlangıç ekranındaki büyük mavi 'Oyuna Başla' butonu
  startButton: {
    padding: '15px 30px',
    fontSize: '1.5rem',
    fontWeight: 'bold',
    color: 'white',
    backgroundColor: '#4a90e2',
    border: 'none',
    borderRadius: '8px',
    cursor: 'pointer',
    transition: 'transform 0.2s, background-color 0.2s',
    boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
  },
  // Oyun ekranındaki hamle sayısı yazısı ve yeniden başlat butonunun bulunduğu üst kısım
  headerInfo: {
    display: 'flex',
    justifyContent: 'space-between', // Elemanları iki uca yasla
    width: '100%',
    maxWidth: '400px', // Çok uzamasını engelle
    marginBottom: '20px',
    alignItems: 'center',
    fontSize: '18px',
  },
  // Oyun ekranının üstündeki ufak koyu renkli 'Yeniden Başlat' butonu
  resetButton: {
    padding: '8px 16px',
    fontSize: '14px',
    backgroundColor: '#333',
    color: 'white',
    border: 'none',
    borderRadius: '5px',
    cursor: 'pointer',
  },
  // Oyun kazanıldığında çıkan yeşil kutulu tebrik mesajı alanı
  winMessage: {
    padding: '15px',
    marginBottom: '20px',
    backgroundColor: '#dff0d8',
    color: '#3c763d',
    borderRadius: '5px',
    border: '1px solid #d6e9c6',
    fontWeight: 'bold',
  },
  // Kartların yan yana dizilmesini sağlayan ızgara yapısı
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(4, 80px)', // Yan yana her biri 80px olan 4 sütun oluştur
    gap: '10px', // Kartlar arasındaki boşluk
  },
  // Her bir oyun kartının temel tasarımı (Kutu boyutu, ortalama, kenarlık, gölge ve animasyon süresi)
  card: {
    width: '80px',
    height: '80px',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    border: '2px solid',
    borderRadius: '10px',
    boxShadow: '0 4px 8px rgba(0,0,0,0.1)',
    transition: 'all 0.3s ease',
  },
};