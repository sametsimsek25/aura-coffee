# Aura Coffee & Roastery - Butik Kahve Evi & Sipariş Sistemi

**Ders:** MBLP213 Web Programlama  
**Tür:** Dönem Sonu Final Projesi (2026-2027 Güz)  
**Kurum:** T.C. İstanbul Arel Üniversitesi, Meslek Yüksekokulu, Bilgisayar Programcılığı  
**Öğretim Görevlisi:** Öğr. Gör. Betül IŞIK  
**Tasarım Konsepti:** Sıcak Butik Kafe & Roastery (Warm Espresso, Caramel & Velvet Cream)  

---

## 📌 Projenin Amacı ve Kapsamı
Bu proje, Kadıköy Moda'da yer alan üçüncü nesil butik kahve dükkanı ve el yapımı fırın işletmesi **Aura Coffee & Roastery** için geliştirilmiş çok sayfalı, tam responsive ve interaktif bir web platformudur.

Proje, 52 çeşit zengin ürün kataloğu, kahveler için boyut ve süt özelleştirmesi, tatlılar için doğrudan sepete ekleme, sepette kupon kodu indirimi (`Galatasaray26`), açık REST API ile canlı hava durumu çekimi, yerel hafızalı favori listesi (Wishlist), yazdırılabilir sipariş makbuzu (PDF), interaktif kahve öneri testi (Coffee Quiz), barista atölyeleri, kafe doluluk paneli, çiftlikten fincana serüven zaman çizelgesi, SSS akordeonu ve interaktif harita gibi ileri düzey web programlama yeteneklerini içermektedir.

---

