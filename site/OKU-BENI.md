# Açık Rota — site

Klasörü olduğu gibi hostinge yükle (Plesk → httpdocs). Sunucu tarafı kod yok, saf HTML/CSS/JS.

## Hızlı ayarlar — `assets/js/data.js`
- `whatsapp`: sipariş numarası (örn. `905321234567`). Sepetteki "WhatsApp'tan tamamla" butonu ve bütün WhatsApp linkleri buna gider.
- `phone`, `email`, `instagram`, `freeShip` (kargo bedava limiti), `shipFee`.
- Ürünler `AR.products` içinde. Gerçek fotoğraf için ürüne `img: "assets/img/dosya.jpg"` ekle; eklemezsen çizim görünür.
- `personal: true` → ürün sayfasında canlı önizlemeli isim/yazı alanı açılır.

## Sayfalar
- `index.html` ana sayfa · `kategori.html?k=<slug>` (ayrıca `yeni`, `cok-satan`, `tumu`, `favoriler`, `?q=arama`)
- `urun.html?id=<ürün-id>` · `bilgi.html` (hikaye, SSS, kargo, iade, iletişim, KVKK)

`bilgi.html#kvkk` bölümüne şirket bilgileri ve yasal metinler eklenmeli.
