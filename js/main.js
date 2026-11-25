/**
 * Aura Coffee & Roastery - Ana JavaScript Dosyası (main.js)
 * Tema: Sıcak Butik Kafe & Roastery (Warm Coffee & Caramel)
 * Öğrenci Final Projesi - MBLP213 Web Programlama
 */

// 1. Kapsamlı Menü Ürün Verileri (52 Çeşit - Tümü Benzersiz Görsellerle)
const products = [
  // ==================== SICAK KAHVELER (20 Çeşit) ====================
  {
    id: 1,
    title: "Klasik Espresso (Double Shot)",
    category: "sicak",
    price: 95,
    desc: "Yoğun gövdeli, fındık rengi kadifemsi kremaya sahip %100 Arabica çift shot espresso.",
    image: "https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 2,
    title: "Single Espresso",
    category: "sicak",
    price: 85,
    desc: "Günün hızlı başlangıcı için tek shot aromatik ve saf espresso özü.",
    image: "https://images.unsplash.com/photo-1530174883092-c2a7aa3f1cfe?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 3,
    title: "Ristretto Double",
    category: "sicak",
    price: 95,
    desc: "Daha az su ile kısa sürede çekilen, acılığı minimize edilmiş yoğun tatlı espresso çekimi.",
    image: "https://images.unsplash.com/photo-1755602693920-0742987a3476?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 4,
    title: "Lungo",
    category: "sicak",
    price: 95,
    desc: "Uzun çekim espresso; daha hafif gövde ve belirgin kahve asiditesi.",
    image: "https://images.unsplash.com/photo-1558557019-051d86ef616f?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 5,
    title: "Espresso Macchiato",
    category: "sicak",
    price: 110,
    desc: "Taze çift shot espresso üzerine kondurulan bir kaşık yoğun süt kreması.",
    image: "https://upload.wikimedia.org/wikipedia/commons/1/14/Caffe_macchiato.jpg"
  },
  {
    id: 6,
    title: "Caffe Americano",
    category: "sicak",
    price: 120,
    desc: "Sıcak su ile inceltilmiş çift shot espresso; filtre kahveye yakın zengin içim.",
    image: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 7,
    title: "Caffe Latte",
    category: "sicak",
    price: 135,
    desc: "Özenle buharda mikro-köpürtülmüş taze süt ve zengin espresso lezzetinin pürüzsüz dengesi.",
    image: "https://images.unsplash.com/photo-1570968915860-54d5c301fa9f?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 8,
    title: "Vanilyalı Latte",
    category: "sicak",
    price: 150,
    desc: "Hakiki Madagaskar vanilya şurubu, taze espresso ve kadife dokulu sıcak süt.",
    image: "https://images.unsplash.com/photo-1534778101976-62847782c213?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 9,
    title: "Fındıklı Latte",
    category: "sicak",
    price: 150,
    desc: "Kavrulmuş fındık aroması ve yumuşak içimli sütün espresso ile enfes dengesi.",
    image: "https://images.unsplash.com/photo-1541167760496-1628856ab772?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 10,
    title: "İtalyan Usulü Cappuccino",
    category: "sicak",
    price: 135,
    desc: "Eşit oranda espresso, sıcak süt ve yoğun kıvamlı süt köpüğü; kakao serpiştirmeli.",
    image: "https://images.unsplash.com/photo-1572442388796-11668a67e53d?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 11,
    title: "Flat White",
    category: "sicak",
    price: 140,
    desc: "Çift shot ristretto espresso üzerine dökülen ince mikro köpüklü sıcak süt.",
    image: "https://images.unsplash.com/photo-1577968897966-3d4325b36b61?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 12,
    title: "Karamel Macchiato",
    category: "sicak",
    price: 155,
    desc: "Doğal vanilya şurubu, sıcak kadife süt ve yoğun espresso katmanları üzerine karamel sos.",
    image: "https://images.unsplash.com/photo-1485808191679-5f86510681a2?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 13,
    title: "Belçika Çikolatalı Caffe Mocha",
    category: "sicak",
    price: 165,
    desc: "Eritilmiş gerçek Belçika bitter çikolatası, espresso ve buharda ısıtılmış süt.",
    image: "https://images.unsplash.com/photo-1633997454676-cc8548ec1ae8?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 14,
    title: "White Chocolate Mocha",
    category: "sicak",
    price: 170,
    desc: "Beyaz çikolata sosu, taze espresso ve köpürtülmüş süt; vanilyalı hafif krema ile.",
    image: "https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 15,
    title: "Cortado",
    category: "sicak",
    price: 120,
    desc: "İspanyol klasiği: Eşit miktarda espresso ve sıcak sütün asiditeyi kıran uyumu.",
    image: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 16,
    title: "Günün Filtre Kahvesi",
    category: "sicak",
    price: 105,
    desc: "Haftalık taze kavrulan Kolombiya Supremo çekirdeklerinden batch brew demleme.",
    image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 17,
    title: "V60 Manuel Demleme (Etiyopya)",
    category: "sicak",
    price: 160,
    desc: "Yirgacheffe çekirdekleri; bergamot ve narenciye notaları içeren taze filtre el demlemesi.",
    image: "https://images.unsplash.com/photo-1511920170033-f8396924c348?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 18,
    title: "Chemex Özel Demleme (Guatemala)",
    category: "sicak",
    price: 175,
    desc: "Kalın filtre kağıdıyla demlenen, çikolata ve fındık notalarına sahip berrak kahve.",
    image: "https://images.unsplash.com/photo-1518832553480-cd0e625ed3e6?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 19,
    title: "Aeropress Yoğun Demleme",
    category: "sicak",
    price: 155,
    desc: "Hava basıncıyla demlenen, gövdeli ve zengin aromalı modern demleme tekniği.",
    image: "https://images.unsplash.com/photo-1544787219-7f47ccb76574?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 20,
    title: "Közde Türk Kahvesi",
    category: "sicak",
    price: 90,
    desc: "Geleneksel bakır cezvede ağır ağır pişirilen, bol köpüklü ve çifte kavrulmuş lokumlu.",
    image: "https://upload.wikimedia.org/wikipedia/commons/5/56/Turkish_coffee_in_Istanbul.jpg"
  },

  // ==================== SOĞUK İÇECEKLER (16 Çeşit) ====================
  {
    id: 21,
    title: "Cold Brew Özel Demleme (20 Saat)",
    category: "soguk",
    price: 150,
    desc: "Buzlu suyla 20 saat damla damla yavaşça demlenmiş, son derece düşük asiditeli soğuk kahve.",
    image: "https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 22,
    title: "Nitro Cold Brew",
    category: "soguk",
    price: 170,
    desc: "Azot gazıyla zenginleştirilmiş, kadifemsi kremaya ve fıçı köpüğü dokusuna sahip soğuk kahve.",
    image: "https://images.unsplash.com/photo-1785840428018-a0ee37020f5c?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 23,
    title: "Cold Brew Latte",
    category: "soguk",
    price: 160,
    desc: "20 saat demlenmiş konsantre Cold Brew ve soğuk sütün ferahlatıcı hafif buluşması.",
    image: "https://upload.wikimedia.org/wikipedia/commons/9/95/Iced_Latte.jpg"
  },
  {
    id: 24,
    title: "Iced Americano",
    category: "soguk",
    price: 120,
    desc: "Buz küpleri ve soğuk suyun üzerine taze çekilmiş çift shot espresso; serinletici ve sert.",
    image: "https://images.unsplash.com/photo-1551030173-122aabc4489c?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 25,
    title: "Iced Caffe Latte",
    category: "soguk",
    price: 145,
    desc: "Bol buz, soğuk taze süt ve espresso katmanları; ferahlatıcı pürüzsüz içim.",
    image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 26,
    title: "Iced Karamel Macchiato",
    category: "soguk",
    price: 165,
    desc: "Buzlu süt ve vanilya şurubu üzerine dökülen espresso ve yoğun karamel sos çizgileri.",
    image: "https://images.unsplash.com/photo-1773064987645-bd4969f322a9?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 27,
    title: "Buzlu Karamel Frappe",
    category: "soguk",
    price: 175,
    desc: "Buz, süt, espresso ve karamel şurubunun karıştırılarak krema ile taçlandırıldığı lezzet.",
    image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 28,
    title: "Buzlu Çikolata Mocha Frappe",
    category: "soguk",
    price: 180,
    desc: "Belçika çikolatası sosu, espresso, süt ve buz harmanı; çikolata parçacıklı.",
    image: "https://images.unsplash.com/photo-1551782450-40537687757d?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 29,
    title: "Iced White Chocolate Mocha",
    category: "soguk",
    price: 180,
    desc: "Yoğun beyaz çikolata sosu, soğuk süt, buz ve çift shot espresso; tatlı ve kremsi.",
    image: "https://upload.wikimedia.org/wikipedia/commons/c/c9/White_chocolate_mocha_coffee.jpg"
  },
  {
    id: 30,
    title: "Affogato Al Caffe",
    category: "soguk",
    price: 155,
    desc: "Hakiki Madagaskar vanilyalı gelato dondurması üzerine dökülen sıcak taze double espresso.",
    image: "https://images.unsplash.com/photo-1612197127729-c623fa1d0360?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 31,
    title: "Japon Matcha Iced Latte",
    category: "soguk",
    price: 185,
    desc: "Orijinal Uji serisi yeşil çay tozu, yulaf sütü ve buz; yüksek antioksidan ve zindelik kaynağı.",
    image: "https://images.unsplash.com/photo-1536256263959-770b48d82b0a?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 32,
    title: "Çilekli Buzlu Hibiscus Çayı",
    category: "soguk",
    price: 135,
    desc: "Kafeinsiz doğal ebegümeci çayı, taze çilek püresi, nane yaprakları ve bol buz.",
    image: "https://images.unsplash.com/photo-1556679343-c7306c1976bc?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 33,
    title: "Şeftalili Soğuk Ev Yapımı Çay",
    category: "soguk",
    price: 125,
    desc: "Taze demlenmiş siyah çay yaprakları, doğal şeftali özütü ve limon dilimleri.",
    image: "https://images.unsplash.com/photo-1499638673689-79a0b5115d87?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 34,
    title: "Taze Portakal & Zencefil Suyu",
    category: "soguk",
    price: 140,
    desc: "Sipariş anında taze sıkılan portakal, zencefil kökü ve az miktarda nane.",
    image: "https://images.unsplash.com/photo-1613478223719-2ab802602423?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 35,
    title: "Naneli Ev Yapımı Limonata",
    category: "soguk",
    price: 120,
    desc: "Geleneksel usulle hazırlanan, az şekerli ve bol ferahlatıcı naneli buzlu limonata.",
    image: "https://upload.wikimedia.org/wikipedia/commons/9/94/Mint_lemonade.jpg"
  },
  {
    id: 36,
    title: "Orman Meyveli Milkshake",
    category: "soguk",
    price: 165,
    desc: "Böğürtlen, frambuaz, taze süt ve dondurmanın kıvamlı karışımı; krema süslemesiyle.",
    image: "https://images.unsplash.com/photo-1578499026669-d786fc5b872b?auto=format&fit=crop&w=600&q=80"
  },

  // ==================== TATLI & FIRIN LEZZETLERİ (16 Çeşit) ====================
  {
    id: 37,
    title: "San Sebastian Cheesecake",
    category: "tatli",
    price: 220,
    desc: "İspanyol Bask usulü karamelize yanık üst tabaka, içi akışkan kremalı imza tatlımız.",
    image: "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 38,
    title: "Belçika Çikolatalı San Sebastian",
    category: "tatli",
    price: 240,
    desc: "Akışkan Bask cheesecake üzerine eritilmiş sıcak Belçika sütlü çikolata şelalesi.",
    image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 39,
    title: "Lotus Biscoff Cheesecake",
    category: "tatli",
    price: 235,
    desc: "Lotus karamelli bisküvi tabanı, ipeksi peynir dolgusu ve bol eritilmiş Lotus kreması kaplaması.",
    image: "https://images.unsplash.com/photo-1565958011703-44f9829ba187?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 40,
    title: "New York Usulü Çilekli Cheesecake",
    category: "tatli",
    price: 225,
    desc: "Klasik fırınlanmış yoğun peynir kreması ve ev yapımı tane çilekli sos.",
    image: "https://images.unsplash.com/photo-1524351199678-941a58a3df50?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 41,
    title: "Belçika Çikolatalı Sıcak Brownie",
    category: "tatli",
    price: 195,
    desc: "%70 bitter çikolatalı, cevizli fırından yeni çıkmış sıcak dilim; yanında vanilyalı dondurma.",
    image: "https://images.unsplash.com/photo-1774873394237-aef55aa0fc5c?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 42,
    title: "Orijinal İtalyan Tiramisu",
    category: "tatli",
    price: 210,
    desc: "Kendi kavurduğumuz espresso ile ıslatılmış savoiardi kedidili bisküvileri ve hakiki mascarpone kreması.",
    image: "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 43,
    title: "Fransız Tereyağlı Kruvasan",
    category: "tatli",
    price: 135,
    desc: "Her sabah fırınımızda pişirilen, hakiki Fransız tereyağlı çıtır ve kat kat el açması kruvasan.",
    image: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 44,
    title: "Badem Kremalı Kruvasan",
    category: "tatli",
    price: 165,
    desc: "İçi zengin badem kreması dolgulu, üzeri pudra şekeri ve kavrulmuş file badem kaplamalı.",
    image: "https://images.unsplash.com/photo-1654808991961-141a731f55db?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 45,
    title: "Pain au Chocolat (Çikolatalı Kruvasan)",
    category: "tatli",
    price: 150,
    desc: "İçerisinde iki şerit fırınlanabilir bitter çikolata çubuğu barındıran kat kat tereyağlı hamur.",
    image: "https://images.unsplash.com/photo-1681218424681-b4f8228ecea9?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 46,
    title: "Antep Fıstıklı Kruvasan Roll",
    category: "tatli",
    price: 195,
    desc: "Dairesel sarılmış çıtır kruvasan rulosu; içi bol Antep fıstığı ezmesi dolgulu.",
    image: "https://images.unsplash.com/photo-1623334044303-241021148842?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 47,
    title: "Havuçlu & Cevizli Tarçınlı Kek",
    category: "tatli",
    price: 155,
    desc: "Taze rendelenmiş havuç, tarçın, bol ceviz içi ve üzerinde hafif labne peynirli krema (frosting).",
    image: "https://images.unsplash.com/photo-1790410971452-99a937a24995?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 48,
    title: "Limonlu & Haşhaşlı İngiliz Keki",
    category: "tatli",
    price: 145,
    desc: "Taze limon kabuğu rendesi, mavi haşhaş tohumları ve limon soslu yumuşacık kek dilimi.",
    image: "https://images.unsplash.com/photo-1706799419648-98bc0334408c?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 49,
    title: "Muzlu & Fındıklı Magnolia",
    category: "tatli",
    price: 175,
    desc: "İpeksi vanilyalı pastacı kreması, ezilmiş bisküvi katmanları ve taze muz dilimleri.",
    image: "https://images.unsplash.com/photo-1763941172496-be092a6c1851?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 50,
    title: "Çilekli Taze Magnolia",
    category: "tatli",
    price: 180,
    desc: "Kavanozda servis edilen hafif sütlü krema, tereyağlı bisküvi kırıntıları ve bol taze çilek.",
    image: "https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 51,
    title: "Çift Çikolatalı Dev Cookie",
    category: "tatli",
    price: 110,
    desc: "Dışı hafif kıtır, içi yumuşak ve akışkan bitter & sütlü çikolata parçalı New York kurabiyesi.",
    image: "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 52,
    title: "Limonlu & İtalyan Merengli Tart",
    category: "tatli",
    price: 185,
    desc: "Çıtır tereyağlı tart hamuru, ev yapımı kadife limon kreması ve üzerinde pürmüzle karamelize edilmiş İtalyan merengi.",
    image: "https://images.unsplash.com/photo-1519915028121-7d3463d20b13?auto=format&fit=crop&w=600&q=80"
  }
];

