# ProCAD

ProCAD, dere ıslahı ve taşkın koruma projeleri için geliştirilmiş bir Windows masaüstü uygulamasıdır. Arazi modelini, güzergâhı, boy profili, enkesitleri ve kübajı aynı projede bir arada tutar. Güzergâh değiştiğinde ona bağlı kesitler ve hacimler güncellenir.

[ProCAD 0.99.8’i indir](https://github.com/ixayldz/PROCAD/releases/download/v0.99.8/ProCAD-0.99.8-kurulum.exe) · [Web sitesi](https://ixayldz.github.io/PROCAD/) · [Kullanım rehberi](https://ixayldz.github.io/PROCAD/belgeler/) · [Sürüm notları](https://ixayldz.github.io/PROCAD/indir.html#surum-notlari)

![ProCAD’de güzergâh planı ve enkesit görünümü](assets/img/ekran/plan-enkesit.webp)

## ProCAD ile neler yapabilirsiniz?

- Nokta dosyalarından üçgen arazi modeli oluşturabilir, kırık hatları ve model sınırlarını düzenleyebilirsiniz.
- Yatay ve düşey güzergâhı tanımlayabilir, tip kesiti araziye uygulayabilir ve boy profil ile enkesitleri oluşturabilirsiniz.
- Kazı ve dolgu hacimlerini hesaplayabilir, kübaj cetveli, hakediş kesiti, pafta ve aplikasyon çıktıları hazırlayabilirsiniz.
- Netcad NCZ, NCN ve KTB ile DWG ve DXF dosyalarını projede kullanabilirsiniz. Okuma ve yazma kapsamı biçime göre değişir. [Desteklenen dosya biçimleri](https://ixayldz.github.io/PROCAD/#bicimler)

## Kurulum

1. [Windows kurulum dosyasını](https://github.com/ixayldz/PROCAD/releases/download/v0.99.8/ProCAD-0.99.8-kurulum.exe) indirin.
2. `ProCAD-0.99.8-kurulum.exe` dosyasını çalıştırın ve kurulum sihirbazını izleyin.
3. Başlat menüsünden ProCAD’i açın. İlk açılışta 30 günlük deneme başlar.

Windows 10 (1809 veya sonrası) ya da Windows 11’in 64 bit sürümü gerekir. .NET çalışma zamanı pakete dahildir. Varsayılan kurulum için yönetici izni gerekmez.

### Dosyayı doğrulama

İndirdiğiniz dosyanın SHA-256 değerini PowerShell ile hesaplayabilirsiniz.

```powershell
Get-FileHash -LiteralPath .\ProCAD-0.99.8-kurulum.exe -Algorithm SHA256
```

`4CFB195F833E30D2ED0DD8F7946028FCF005FB10DE0198F85D769EBA8C2A8004`

## Lisans ve destek

ProCAD, yıllık ve süresiz lisans seçenekleri sunar. Etkinleştirme adımları [Lisans sayfasında](https://ixayldz.github.io/PROCAD/lisans.html) yer alıyor.

Lisans, kurulum ve teknik destek için **PROCAD CAD çözümleri** ile e-posta yoluyla iletişime geçebilirsiniz. [ixayldz@gmail.com](mailto:ixayldz@gmail.com) · [İletişim](https://ixayldz.github.io/PROCAD/iletisim.html)
