/* ==========================================================
   ANKET AYARLARI — sadece bu dosyayı düzenlemeniz yeterli
   ========================================================== */
window.ANKET = {
  // Google Apps Script "Web uygulaması" adresi.
  // Boş bırakılırsa sayfa DEMO modunda çalışır, cevap kaydetmez.
  SCRIPT_URL: "https://script.google.com/macros/s/AKfycbzMEpkgTD9hZccQR9vR8TghPB8OnshVYJfPRAjqDwwEdTyt77qAh_sQWGuYZVy3M7Vb/exec",

  // Sayfada görünen başlıklar
  KURUM: "2'nci Hava Bakım Fabrika Müdürlüğü",
  BASLIK: "İşçi Yemekhanesi Memnuniyet Anketi",

  // Anketin kapanış tarihi-saati (Türkiye saati)
  BITIS: "2026-12-23T23:59:00+03:00",

  // Teşekkür belgesinin sağ altındaki imza unvanı
  IMZA_UNVAN: "Fabrika Komutanı",

  // Yerleşkeler (kod sunucu tarafıyla aynı olmalı)
  YERLESKELER: [
    { kod: "FASBAT",   ad: "Fasbat Yemekhanesi" },
    { kod: "ESENYURT", ad: "Esenyurt Yemekhanesi" }
  ],

  // 1. bölüm: Memnuniyet soruları (Evet / Hayır)
  SORULAR: [
    "Personelin temizlik ve hijyen hassasiyeti yeterli mi?",
    "Tabldot, tabak, çatal, bıçak ve kaşıkların temizlik ve hijyeni yeterli mi?",
    "Yemeklerin lezzet ve kalitesi yeterli mi?",
    "Yemek çeşitliliği ve uyumunu beğeniyor musunuz?",
    "Yemek porsiyonları doyurucu mu?",
    "Yemeklerde kullanılan yağdan memnun musunuz?"
  ],

  // 2. bölüm: Yemek grupları (İstemem / İsterim + istenen yemeğin adı)
  GRUPLAR: ["Çorba", "Ana Yemek", "Pilav", "Zeytinyağlı", "Salata", "Tatlı", "Meyve", "İçecek", "Çikolata"]
};