// 2. Sepet, Kupon, Favori ve Kullanıcı Durumu (localStorage Entegrasyonu)
let cart = JSON.parse(localStorage.getItem("aura_cart")) || [];
let appliedCoupon = JSON.parse(localStorage.getItem("aura_coupon")) || null;
let favorites = JSON.parse(localStorage.getItem("aura_favorites")) || [];
let currentUser = JSON.parse(localStorage.getItem("aura_current_user")) || null;
let registeredUsers = JSON.parse(localStorage.getItem("aura_users")) || [];

// Aktif Özelleştirme Nesnesi
let currentCustomizingProduct = null;
let currentCustomSizeExtra = 0;
let currentCustomMilkExtra = 0;
let currentCustomSizeName = "Standart Boy";
let currentCustomMilkName = "Standart Süt";

// Sayfa Yüklendiğinde Başlatılacak Fonksiyonlar
document.addEventListener("DOMContentLoaded", () => {
  initTheme();
  initMobileMenu();
  initScrollTop();
  setupAuthSystem();
  updateCartBadge();
  updateFavoritesBadge();
  initWeatherWidget();
  setupCartDrawer();
  setupCustomizationModal();

  // Menü sayfası
  if (document.getElementById("menuGrid")) {
    initMenuPage();
  }

  // İletişim / Rezervasyon formu
  if (document.getElementById("reservationForm")) {
    initReservationForm();
  }

  // SSS Akordeon
  initFaqAccordion();

  // Sana Özel Kahve Bul (Quiz)
  initCoffeeQuiz();
});

