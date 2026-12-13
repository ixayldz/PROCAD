# ProCAD

ProCAD, harita ve yapım işleri için geliştirilmiş bir Windows masaüstü uygulamasıdır. Arazi modelini, güzergâhı, boy profili, enkesitleri ve kübajı aynı projede bir arada tutar. Güzergâh değiştiğinde ona bağlı kesitler ve hacimler güncellenir.

[ProCAD 0.99.24’ü indir](https://github.com/ixayldz/PROCAD/releases/download/v0.99.24/ProCAD-0.99.24-kurulum.exe) · [Türkçe sesli eğitim](https://procad-ai.com/kullanim.html) · [Web sitesi](https://procad-ai.com/) · [Kullanım rehberi](https://procad-ai.com/belgeler/) · [Sürüm notları](https://procad-ai.com/indir.html#surum-notlari) · [Soru-Cevap](https://procad-ai.com/soru-cevap.html)

![ProCAD’de güzergâh planı ve enkesit görünümü](assets/img/ekran/plan-enkesit.webp)

## ProCAD ile neler yapabilirsiniz?

- Nokta dosyalarından üçgen arazi modeli oluşturabilir, kırık hatları ve model sınırlarını düzenleyebilirsiniz.
- Yatay ve düşey güzergâhı tanımlayabilir, tip kesiti araziye uygulayabilir ve boy profil ile enkesitleri oluşturabilirsiniz.
- Kazı ve dolgu hacimlerini hesaplayabilir, kübaj cetveli, hakediş kesiti, pafta ve aplikasyon çıktıları hazırlayabilirsiniz.
- Netcad NCZ, NCN ve KTB ile DWG ve DXF dosyalarını projede kullanabilirsiniz. Okuma ve yazma kapsamı biçime göre değişir. [Desteklenen dosya biçimleri](https://procad-ai.com/#bicimler)

## Kurulum

1. [Windows kurulum dosyasını](https://github.com/ixayldz/PROCAD/releases/download/v0.99.24/ProCAD-0.99.24-kurulum.exe) indirin.
2. `ProCAD-0.99.24-kurulum.exe` dosyasını çalıştırın ve kurulum sihirbazını izleyin.
3. Başlat menüsünden ProCAD’i açın. İlk açılışta 30 günlük deneme başlar.

Windows 10 (1809 veya sonrası) ya da Windows 11’in 64 bit sürümü gerekir. .NET çalışma zamanı pakete dahildir. Varsayılan kurulum için yönetici izni gerekmez.

### Dosyayı doğrulama

İndirdiğiniz dosyanın SHA-256 değerini PowerShell ile hesaplayabilirsiniz.

```powershell
Get-FileHash -LiteralPath .\ProCAD-0.99.24-kurulum.exe -Algorithm SHA256
```

`3C70B64A2547573FFF8B40C691265ACC7193DE8FE24E658DE5125EAA49F354BE`

## Lisans ve destek

ProCAD, yıllık ve süresiz lisans seçenekleri sunar. Etkinleştirme adımları [Lisans sayfasında](https://procad-ai.com/lisans.html) yer alıyor.

Lisans, kurulum ve teknik destek için **PROCAD CAD çözümleri** ile e-posta yoluyla iletişime geçebilirsiniz. [ixayldz@gmail.com](mailto:ixayldz@gmail.com) · [İletişim](https://procad-ai.com/iletisim.html)
