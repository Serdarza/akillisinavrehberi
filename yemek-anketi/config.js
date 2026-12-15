/* ==========================================================
   ANKET AYARLARI — sadece bu dosyayı düzenlemeniz yeterli
   ========================================================== */
window.ANKET = {
  // Google Apps Script "Web uygulaması" adresi (KURULUM.md 2. adım).
  // Boş bırakılırsa sayfa DEMO modunda çalışır, cevap kaydetmez.
  SCRIPT_URL: "https://script.google.com/macros/s/AKfycbzMEpkgTD9hZccQR9vR8TghPB8OnshVYJfPRAjqDwwEdTyt77qAh_sQWGuYZVy3M7Vb/exec",

  // Sayfada görünen başlıklar
  KURUM: "2'nci Hava Bakım Fabrika Müdürlüğü",
  BASLIK: "İşçi Yemekhanesi Memnuniyet Anketi",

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