/* ==========================================================================
   Tema Yönetimi (Aydınlık / Karanlık Mod - Sıcak Butik)
   ========================================================================== */
function initTheme() {
  const themeToggle = document.getElementById("themeToggle");
  const savedTheme = localStorage.getItem("aura_theme") || "light";

  if (savedTheme === "dark") {
    document.documentElement.setAttribute("data-theme", "dark");
    if (themeToggle) themeToggle.textContent = "☀️";
  } else {
    document.documentElement.removeAttribute("data-theme");
    if (themeToggle) themeToggle.textContent = "🌙";
  }

  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      const currentTheme = document.documentElement.getAttribute("data-theme");
      if (currentTheme === "dark") {
        document.documentElement.removeAttribute("data-theme");
        localStorage.setItem("aura_theme", "light");
        themeToggle.textContent = "🌙";
        showToast("Sıcak Gündüz Teması aktif edildi");
      } else {
        document.documentElement.setAttribute("data-theme", "dark");
        localStorage.setItem("aura_theme", "dark");
        themeToggle.textContent = "☀️";
        showToast("Sıcak Gece Teması aktif edildi");
      }
    });
  }
}

/* ==========================================================================
   Mobil Navigasyon Menüsü
   ========================================================================== */
function initMobileMenu() {
  const toggleBtn = document.getElementById("mobileToggle");
  const navMenu = document.getElementById("navMenu");

  if (toggleBtn && navMenu) {
    toggleBtn.addEventListener("click", () => {
      navMenu.classList.toggle("active");
      toggleBtn.textContent = navMenu.classList.contains("active") ? "✕" : "☰";
    });
  }
}

/* ==========================================================================
   Sayfa Başına Dön (Scroll To Top)
   ========================================================================== */