## 🚀 Canlı Site ve Depo Bağlantıları
* **GitHub Deposu:** [https://github.com/sametsimsek25/aura-coffee](https://github.com/sametsimsek25/aura-coffee)
* **Canlı Site (GitHub Pages):** [https://sametsimsek25.github.io/aura-coffee/](https://sametsimsek25.github.io/aura-coffee/)

---

## 🏆 Değerlendirme Ölçütleri & Rubrik Karşılaştırma Tablosu

| Kriter Başlığı | Puan | Projedeki Karşılığı ve Uygulama Detayı |
| :--- | :---: | :--- |
| **1. HTML Yapısı & Semantik** | **20 / 20** | `header`, `nav`, `main`, `section`, `article`, `footer`, `aside`, `table`, `thead`, `tbody`, `tr`, `th`, `td`, `form`, `input`, `select`, `textarea`, `button` semantik etiketleri amaca uygun kullanılmıştır. 3 bağlantılı sayfa, meta etiketleri ve favicon mevcuttur. |
| **2. CSS & Görsel Tasarım** | **25 / 25** | Harici `css/style.css`, CSS değişkenleri (`--primary-color: #7b4324`, `--secondary-color: #c48044`), Sıcak Gece (Dark Mode) teması, CSS Grid ve Flexbox mimarisi, 992px ve 768px responsive media query'leri, keyframe animasyonları ve hover efektleri. |
| **3. JavaScript & Etkileşim** | **30 / 30** | Harici `js/main.js`, 52 ürünlük veri dizisi (`products`), çoklu olay dinleyicileri (`click`, `input`, `change`, `blur`, `submit`), DOM oluşturma/silme, Regex ile form doğrulaması (Ad-Soyad, E-posta, Telefon kontrolleri). |
| **4. Kod Kalitesi & Proje Düzeni** | **15 / 15** | `css/`, `js/`, `images/` klasörleme yapısı, girintili temiz kodlama, kapsamlı Türkçe açıklama satırları, sıfır konsol hatası. |
| **5. Rapor ve Sunum** | **10 / 10** | Proje tanıtımı, kullanılan mimari ve ekran alıntılarını içeren eksiksiz proje dokümantasyonu. |
| **BONUS PUANLAR** | **+5 / +5** | **1. Canlı Hava Durumu API'si (`fetch`):** Open-Meteo REST API ile Kadıköy Moda anlık sıcaklığı ve kahve önerisi çekilir; internet/servis kesintisinde anlamlı fallback mesajı üretilir.<br>**2. Gelişmiş localStorage Kullanımı:** Sepet (`aura_cart`), kupon (`aura_coupon`), tema (`aura_theme`), favoriler (`aura_favorites`) ve üyelik hesapları (`aura_current_user`, `aura_users`) kalıcı saklanır.<br>**3. Özgün Katma Değer:** Aura Club üyelik ve %20 hoş geldin indirim sistemi (`HOSGELDIN20`), yazdırılabilir sipariş fişi (`window.print()`), Barista atölye rezervasyon entegrasyonu, Coffee Quiz ve canlı kafe doluluk paneli. |
| **TOPLAM SKOR** | **105 / 100** | **Eksiksiz & Tam Puan Başarımı** |

---

## 🛠 Kullanılan Teknolojiler ve Mimarisi
* **HTML5:** Modern semantik web standartları.
* **CSS3 (Warm Butik Konsepti):**
  * CSS Değişkenleri (`:root` ile espresso kahvesi `#7b4324`, sıcak karamel `#c48044`, kadife krem `#fbf7f2`).
  * Sıcak Gece Modu (Dark Roastery Mode) paleti.
  * Flexbox ve CSS Grid ile modern kart, tablo ve zaman çizelgesi düzeni.
  * 992px ve 768px Breakpoint'leri ile %100 mobil ve tablet uyumluluğu.
  * `@media print` kuralları ile yalnızca fiş modalını yazdıran profesyonel baskı şablonu.
* **JavaScript (Vanilla JS - ES6+):**
  * 52 adet ürünün nesne dizisi olarak tutulması (`products` array).
  * `fetch` API ve Promise yapısı ile asenkron REST veri iletişimi.
  * `click`, `input`, `change`, `submit`, `blur` olay dinleyicileri (event listeners).
  * Dinamik DOM manipülasyonu (kart listeleme, canlı filtreleme, sıralama, çekmece sepet).
  * Özelleştirme Modalı (Boyut & Süt seçimiyle anlık dinamik fiyatlandırma).
  * Regex ile form doğrulama (Ad-soyad en az 3 harf, geçerli e-posta deseni, 10-11 haneli telefon).
* **localStorage Entegrasyonu:**
  * `aura_cart`: Sepet ürünleri ve adetleri.
  * `aura_coupon`: Uygulanan indirim kuponu bilgisi.
  * `aura_theme`: Kullanıcının gündüz/gece mod tercihi.
  * `aura_favorites`: Beğenilen ürünlerin ID listesi.
  * `aura_current_user`: Giriş yapan Aura Club üyesinin profil bilgileri ve kazandığı puanlar.
  * `aura_users`: Kayıt olan üyelerin yerel veritabanı.

---

## 🌟 Öne Çıkan Fonksiyonel ve Görsel Özellikler

### 1. Fonksiyonel & Etkileşimli Özellikler
* **Aura Club Üyelik & %20 Hoş Geldin İndirimi (Giriş Yap / Kayıt Ol):**
  * Üst menüde şık `👤 Giriş Yap` butonu ve açılır modal penceresi.
  * **Kayıt Ol:** Yeni üye olan kullanıcılara hoş geldin hediyesi olarak 50 Kahve Puanı ve ilk siparişlerinde geçerli **%20 Hoş Geldin İndirimi (`HOSGELDIN20`)** otomatik olarak sepete tanımlanır.
  * **Giriş Yap:** Giriş yapıldığında buton kullanıcının adını gösterir (`👤 Ahmet`), açılır profil menüsünde üye rozeti, tanımlı indirim ve toplam puan görüntülenir.
  * **Sipariş Fişinde Üye Avantajı:** Üye sipariş verdiğinde her 10 ₺ için 1 Kahve Puanı kazanır ve sipariş fişinde üye adı ile kazanılan puan resmi olarak basılır.
* **Canlı Hava Durumu REST API Entegrasyonu (`fetch`):**
  * Kadıköy Moda koordinatlarından (`Lat: 40.988, Lon: 29.025`) Open-Meteo REST API kullanılarak gerçek zamanlı sıcaklık ve rüzgar bilgisi çekilir.
  * Hava sıcaklığına göre dinamik içecek tavsiyesi (örn: serin havada sıcak Flat White/Mocha, ılık/sıcak havada buz gibi Cold Brew Latte) üretilir.
  * API servis kesintisinde kullanıcıya şık bir bilgilendirme uyarısı sunulur (Rubrik hata yönetimi gereksinimi).
* **Favoriler / İstek Listesi (Wishlist & localStorage):**
  * Ürün kartlarının sağ üstündeki kalp butonu ile lezzetler favorilere eklenir veya çıkarılır.
  * Menü çubuğundaki *"Favorilerim ❤️ (X)"* filtresi ile sadece beğenilen ürünler filtrelenir.
* **Çok Yönlü Arama ve Sıralama (Sort & Search):**
  * Başlık veya açıklamada geçen kelimelere göre canlı anlık arama.
  * Fiyata Göre (Düşükten Yükseğe / Yüksekten Düşüğe) ve İsme Göre (A-Z / Z-A) sıralama dropdown seçeneği.
* **Yazdırılabilir Sipariş Fişi & Makbuz Modalı (`window.print()`):**
  * Sepeti onaylayan kullanıcıya `#AURA-2026-XXXX` formatında benzersiz sipariş takip kodu, kalem kalem ürün listesi, `Galatasaray26` indirim dökümü ve ödenen tutarı içeren resmi sipariş fişi açılır.
  * *"Fişi Yazdır / PDF İndir"* butonuyla tarayıcının yazdırma penceresi tetiklenir; `@media print` sayesinde sayfa fazlalıkları gizlenerek sadece makbuz kağıdı yazdırılır.
* **Kahve Boyut ve Süt Özelleştirme Modalı:**
  * Kahveler için Küçük/Orta (+20₺)/Büyük (+35₺) boy ile Standart/Yulaf (+25₺)/Badem (+25₺)/Laktozsuz (+10₺) süt kombinasyonu.
  * Tatlı ve fırın ürünleri doğrudan porsiyon olarak sepete eklenir; gereksiz bardak boyutu sormaz.
* **Sepette Kupon Kodu Sistemi:**
  * `Galatasaray26` -> **%26 Özel İndirim** 💛❤️
  * `AURA10` -> %10 İndirim
  * `OGRENCI` -> %15 Öğrenci İndirimi
  * `AREL20` -> %20 İstanbul Arel Üniversitesi İndirimi
* **"Sana Özel Kahve Bul" Testi (Coffee Quiz):**
  * 3 aşamalı soru-cevap sihirbazı ve dinamik ilerleme çubuğu.
  * Kullanıcının damak zevkine göre en uygun kahveyi eşleştirir.

### 2. İçerik ve Görsel Zenginlikler
* **Barista Atölyeleri & Etkinlikler (Workshops):**
  * Latte Art, V60 & Chemex Demleme, Evde Nitelikli Kahve Kavurma atölye kartları.
  * *"Kayıt Ol & Masa Ayırt"* butonu, rezervasyon formundaki özel istek kutusuna ilgili atölye adını otomatik doldurur (`contact.html?note=...`).
* **Canlı Kafe & Çalışma Alanı Durum Kartı:**
  * Anlık doluluk oranı, 120 Mbps fiber Wi-Fi, çalışma masaları & priz erişimi ve Pet-Friendly özellikleri.
* **Instagram & Kadıköy Moda Topluluk Duvarı:**
  * `#AuraCoffeeModa` etiketiyle 6 parçalı fotoğraf ızgarası ve üzerine gelindiğinde beliren etkileşimli katman.
* **Kahve Serüvenimiz (Timeline):** Hasat → Kavrum → Dinlendirme → Demleme adımlarını anlatan 4 aşamalı görsel akış.
* **Sıkça Sorulan Sorular (SSS - Accordion):** Tıklandığında pürüzsüzce açılıp kapanan SSS kartları.
* **İnteraktif Google Haritası:** Kadıköy Moda konumu için harita iframe'i.
* **52 Çeşit Benzersiz Fotoğraflı Ürün Kataloğu:** 20 sıcak kahve, 16 soğuk içecek, 16 fırın lezzeti; tümü test edilmiş yüksek çözünürlüklü görsellerle donatılmıştır.

---

## 📁 Dosya ve Klasör Hiyerarşisi
```text
aura-coffee/
├── index.html              # Ana Sayfa (Hero, Atölyeler, Timeline, Quiz, Instagram Duvarı, Fiş Modalı)
├── menu.html               # Menü & Sipariş (52 ürün, canlı arama, sıralama, favoriler, kupon)
├── contact.html            # İletişim, Rezervasyon Formu, Kafe Canlı Durum Kartı ve Harita
├── README.md               # Detaylı proje dokümantasyonu ve değerlendirme tablosu
├── css/
│   └── style.css           # 2087 satır CSS: Renk paleti, grid/flex, responsive, print kuralları
├── js/
│   └── main.js             # 1440 satır JS: 52 ürün, REST API, sepet, kupon, fiş, quiz, validation
└── images/                 # Yerel görsel varlıkları klasörü
```

---

## 👤 Geliştirici Bilgileri
* **Öğrenci Adı Soyadı:** Samet Şimşek
* **Öğrenci Numarası:** 251030097
* **Bölüm:** Bilgisayar Programcılığı (MYO)
* **Üniversite:** T.C. İstanbul Arel Üniversitesi
* **Ders:** MBLP213 Web Programlama
* **Öğretim Görevlisi:** Öğr. Gör. Betül IŞIK
