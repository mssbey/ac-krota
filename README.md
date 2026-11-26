# Açık Rota

HTML, CSS ve JavaScript ile hazırlanmış statik mağaza sitesi. Yayınlanacak dosyalar `site/` klasöründe bulunur.

## Yerelde çalıştırma

Proje klasöründe:

```sh
python -m http.server 5173 --bind 127.0.0.1 --directory site
```

Tarayıcıda http://localhost:5173 adresini aç.

## Vercel

GitHub reposunu Vercel'e aktarırken Root Directory ayarını proje kökünde (`./`) bırak. `vercel.json`, framework ayarını Other olarak belirler, kurulum ve derleme adımlarını atlar ve `site/` klasörünü yayınlar.

Ürün ve iletişim ayarları için [site/OKU-BENI.md](site/OKU-BENI.md) dosyasına bak.