function initScrollTop() {
  const scrollBtn = document.getElementById("scrollTopBtn");
  if (!scrollBtn) return;

  window.addEventListener("scroll", () => {
    if (window.scrollY > 350) {
      scrollBtn.classList.add("show");
    } else {
      scrollBtn.classList.remove("show");
    }
  });

  scrollBtn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

/* ==========================================================================
   Favoriler (Wishlist) Sayaç Güncelleme
   ========================================================================== */
function updateFavoritesBadge() {
  const favBadges = document.querySelectorAll("#favCount");
  favBadges.forEach((el) => {
    el.textContent = favorites.length;
  });
}

/* ==========================================================================
   Menü Sayfası Dinamik Listeleme, Filtreleme, Sıralama ve Favoriler
   ========================================================================== */
function initMenuPage() {
  const menuGrid = document.getElementById("menuGrid");
  const filterButtons = document.querySelectorAll(".filter-btn");
  const searchInput = document.getElementById("menuSearch");
  const sortSelect = document.getElementById("menuSort");

  let activeCategory = "all";
  let searchKeyword = "";
  let currentSort = "default";

  updateFavoritesBadge();

  function renderProducts() {
    menuGrid.innerHTML = "";

    const filtered = products.filter((item) => {
      let matchesCategory = false;
      if (activeCategory === "all") {
        matchesCategory = true;
      } else if (activeCategory === "favorites") {
        matchesCategory = favorites.includes(item.id);
      } else {
        matchesCategory = item.category === activeCategory;
      }

      const matchesSearch =
        item.title.toLowerCase().includes(searchKeyword.toLowerCase()) ||
        item.desc.toLowerCase().includes(searchKeyword.toLowerCase());

      return matchesCategory && matchesSearch;
    });

    // Fiyata ve İsme Göre Sıralama
    if (currentSort === "price-asc") {
      filtered.sort((a, b) => a.price - b.price);
    } else if (currentSort === "price-desc") {
      filtered.sort((a, b) => b.price - a.price);
    } else if (currentSort === "name-asc") {
      filtered.sort((a, b) => a.title.localeCompare(b.title, "tr"));
    } else if (currentSort === "name-desc") {
      filtered.sort((a, b) => b.title.localeCompare(a.title, "tr"));
    }

    if (filtered.length === 0) {
      if (activeCategory === "favorites") {
        menuGrid.innerHTML = `
          <div class="no-results">
            <span>🤍</span>
            <h3>Henüz favori lezzetiniz bulunmuyor.</h3>
            <p>Ürün kartlarındaki kalp simgesine tıklayarak favorilerinizi buraya ekleyebilirsiniz.</p>
          </div>
        `;
      } else {
        menuGrid.innerHTML = `
          <div class="no-results">
            <span>☕</span>
            <h3>Aradığınız kriterlere uygun lezzet bulunamadı.</h3>
            <p>Lütfen arama teriminizi değiştirip tekrar deneyiniz.</p>
          </div>
        `;
      }
      return;
    }

    filtered.forEach((item) => {
      const card = document.createElement("article");
      card.className = "product-card";

      const categoryLabel =
        item.category === "sicak"
          ? "Sıcak Kahve"
          : item.category === "soguk"
          ? "Soğuk İçecek"
          : "Tatlı & Fırın";

      const isDessert = item.category === "tatli";
      const isFav = favorites.includes(item.id);

      card.innerHTML = `
        <div class="product-img-wrap">
          <img src="${item.image}" alt="${item.title}" class="product-img" loading="lazy">
          <span class="product-tag">${categoryLabel}</span>
          <button class="fav-btn ${isFav ? 'active' : ''}" data-id="${item.id}" title="${isFav ? 'Favorilerden Çıkar' : 'Favorilere Ekle'}" aria-label="Favorilere Ekle/Çıkar">
            ${isFav ? '❤️' : '🤍'}
          </button>
        </div>
        <div class="product-body">
          <h3 class="product-title">${item.title}</h3>
          <p class="product-desc">${item.desc}</p>
          <div class="product-footer">
            <span class="product-price">${item.price} ₺</span>
            <button class="btn btn-primary btn-sm ${isDessert ? 'direct-add-btn' : 'customize-trigger-btn'}" data-id="${item.id}">
              ${isDessert ? 'Sepete Ekle +' : 'Özelleştir & Ekle +'}
            </button>
          </div>
        </div>
      `;
      menuGrid.appendChild(card);
    });

    // Favori butonları dinleyicileri
    const favBtns = menuGrid.querySelectorAll(".fav-btn");
    favBtns.forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        const id = parseInt(btn.getAttribute("data-id"));
        const prod = products.find((p) => p.id === id);
        if (!prod) return;

        const idx = favorites.indexOf(id);
        if (idx > -1) {
          favorites.splice(idx, 1);
          showToast(`${prod.title} favorilerden çıkarıldı 🤍`);
        } else {
          favorites.push(id);
          showToast(`${prod.title} favorilere eklendi ❤️`);
        }
        localStorage.setItem("aura_favorites", JSON.stringify(favorites));
        updateFavoritesBadge();

        if (activeCategory === "favorites") {
          renderProducts();
        } else {
          const nowFav = favorites.includes(id);
          btn.classList.toggle("active", nowFav);
          btn.textContent = nowFav ? "❤️" : "🤍";
          btn.title = nowFav ? "Favorilerden Çıkar" : "Favorilere Ekle";
        }
      });
    });

    // İçecekler için özelleştirme modalı (Boyut ve süt seçimi)
    const customizeBtns = menuGrid.querySelectorAll(".customize-trigger-btn");
    customizeBtns.forEach((btn) => {
      btn.addEventListener("click", (e) => {
        const id = parseInt(e.currentTarget.getAttribute("data-id"));
        openCustomizationModal(id);
      });
    });

    // Tatlı ve fırın ürünleri için doğrudan sepete ekleme (Bardak/süt sormaz)
    const directAddBtns = menuGrid.querySelectorAll(".direct-add-btn");
    directAddBtns.forEach((btn) => {
      btn.addEventListener("click", (e) => {
        const id = parseInt(e.currentTarget.getAttribute("data-id"));
        const prod = products.find((p) => p.id === id);
        if (prod) {
          addCustomItemToCart(prod, prod.price, "Taze Porsiyon");
        }
      });
    });
  }

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterButtons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      activeCategory = btn.getAttribute("data-category");
      renderProducts();
    });
  });

  if (searchInput) {
    searchInput.addEventListener("input", (e) => {
      searchKeyword = e.target.value.trim();
      renderProducts();
    });
  }

  if (sortSelect) {
    sortSelect.addEventListener("change", (e) => {
      currentSort = e.target.value;
      renderProducts();
    });
  }

  renderProducts();
}

/* ==========================================================================
   Özelleştirme Modalı (Boyut & Süt Seçimi)
   ========================================================================== */
function setupCustomizationModal() {
  const modalOverlay = document.getElementById("modalOverlay");
  const closeModalBtn = document.getElementById("closeModal");
  const confirmCustomBtn = document.getElementById("confirmCustomizeBtn");

  if (closeModalBtn) {
    closeModalBtn.addEventListener("click", closeCustomizationModal);
  }
  if (modalOverlay) {
    modalOverlay.addEventListener("click", (e) => {
      if (e.target === modalOverlay) closeCustomizationModal();
    });
  }

  // Boyut çipleri
  const sizeChips = document.querySelectorAll(".size-chip");
  sizeChips.forEach((chip) => {
    chip.addEventListener("click", () => {
      sizeChips.forEach((c) => c.classList.remove("active"));
      chip.classList.add("active");
      currentCustomSizeExtra = parseInt(chip.getAttribute("data-extra") || 0);
      currentCustomSizeName = chip.getAttribute("data-name");
      updateModalPrice();
    });
  });

  // Süt çipleri
  const milkChips = document.querySelectorAll(".milk-chip");
  milkChips.forEach((chip) => {
    chip.addEventListener("click", () => {
      milkChips.forEach((c) => c.classList.remove("active"));
      chip.classList.add("active");
      currentCustomMilkExtra = parseInt(chip.getAttribute("data-extra") || 0);
      currentCustomMilkName = chip.getAttribute("data-name");
      updateModalPrice();
    });
  });

  // Onay butonu
  if (confirmCustomBtn) {
    confirmCustomBtn.addEventListener("click", () => {
      if (!currentCustomizingProduct) return;

      const finalPrice =
        currentCustomizingProduct.price +
        currentCustomSizeExtra +
        currentCustomMilkExtra;

      const customLabel =
        currentCustomizingProduct.category === "tatli"
          ? "Taze Porsiyon"
          : `${currentCustomSizeName}, ${currentCustomMilkName}`;

      addCustomItemToCart(currentCustomizingProduct, finalPrice, customLabel);
      closeCustomizationModal();
    });
  }
}

function openCustomizationModal(productId) {
  const product = products.find((p) => p.id === productId);
  if (!product) return;

  // Tatlı ve fırın ürünlerinde bardak boyutu veya süt seçimi olmaz; doğrudan sepete ekle
  if (product.category === "tatli") {
    addCustomItemToCart(product, product.price, "Taze Porsiyon");
    return;
  }

  currentCustomizingProduct = product;
  currentCustomSizeExtra = 0;
  currentCustomMilkExtra = 0;
  currentCustomSizeName = "Standart Boy";
  currentCustomMilkName = "Standart Süt";

  const modalOverlay = document.getElementById("modalOverlay");
  const modalImg = document.getElementById("modalProdImg");
  const modalTitle = document.getElementById("modalProdTitle");
  const modalBasePrice = document.getElementById("modalBasePrice");
  const milkGroup = document.getElementById("milkGroup");

  if (modalImg) modalImg.src = product.image;
  if (modalTitle) modalTitle.textContent = product.title;
  if (modalBasePrice) modalBasePrice.textContent = `${product.price} ₺`;

  // Tatlı ise süt grubunu gizle, içecekse göster
  if (milkGroup) {
    milkGroup.style.display = product.category === "tatli" ? "none" : "block";
  }

  // Çipleri sıfırla
  document.querySelectorAll(".size-chip").forEach((c, idx) => {
    c.classList.toggle("active", idx === 0);
  });
  document.querySelectorAll(".milk-chip").forEach((c, idx) => {
    c.classList.toggle("active", idx === 0);
  });

  updateModalPrice();

  if (modalOverlay) {
    modalOverlay.classList.add("active");
  }
}

