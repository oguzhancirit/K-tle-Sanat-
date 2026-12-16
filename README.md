# Kütle Sanatı

Salı, Perşembe, Pazar düzenindeki 12 haftalık programın antrenman defteri. Telefonda ana ekrana eklenip uygulama gibi kullanılır, internetsiz de açılır.

- Günün hareketlerini sırayla yürütür: ağırlık ve tekrar girilir, set bitince dinlenme sayacı başlar.
- Her sette geçen haftanın değeri yanında durur; özet ekranı gelişen, aynı kalan ve gerileyen hareketleri ve yeni rekorları gösterir.
- Gelişim ekranında hareket ya da gün bazında haftalık/aylık kilo, tekrar ve hacim grafiği.
- Kayıtlar tarayıcıda tutulur. Ayarlar > Yedek ile dosya olarak indirilip geri yüklenebilir.

## Çalıştırma

Derleme adımı yok. Klasörü herhangi bir statik sunucuyla açmak yeterli:

```bash
python3 -m http.server 8000
```

GitHub Pages için: Settings > Pages > Branch seçilir, kök klasör.

## Dosyalar

| Dosya | Ne yapar |
|---|---|
| `index.html` | Sayfa iskeleti, alt sekme çubuğu |
| `style.css` | Tüm görünüm, açık ve koyu tema |
| `app.js` | Program, kayıt, ekranlar, yedek |
| `animations.js` | Hareket katmanı (anime.js, countUp.js, auto-animate) |
| `sw.js` | Çevrimdışı önbellek; dosya eklenince `SURUM` artırılır |
| `vendor/`, `fonts/` | Sürümü sabitlenmiş kütüphaneler ve yazı tipleri, bkz. `LICENSES.md` |

## Hareket

Geçişler 200–500 ms, sürekli dönen süs animasyonu yok. Cihazda "Hareketi Azalt" açıksa ya da Ayarlar > Hareket "Kapalı" ise her şey animasyonsuz, doğrudan son hâliyle gösterilir.
