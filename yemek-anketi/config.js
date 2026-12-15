/* ==========================================================
   ANKET AYARLARI — sadece bu dosyayı düzenlemeniz yeterli
   ========================================================== */
window.ANKET = {
  // Google Apps Script "Web uygulaması" adresi (KURULUM.md 2. adım).
  // Boş bırakılırsa sayfa DEMO modunda çalışır, cevap kaydetmez.
  SCRIPT_URL: "",

  // Sayfada görünen başlıklar
  KURUM: "Fabrika Yemekhanesi",
  BASLIK: "Yemek Hizmeti Memnuniyet Anketi",

  // Cevap seçenekleri (1 = en kötü, 4 = en iyi)
  SECENEKLER: ["Kötü", "Orta", "İyi", "Çok İyi"],

  // 10 soru
  SORULAR: [
    "Yemeklerin lezzeti",
    "Porsiyonların yeterliliği",
    "Yemeklerin servis sıcaklığı",
    "Malzeme kalitesi ve tazeliği",
    "Menü çeşitliliği",
    "Hijyen ve temizlik",
    "Servis personelinin tutumu",
    "Servis hızı / sırada bekleme süresi",
    "Yemekhane ortamı (düzen, oturma, ferahlık)",
    "Genel memnuniyetiniz"
  ]
};