function closeCustomizationModal() {
  const modalOverlay = document.getElementById("modalOverlay");
  if (modalOverlay) modalOverlay.classList.remove("active");
  currentCustomizingProduct = null;
}

function updateModalPrice() {
  const calcEl = document.getElementById("modalCalcPrice");
  if (!calcEl || !currentCustomizingProduct) return;

  const total =
    currentCustomizingProduct.price +
    currentCustomSizeExtra +
    currentCustomMilkExtra;
  calcEl.textContent = `${total} ₺`;
}

function addCustomItemToCart(product, unitPrice, customText) {
  const cartKey = `${product.id}_${customText}`;
  const existing = cart.find((item) => item.cartKey === cartKey);

  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push({
      cartKey: cartKey,
      id: product.id,
      title: product.title,
      price: unitPrice,
      customText: customText,
      image: product.image,
      quantity: 1
    });
  }

  saveCart();
  updateCartBadge();
  renderCartDrawer();
  openCartDrawer();
  showToast(`${product.title} (${customText}) sepete eklendi.`);
}

/* ==========================================================================
   Sepet Yönetimi & Kupon Kodu Sistemi (Galatasaray26 Entegrasyonu)
   ========================================================================== */
function removeFromCart(cartKey) {
  cart = cart.filter((item) => item.cartKey !== cartKey);
  saveCart();
  updateCartBadge();
  renderCartDrawer();
  showToast("Ürün sepetten kaldırıldı.");
}

function changeQuantity(cartKey, delta) {
  const item = cart.find((i) => i.cartKey === cartKey);
  if (!item) return;

  item.quantity += delta;
  if (item.quantity <= 0) {
    removeFromCart(cartKey);
  } else {
    saveCart();
    updateCartBadge();
    renderCartDrawer();
  }
}

function saveCart() {
  localStorage.setItem("aura_cart", JSON.stringify(cart));
}

function updateCartBadge() {
  const badges = document.querySelectorAll(".cart-count");
  const totalCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  badges.forEach((b) => {
    b.textContent = totalCount;
  });
}

function setupCartDrawer() {
  const cartBtn = document.getElementById("cartBtn");
  const closeBtn = document.getElementById("closeCart");
  const overlay = document.getElementById("cartOverlay");
  const checkoutBtn = document.getElementById("checkoutBtn");
  const applyCouponBtn = document.getElementById("applyCouponBtn");
  const couponInput = document.getElementById("couponInput");

  if (cartBtn) {
    cartBtn.addEventListener("click", () => {
      renderCartDrawer();
      openCartDrawer();
    });
  }

  if (closeBtn) closeBtn.addEventListener("click", closeCartDrawer);
  if (overlay) overlay.addEventListener("click", closeCartDrawer);

  // Kupon Kodu Uygulama (Galatasaray26)
  if (applyCouponBtn && couponInput) {
    applyCouponBtn.addEventListener("click", () => {
      const rawCode = couponInput.value.trim();
      const codeUpper = rawCode.toUpperCase();

      if (!rawCode) {
        showToast("Lütfen bir kupon kodu giriniz.");
        return;
      }

      if (codeUpper === "GALATASARAY26") {
        appliedCoupon = { code: "Galatasaray26", discountPercent: 26 };
        localStorage.setItem("aura_coupon", JSON.stringify(appliedCoupon));
        renderCartDrawer();
        showToast("Tebrikler! %26 Galatasaray26 indirimi uygulandı! 💛❤️");
      } else if (codeUpper === "AURA10") {
        appliedCoupon = { code: "AURA10", discountPercent: 10 };
        localStorage.setItem("aura_coupon", JSON.stringify(appliedCoupon));
        renderCartDrawer();
        showToast("Tebrikler! %10 AURA10 indirimi uygulandı.");
      } else if (codeUpper === "OGRENCI") {
        appliedCoupon = { code: "OGRENCI", discountPercent: 15 };
        localStorage.setItem("aura_coupon", JSON.stringify(appliedCoupon));
        renderCartDrawer();
        showToast("Tebrikler! %15 Öğrenci İndirimi uygulandı.");
      } else if (codeUpper === "AREL20") {
        appliedCoupon = { code: "AREL20", discountPercent: 20 };
        localStorage.setItem("aura_coupon", JSON.stringify(appliedCoupon));
        renderCartDrawer();
        showToast("Tebrikler! Arel Üniversitesi %20 indirimi uygulandı.");
      } else if (codeUpper === "HOSGELDIN20" || codeUpper === "AURAILK") {
        appliedCoupon = { code: "HOSGELDIN20", discountPercent: 20 };
        localStorage.setItem("aura_coupon", JSON.stringify(appliedCoupon));
        renderCartDrawer();
        showToast("Tebrikler! Yeni Üye %20 Hoş Geldin indirimi uygulandı! 🎁");
      } else {
        showToast("Geçersiz veya süresi dolmuş kupon kodu!");
      }
    });
  }

  if (checkoutBtn) {
    checkoutBtn.addEventListener("click", () => {
      if (cart.length === 0) {
        showToast("Sepetinizde henüz ürün bulunmamaktadır!");
        return;
      }

      const orderItems = [...cart];
      const orderCoupon = appliedCoupon ? { ...appliedCoupon } : null;

      cart = [];
      appliedCoupon = null;
      localStorage.removeItem("aura_coupon");
      saveCart();
      updateCartBadge();
      renderCartDrawer();
      closeCartDrawer();

      showReceiptModal(orderItems, orderCoupon);
    });
  }
}

function openCartDrawer() {
  const drawer = document.getElementById("cartDrawer");
  const overlay = document.getElementById("cartOverlay");
  if (drawer && overlay) {
    drawer.classList.add("active");
    overlay.classList.add("active");
  }
}

function closeCartDrawer() {
  const drawer = document.getElementById("cartDrawer");
  const overlay = document.getElementById("cartOverlay");
  if (drawer && overlay) {
    drawer.classList.remove("active");
    overlay.classList.remove("active");
  }
}

function renderCartDrawer() {
  const container = document.getElementById("cartItems");
  const subtotalEl = document.getElementById("cartSubtotal");
  const discountRow = document.getElementById("discountRow");
  const discountAmountEl = document.getElementById("discountAmount");
  const totalEl = document.getElementById("cartTotal");

  if (!container || !totalEl) return;
  container.innerHTML = "";

  if (cart.length === 0) {
    container.innerHTML = `
      <div class="cart-empty-msg">
        <p>Sepetiniz şu anda boş.</p>
        <p>Zengin menümüzden lezzetler ekleyebilirsiniz.</p>
      </div>
    `;
    if (subtotalEl) subtotalEl.textContent = "0 ₺";
    if (discountRow) discountRow.style.display = "none";
    totalEl.textContent = "0 ₺";
    return;
  }

  let subtotal = 0;
  cart.forEach((item) => {
    const itemTotal = item.price * item.quantity;
    subtotal += itemTotal;

    const row = document.createElement("div");
    row.className = "cart-item";
    row.innerHTML = `
      <img src="${item.image}" alt="${item.title}" class="cart-item-img">
      <div class="cart-item-info">
        <h4>${item.title}</h4>
        <span class="cart-item-custom-badge">${item.customText || "Standart"}</span>
        <div class="cart-item-price">${item.price} ₺</div>
        <div class="cart-item-qty">
          <button class="qty-btn" onclick="changeQuantity('${item.cartKey}', -1)">-</button>
          <span>${item.quantity}</span>
          <button class="qty-btn" onclick="changeQuantity('${item.cartKey}', 1)">+</button>
        </div>
      </div>
      <button class="remove-btn" onclick="removeFromCart('${item.cartKey}')" title="Sil">✕</button>
    `;
    container.appendChild(row);
  });

  if (subtotalEl) subtotalEl.textContent = `${subtotal} ₺`;

  let discount = 0;
  if (appliedCoupon && subtotal > 0) {
    discount = Math.round((subtotal * appliedCoupon.discountPercent) / 100);
    if (discountRow) discountRow.style.display = "flex";
    if (discountAmountEl) {
      discountAmountEl.textContent = `-${discount} ₺ (${appliedCoupon.code} %${appliedCoupon.discountPercent})`;
    }
  } else {
    if (discountRow) discountRow.style.display = "none";
  }

  const finalTotal = subtotal - discount;
  totalEl.textContent = `${finalTotal} ₺`;
}

