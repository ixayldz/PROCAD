/*
 * ProCAD web sitesi — TEK AYAR YERİ
 * ---------------------------------
 * İndirme bağlantıları ve iletişim bilgileri yalnızca burada tutulur; sayfalar bu değerleri
 * kendisi okur (assets/js/site.js). Bir değeri değiştirmek için bu dosyayı düzenleyip siteyi
 * yeniden yüklemeniz yeterlidir; HTML'e dokunmanız gerekmez.
 *
 * İNDİRME: Barındırma (ör. GitHub Releases) belli olunca "#" yerine dosyanın tam adresini yazın:
 *   kurulum: "https://github.com/KULLANICI/DEPO/releases/download/v0.99.8/ProCAD-0.99.8-kurulum.exe"
 *   zip:     "https://github.com/KULLANICI/DEPO/releases/download/v0.99.8/ProCAD-0.99.8.zip"
 * "#" kaldığı sürece indirme düğmeleri "Bağlantı yakında" olarak pasif görünür.
 *
 * İLETİŞİM: Boş bırakılan alanlar İletişim sayfasında gösterilmez.
 */
window.PROCAD_CONFIG = {
  surum: "0.99.9",

  topluluk: { api: "https://procad-topluluk.procad-ai.workers.dev" },

  indirme: {
    kurulum: "https://github.com/ixayldz/PROCAD/releases/download/v0.99.9/ProCAD-0.99.9-kurulum.exe",
    zip: "https://github.com/ixayldz/PROCAD/releases/download/v0.99.9/ProCAD-0.99.9.zip"
  },

  iletisim: {
    firma: "PROCAD CAD çözümleri",
    eposta: "ixayldz@gmail.com",
    telefon: "",    // ör. "+90 5xx xxx xx xx"
    whatsapp: "",   // yalnız rakam, ülke koduyla: ör. "905xxxxxxxxx"
    adres: "",      // posta adresi (isteğe bağlı)
    calismaSaatleri: "" // ör. "Hafta içi 09.00–18.00"
  }
};