window.changeQuantity = changeQuantity;
window.removeFromCart = removeFromCart;
window.openCustomizationModal = openCustomizationModal;
window.addCustomItemToCart = addCustomItemToCart;

/* ==========================================================================
   Yazdırılabilir Sipariş Fişi & Makbuz Modalı (window.print() Entegrasyonu)
   ========================================================================== */
function showReceiptModal(orderItems, coupon) {
  const receiptOverlay = document.getElementById("receiptOverlay");
  if (!receiptOverlay) return;

  const orderCodeEl = document.getElementById("receiptOrderCode");
  const dateEl = document.getElementById("receiptDate");
  const tbody = document.getElementById("receiptTableBody");
  const subtotalEl = document.getElementById("receiptSubtotal");
  const discountRow = document.getElementById("receiptDiscountRow");
  const couponNameEl = document.getElementById("receiptCouponName");
  const discountEl = document.getElementById("receiptDiscount");
  const totalEl = document.getElementById("receiptTotal");
  const printBtn = document.getElementById("printReceiptBtn");
  const closeBtn = document.getElementById("closeReceiptBtn");
  const doneBtn = document.getElementById("doneReceiptBtn");

  // Rastgele 4 haneli sipariş takip kodu
  const randomNum = Math.floor(1000 + Math.random() * 9000);
  if (orderCodeEl) orderCodeEl.textContent = `#AURA-2026-${randomNum}`;

  // Güncel tarih ve saat formatı
  const now = new Date();
  const dateStr = now.toLocaleDateString("tr-TR", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric"
  });
  const timeStr = now.toLocaleTimeString("tr-TR", {
    hour: "2-digit",
    minute: "2-digit"
  });
  if (dateEl) dateEl.textContent = `${dateStr} ${timeStr}`;

  // Tablo satırlarını dinamik doldurma
  if (tbody) {
    tbody.innerHTML = "";
    let subtotal = 0;
    orderItems.forEach((item) => {
      const itemTotal = item.price * item.quantity;
      subtotal += itemTotal;
      const tr = document.createElement("tr");
      tr.innerHTML = `
        <td><strong>${item.title}</strong></td>
        <td><span class="cart-item-custom-badge">${item.customText || "Standart"}</span></td>
        <td>${item.quantity} Adet</td>
        <td style="text-align: right; font-weight: 700;">${itemTotal} ₺</td>
      `;
      tbody.appendChild(tr);
    });

    if (subtotalEl) subtotalEl.textContent = `${subtotal} ₺`;

    let discount = 0;
    if (coupon && subtotal > 0) {
      discount = Math.round((subtotal * coupon.discountPercent) / 100);
      if (discountRow) discountRow.style.display = "flex";
      if (couponNameEl) couponNameEl.textContent = coupon.code;
      if (discountEl) discountEl.textContent = `-${discount} ₺ (%${coupon.discountPercent})`;
    } else {
      if (discountRow) discountRow.style.display = "none";
    }

    const finalTotal = subtotal - discount;
    if (totalEl) totalEl.textContent = `${finalTotal} ₺`;

    // Üye Sipariş ve Kahve Puanı Güncelleme
    const memberRow = document.getElementById("receiptMemberRow");
    const memberNameEl = document.getElementById("receiptMemberName");
    const earnedPointsEl = document.getElementById("receiptEarnedPoints");

    if (currentUser && memberRow) {
      memberRow.style.display = "flex";
      if (memberNameEl) memberNameEl.textContent = currentUser.name;
      const pointsEarned = Math.round(finalTotal / 10);
      if (earnedPointsEl) earnedPointsEl.textContent = pointsEarned;
      currentUser.points = (currentUser.points || 0) + pointsEarned;
      localStorage.setItem("aura_current_user", JSON.stringify(currentUser));
      const uIdx = registeredUsers.findIndex((u) => u.email === currentUser.email);
      if (uIdx > -1) {
        registeredUsers[uIdx].points = currentUser.points;
        localStorage.setItem("aura_users", JSON.stringify(registeredUsers));
      }
      updateUserAuthUI();
    } else if (memberRow) {
      memberRow.style.display = "none";
    }
  }

  // Modalı göster
  receiptOverlay.classList.add("active");

  const closeReceipt = () => {
    receiptOverlay.classList.remove("active");
  };

  if (closeBtn) closeBtn.onclick = closeReceipt;
  if (doneBtn) doneBtn.onclick = closeReceipt;
  receiptOverlay.onclick = (e) => {
    if (e.target === receiptOverlay) closeReceipt();
  };

  if (printBtn) {
    printBtn.onclick = () => {
      window.print();
    };
  }
}

/* ==========================================================================
   YENİ BÖLÜM: Sıkça Sorulan Sorular (Accordion)
   ========================================================================== */
function initFaqAccordion() {
  const faqItems = document.querySelectorAll(".faq-item");
  faqItems.forEach((item) => {
    const header = item.querySelector(".faq-header");
    if (header) {
      header.addEventListener("click", () => {
        const isActive = item.classList.contains("active");
        faqItems.forEach((f) => f.classList.remove("active"));
        if (!isActive) {
          item.classList.add("active");
        }
      });
    }
  });
}

/* ==========================================================================
   YENİ BÖLÜM: "Sana Özel Kahve Bul" Testi (Coffee Quiz)
   ========================================================================== */
function initCoffeeQuiz() {
  const quizCards = document.querySelectorAll(".quiz-question-card");
  const progressFill = document.getElementById("quizProgressFill");
  const resultCard = document.getElementById("quizResultCard");
  const restartBtn = document.getElementById("quizRestartBtn");

  if (!quizCards.length) return;

  let currentStep = 1;
  const userAnswers = {};

  const optionBtns = document.querySelectorAll(".quiz-btn-option");
  optionBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const qNum = parseInt(btn.getAttribute("data-question"));
      const val = btn.getAttribute("data-value");
      userAnswers[`q${qNum}`] = val;

      if (qNum < 3) {
        currentStep = qNum + 1;
        updateQuizStep();
      } else {
        showQuizResult(userAnswers);
      }
    });
  });

  if (restartBtn) {
    restartBtn.addEventListener("click", () => {
      currentStep = 1;
      if (resultCard) resultCard.classList.remove("active");
      updateQuizStep();
    });
  }

  function updateQuizStep() {
    quizCards.forEach((card, idx) => {
      card.classList.toggle("active", idx + 1 === currentStep);
    });
    if (progressFill) {
      progressFill.style.width = `${(currentStep / 3) * 100}%`;
    }
  }

  function showQuizResult(answers) {
    quizCards.forEach((c) => c.classList.remove("active"));
    if (resultCard) resultCard.classList.add("active");

    let matchedId = 7; // Varsayılan Caffe Latte
    if (answers.q1 === "sicak") {
      if (answers.q2 === "sert") matchedId = answers.q3 === "tatli" ? 12 : 1;
      else if (answers.q2 === "hafif") matchedId = 7;
      else matchedId = answers.q3 === "meyvemsi" ? 17 : 11;
    } else {
      if (answers.q2 === "sert") matchedId = 22;
      else if (answers.q3 === "tatli") matchedId = 27;
      else matchedId = 21;
    }

    const matchedProduct = products.find((p) => p.id === matchedId) || products[0];

    const resImg = document.getElementById("quizResultImg");
    const resTitle = document.getElementById("quizResultTitle");
    const resDesc = document.getElementById("quizResultDesc");
    const resPrice = document.getElementById("quizResultPrice");
    const resBtn = document.getElementById("quizAddBtn");

    if (resImg) resImg.src = matchedProduct.image;
    if (resTitle) resTitle.textContent = matchedProduct.title;
    if (resDesc) resDesc.textContent = matchedProduct.desc;
    if (resPrice) resPrice.textContent = `${matchedProduct.price} ₺`;
    if (resBtn) {
      resBtn.onclick = () => openCustomizationModal(matchedProduct.id);
    }
  }
}

/* ==========================================================================
   İletişim & Rezervasyon Formu Doğrulaması (Validation)
   ========================================================================== */
function initReservationForm() {
  const form = document.getElementById("reservationForm");
  const successAlert = document.getElementById("formSuccess");

  const fullNameInput = document.getElementById("fullName");
  const emailInput = document.getElementById("email");
  const phoneInput = document.getElementById("phone");
  const guestsInput = document.getElementById("guests");
  const dateInput = document.getElementById("resDate");
  const notesInput = document.getElementById("notes");

  // Atölye veya etkinlik kartından gelindiyse özel notu otomatik doldur
  if (notesInput && window.location.search) {
    const urlParams = new URLSearchParams(window.location.search);
    const noteVal = urlParams.get("note");
    if (noteVal) {
      notesInput.value = decodeURIComponent(noteVal);
    }
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const phoneRegex = /^[0-9]{10,11}$/;

  function validateField(input, condition, errorMsg) {
    const errorEl = input.nextElementSibling;
    if (!condition) {
      input.classList.add("is-invalid");
      input.classList.remove("is-valid");
      if (errorEl && errorEl.classList.contains("error-text")) {
        errorEl.textContent = errorMsg;
      }
      return false;
    } else {
      input.classList.remove("is-invalid");
      input.classList.add("is-valid");
      return true;
    }
  }

  fullNameInput.addEventListener("blur", () => {
    validateField(
      fullNameInput,
      fullNameInput.value.trim().length >= 3,
      "Ad Soyad en az 3 karakterden oluşmalıdır."
    );
  });

  emailInput.addEventListener("blur", () => {
    validateField(
      emailInput,
      emailRegex.test(emailInput.value.trim()),
      "Lütfen geçerli bir e-posta adresi giriniz."
    );
  });

  phoneInput.addEventListener("blur", () => {
    const val = phoneInput.value.replace(/\s+/g, "");
    validateField(
      phoneInput,
      phoneRegex.test(val),
      "Telefon 10-11 haneli rakamlardan oluşmalıdır (Örn: 05551234567)."
    );
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const isNameValid = validateField(
      fullNameInput,
      fullNameInput.value.trim().length >= 3,
      "Ad Soyad en az 3 karakterden oluşmalıdır."
    );

    const isEmailValid = validateField(
      emailInput,
      emailRegex.test(emailInput.value.trim()),
      "Lütfen geçerli bir e-posta adresi giriniz."
    );

    const cleanPhone = phoneInput.value.replace(/\s+/g, "");
    const isPhoneValid = validateField(
      phoneInput,
      phoneRegex.test(cleanPhone),
      "Telefon 10-11 haneli rakamlardan oluşmalıdır."
    );

    const isGuestsValid = validateField(
      guestsInput,
      guestsInput.value !== "",
      "Lütfen kişi sayısını seçiniz."
    );

    const isDateValid = validateField(
      dateInput,
      dateInput.value !== "",
      "Lütfen bir tarih seçiniz."
    );

    if (isNameValid && isEmailValid && isPhoneValid && isGuestsValid && isDateValid) {
      if (successAlert) {
        successAlert.style.display = "block";
        successAlert.innerHTML = `
          <strong>Rezervasyon İsteğiniz Onaylandı!</strong> Sayın ${fullNameInput.value.trim()}, 
          ${dateInput.value} tarihi için ${guestsInput.value} kişilik masanız ayrılmıştır.
        `;
      }
      form.reset();
      [fullNameInput, emailInput, phoneInput, guestsInput, dateInput].forEach(
        (el) => el.classList.remove("is-valid")
      );
      showToast("Rezervasyon talebiniz başarıyla kaydedildi!");
    } else {
      showToast("Lütfen formdaki eksik veya hatalı alanları düzeltiniz.");
    }
  });
}

/* ==========================================================================
   Toast Bildirim Sistemi
   ========================================================================== */
function showToast(message) {
  let toast = document.getElementById("toast");
  if (!toast) {
    toast = document.createElement("div");
    toast.id = "toast";
    toast.className = "toast";
    document.body.appendChild(toast);
  }

  toast.textContent = message;
  toast.classList.add("show");

  setTimeout(() => {
    toast.classList.remove("show");
  }, 3200);
}

/* ==========================================================================
   Hava Durumu API Entegrasyonu (fetch + Open-Meteo REST API)
   Kadıköy Moda Koordinatları: Enlem 40.988, Boylam 29.025
   Öğrenci Final Rubriği: Açık API veri çekimi & Hata Yönetimi (Error Fallback)
   ========================================================================== */
function initWeatherWidget() {
  const weatherEls = document.querySelectorAll("#weatherStatus");
  if (!weatherEls.length) return;

  const url =
    "https://api.open-meteo.com/v1/forecast?latitude=40.988&longitude=29.025&current_weather=true";

  fetch(url)
    .then((res) => {
      if (!res.ok) {
        throw new Error(`HTTP Hata Kodu: ${res.status}`);
      }
      return res.json();
    })
    .then((data) => {
      if (!data || !data.current_weather) {
        throw new Error("Geçersiz API yanıt yapısı");
      }

      const temp = Math.round(data.current_weather.temperature);
      const wind = Math.round(data.current_weather.windspeed);

      let suggestion = "Taze filtre kahveniz hazır!";
      let icon = "☕";

      if (temp <= 14) {
        suggestion = "Hava serin, sıcacık bir Mocha veya Flat White harika gider!";
        icon = "☕";
      } else if (temp > 14 && temp <= 22) {
        suggestion = "Moda'da tam kahve havası! Bir Americano veya Cortado deneyin.";
        icon = "🍂";
      } else {
        suggestion = "Hava sıcak, buz gibi demlenen Cold Brew Latte tam size göre!";
        icon = "🧊";
      }

      const message = `Kadıköy Moda: ${temp}°C (Rüzgar ${wind} km/s) &bull; ${icon} ${suggestion}`;

      weatherEls.forEach((el) => {
        el.innerHTML = message;
      });
    })
    .catch((err) => {
      console.warn("Hava durumu API servisine erişilemedi:", err);
      // Rubrik gereği: API çalışmazsa kullanıcıya açık bilgilendirme mesajı verilir
      weatherEls.forEach((el) => {
        el.innerHTML =
          "📍 Kadıköy Moda | Canlı hava durumu servisine ulaşılamadı (Moda'da taze kahve keyfi devam ediyor ☕)";
      });
    });
}

/* ==========================================================================
   Aura Club Üyelik & Giriş Sistemi (Giriş Yap / Kayıt Ol & %20 İndirim)
   ========================================================================== */
function setupAuthSystem() {
  const authBtn = document.getElementById("authBtn");
  const authModalOverlay = document.getElementById("authModalOverlay");
  const closeAuthModal = document.getElementById("closeAuthModal");
  const tabLogin = document.getElementById("tabLogin");
  const tabRegister = document.getElementById("tabRegister");
  const loginForm = document.getElementById("loginForm");
  const registerForm = document.getElementById("registerForm");
  const switchToRegister = document.getElementById("switchToRegister");
  const switchToLogin = document.getElementById("switchToLogin");
  const userDropdown = document.getElementById("userDropdown");
  const logoutBtn = document.getElementById("logoutBtn");

  // Tab Değiştirme (Giriş Yap <-> Kayıt Ol)
  function setAuthTab(tab) {
    if (tab === "login") {
      if (tabLogin) tabLogin.classList.add("active");
      if (tabRegister) tabRegister.classList.remove("active");
      if (loginForm) loginForm.classList.add("active");
      if (registerForm) registerForm.classList.remove("active");
    } else {
      if (tabRegister) tabRegister.classList.add("active");
      if (tabLogin) tabLogin.classList.remove("active");
      if (registerForm) registerForm.classList.add("active");
      if (loginForm) loginForm.classList.remove("active");
    }
  }

  if (tabLogin) tabLogin.addEventListener("click", () => setAuthTab("login"));
  if (tabRegister) tabRegister.addEventListener("click", () => setAuthTab("register"));
  if (switchToRegister) {
    switchToRegister.addEventListener("click", (e) => {
      e.preventDefault();
      setAuthTab("register");
    });
  }
  if (switchToLogin) {
    switchToLogin.addEventListener("click", (e) => {
      e.preventDefault();
      setAuthTab("login");
    });
  }

  // Buton Tıklaması: Girişliyse Dropdown, Değilse Modal
  if (authBtn) {
    authBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      if (currentUser) {
        if (userDropdown) userDropdown.classList.toggle("active");
      } else {
        if (authModalOverlay) authModalOverlay.classList.add("active");
      }
    });
  }

  // Dışarı tıklanınca dropdown kapatma
  document.addEventListener("click", (e) => {
    if (userDropdown && !userDropdown.contains(e.target) && e.target !== authBtn) {
      userDropdown.classList.remove("active");
    }
  });

  // Modal Kapatma
  if (closeAuthModal && authModalOverlay) {
    closeAuthModal.addEventListener("click", () => {
      authModalOverlay.classList.remove("active");
    });
    authModalOverlay.addEventListener("click", (e) => {
      if (e.target === authModalOverlay) {
        authModalOverlay.classList.remove("active");
      }
    });
  }

  // 1. Kayıt Ol Formu Gönderimi
  if (registerForm) {
    registerForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const nameInput = document.getElementById("regName");
      const emailInput = document.getElementById("regEmail");
      const phoneInput = document.getElementById("regPhone");
      const passwordInput = document.getElementById("regPassword");

      const name = nameInput.value.trim();
      const email = emailInput.value.trim().toLowerCase();
      const phone = phoneInput ? phoneInput.value.trim() : "";
      const password = passwordInput.value;

      if (name.length < 3) {
        showToast("Lütfen geçerli bir ad soyad giriniz (en az 3 karakter).");
        return;
      }
      if (password.length < 6) {
        showToast("Şifreniz en az 6 karakterden oluşmalıdır.");
        return;
      }

      const newUser = {
        name: name,
        email: email,
        phone: phone,
        points: 50 // Hoş Geldin 50 Kahve Puanı
      };

      const existingIdx = registeredUsers.findIndex((u) => u.email === email);
      if (existingIdx > -1) {
        registeredUsers[existingIdx] = newUser;
      } else {
        registeredUsers.push(newUser);
      }
      localStorage.setItem("aura_users", JSON.stringify(registeredUsers));

      currentUser = newUser;
      localStorage.setItem("aura_current_user", JSON.stringify(currentUser));

      // %20 HOŞ GELDİN İNDİRİMİ KUPONUNU OTOMATİK TANIMLA
      appliedCoupon = { code: "HOSGELDIN20", discountPercent: 20 };
      localStorage.setItem("aura_coupon", JSON.stringify(appliedCoupon));

      updateUserAuthUI();
      renderCartDrawer();
      if (authModalOverlay) authModalOverlay.classList.remove("active");
      registerForm.reset();

      showToast(`🎉 Aramıza hoş geldiniz Sayın ${name}! İlk siparişinize özel %20 Hoş Geldin İndirimi (HOSGELDIN20) ve 50 Kahve Puanı hesabınıza tanımlandı! ☕`);
    });
  }

  // 2. Giriş Yap Formu Gönderimi
  if (loginForm) {
    loginForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const emailInput = document.getElementById("loginEmail");
      const email = emailInput.value.trim().toLowerCase();

      let foundUser = registeredUsers.find((u) => u.email === email);
      if (!foundUser) {
        const namePart = email.split("@")[0];
        const formattedName = namePart.charAt(0).toUpperCase() + namePart.slice(1);
        foundUser = {
          name: formattedName,
          email: email,
          points: 30
        };
        registeredUsers.push(foundUser);
        localStorage.setItem("aura_users", JSON.stringify(registeredUsers));
      }

      currentUser = foundUser;
      localStorage.setItem("aura_current_user", JSON.stringify(currentUser));

      if (!appliedCoupon) {
        appliedCoupon = { code: "HOSGELDIN20", discountPercent: 20 };
        localStorage.setItem("aura_coupon", JSON.stringify(appliedCoupon));
      }

      updateUserAuthUI();
      renderCartDrawer();
      if (authModalOverlay) authModalOverlay.classList.remove("active");
      loginForm.reset();

      showToast(`Hoş geldiniz Sayın ${currentUser.name}! Aura Club ayrıcalıklarınız aktif. ☕`);
    });
  }

  // 3. Çıkış Yap İşlemi
  if (logoutBtn) {
    logoutBtn.addEventListener("click", () => {
      currentUser = null;
      localStorage.removeItem("aura_current_user");
      if (userDropdown) userDropdown.classList.remove("active");
      updateUserAuthUI();
      showToast("Başarıyla çıkış yapıldı. Tekrar görüşmek üzere! ☕");
    });
  }

  updateUserAuthUI();
}

function updateUserAuthUI() {
  const authBtnText = document.getElementById("authBtnText");
  const authBtn = document.getElementById("authBtn");
  const dropdownName = document.getElementById("userDropdownName");
  const totalPoints = document.getElementById("userTotalPoints");

  if (currentUser) {
    const firstName = currentUser.name.split(" ")[0];
    if (authBtnText) authBtnText.textContent = firstName;
    if (authBtn) {
      authBtn.classList.add("logged-in");
      authBtn.title = `Hesabım (${currentUser.name})`;
    }
    if (dropdownName) dropdownName.textContent = currentUser.name;
    if (totalPoints) totalPoints.textContent = currentUser.points || 0;
  } else {
    if (authBtnText) authBtnText.textContent = "Giriş Yap";
    if (authBtn) {
      authBtn.classList.remove("logged-in");
      authBtn.title = "Üye Girişi / Kayıt Ol";
    }
  }
}
