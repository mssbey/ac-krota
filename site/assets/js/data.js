/* =========================================================
   AÇIK ROTA — Mağaza verisi
   Ürün eklemek / değiştirmek için sadece bu dosyayı düzenle.
   Gerçek fotoğraf eklemek için ürüne  img: "assets/img/urun.jpg"
   alanını yaz; yazmazsan ürün çizimi gösterilir.
   ========================================================= */
window.AR = window.AR || {};

AR.config = {
  brand: "Açık Rota",
  slogan: "Düşündüğün Karşında",
  sub: "Eşsiz Bir Ivır Zıvır Mağazası.",
  whatsapp: "905000000000",          // ← kendi numaranla değiştir (başında 90, boşluksuz)
  phone: "+90 500 000 00 00",
  email: "merhaba@acikrota.com",
  instagram: "acikrota",
  freeShip: 750,                      // bu tutar üzeri kargo bedava (₺)
  shipFee: 59.9,
  giftWrap: 0                         // hediye paketi ücreti (0 = ücretsiz)
};

AR.categories = [
  { slug: "tak-takistir",        no: "01", name: "Tak Takıştır",          desc: "Kolye, bileklik, küpe ve takılar",   kind: "necklace",   bg: "rose",   main: "#65052B", line: "Aynaya bakıp “tamam, bu oldu” dedirten takılar." },
  { slug: "telefonun-da-suslensin", no: "02", name: "Telefonun da Süslensin", desc: "Telefon askıları ve aksesuarları", kind: "phonecharm", bg: "sky",    main: "#007B9E", line: "Elinden düşürmediğin şey, biraz da süslensin." },
  { slug: "bas-taci",            no: "03", name: "Baş Tacı",              desc: "Gelin taçları, saç aksesuarları",    kind: "tiara",      bg: "bordo",  main: "#E8B54B", line: "Evet dedin. Sıra taçta." },
  { slug: "cantama-bir-sey-oldu", no: "04", name: "Çantama Bir Şey Oldu",  desc: "Çanta süsleri ve charm tasarımları", kind: "bagcharm",   bg: "butter", main: "#65052B", line: "Çantan aynı, havası bambaşka." },
  { slug: "bir-boncuk-meselesi", no: "05", name: "Bir Boncuk Meselesi",   desc: "Boncuklu el yapımı tasarımlar",      kind: "beads",      bg: "cream",  main: "#007B9E", line: "Tek tek dizildi, tek tek sevildi." },
  { slug: "evde-bir-hava-var",   no: "06", name: "Evde Bir Hava Var",     desc: "Dekoratif objeler ve ev aksesuarları", kind: "vase",     bg: "petrol", main: "#FFF8EF", line: "Misafir “bunu nereden aldın?” diyecek." },
  { slug: "sana-ozel",           no: "07", name: "Sana Özel Bi' Şey",     desc: "Kişiye özel tasarımlar",             kind: "custom",     bg: "rose",   main: "#65052B", line: "İsmi yazılı, kalbi hazır." },
  { slug: "hediye-bahane",       no: "08", name: "Hediye Bahane",         desc: "Hediye kutuları ve özel gün ürünleri", kind: "giftbox",  bg: "gold",   main: "#65052B", line: "Özel gün beklemeye gerek yok, bahane bizden." },
  { slug: "ellerimden-cikanlar", no: "09", name: "Ellerimden Çıkanlar",   desc: "Özgün el emeği ürünler",             kind: "yarn",       bg: "sky",    main: "#65052B", line: "Makine değil, sabır ve sevgi yaptı." },
  { slug: "aklimda-yoktu-aldim", no: "10", name: "Aklımda Yoktu, Aldım",  desc: "İlginç, sıra dışı ıvır zıvırlar",     kind: "disco",      bg: "bordo",  main: "#E8B54B", line: "Planlanmamış en güzel alışverişler burada." }
];

/* bg: rose | sky | butter | cream | gold | bordo | petrol
   badge: "yeni" | "cok" (çok satan) | "son" (stok azaldı) — opsiyonel
   personal: true → ürün sayfasında kişiselleştirme alanı açılır       */
AR.products = [
  // 01 Tak Takıştır
  { id: "altin-kalp-kolye",     cat: "tak-takistir", name: "Altın Kalp Kolye",        price: 349.90, kind: "necklace", bg: "rose",   main: "#65052B", badge: "cok", variants: ["Bordo", "Petrol", "Kırık beyaz"], desc: "İnce zincir, minik bir kalp. Her gün takılır, her kombine uyar. Paslanmaz çelik zincir, el boyaması mineli kalp." },
  { id: "damla-kupe",           cat: "tak-takistir", name: "Damla Küpe — Petrol",     price: 229.90, kind: "earring",  bg: "butter", main: "#007B9E", badge: "yeni", desc: "Işığı yakalayan damla formu, hafif ve rahat. Hassas kulaklar için nikel içermez." },
  { id: "boncuk-dizi-bileklik", cat: "tak-takistir", name: "Boncuk Dizi Bileklik",    price: 179.90, old: 219.90, kind: "bracelet", bg: "sky", main: "#65052B", variants: ["S", "M", "L"], desc: "Altın ve bordo boncukların ritmi. Esnek ip, tek beden çoğu bileğe uyar." },
  { id: "minik-yildiz-kupe",    cat: "tak-takistir", name: "Minik Yıldız Küpe",       price: 199.90, kind: "earring",  bg: "bordo",  main: "#E8B54B", stock: 1, desc: "Kulağında küçük bir yıldız kayması. Gün boyu fark edilmeden takılır, fark edilince sorulur." },

  // 02 Telefonun da Süslensin
  { id: "inci-telefon-askisi",  cat: "telefonun-da-suslensin", name: "İnci Telefon Askısı",  price: 189.90, kind: "phonecharm", bg: "rose",  main: "#FFF8EF", badge: "cok", desc: "Tatlı su incisi görünümlü boncuklar, altın ara parçalar. Her kılıfa takılır." },
  { id: "renkli-boncuk-aski",   cat: "telefonun-da-suslensin", name: "Renkli Boncuk Askı",   price: 159.90, kind: "phonecharm", bg: "butter", main: "#007B9E", variants: ["Petrol", "Bordo", "Altın", "Karışık", "Pastel"], desc: "Elinde telefon değil, mini bir mücevher var sanki. Uzunluk: 22 cm." },
  { id: "kalpli-bilek-askisi",  cat: "telefonun-da-suslensin", name: "Kalpli Bilek Askısı",  price: 169.90, kind: "phonecharm", bg: "sky",   main: "#65052B", desc: "Bileğine geçir, telefon hep yanında. Ucunda küçük bir kalp sallanır." },
  { id: "gokkusagi-aski",       cat: "telefonun-da-suslensin", name: "Gökkuşağı Zincir Askı", price: 199.90, kind: "phonecharm", bg: "petrol", main: "#E8B54B", badge: "yeni", desc: "Renk renk boncuk ve altın zincir bir arada. Omuz askısı olarak da kullanılır." },

  // 03 Baş Tacı
  { id: "kralice-gelin-taci",   cat: "bas-taci", name: "Kraliçe Gelin Tacı",   price: 1249.90, kind: "tiara",    bg: "bordo",  main: "#007B9E", badge: "cok", desc: "Büyük günün baş tacı. Altın kaplama gövde, el ile işlenmiş taşlar ve inci dizisi." },
  { id: "inci-tac-ince",        cat: "bas-taci", name: "İnci Taç — İnce",      price: 849.90,  kind: "tiara",    bg: "cream",  main: "#65052B", desc: "Sade ama göz alıcı. Nikah, kına ve söz için zarif bir tamamlayıcı." },
  { id: "saten-fiyonk-toka",    cat: "bas-taci", name: "Saten Fiyonk Toka",    price: 129.90,  kind: "hairclip", bg: "rose",   main: "#65052B", variants: ["Bordo", "Petrol", "Krem"], desc: "Saten kumaş, el dikimi fiyonk. Saç ne kadar dağınık olursa olsun, fiyonk toparlar." },
  { id: "altin-yaprak-tac",     cat: "bas-taci", name: "Altın Yaprak Taç",     price: 999.90,  kind: "tiara",    bg: "petrol", main: "#65052B", stock: 2, desc: "Yaprak motifleriyle bohem bir gelin dokunuşu. Ayarlanabilir arka bağlama." },

  // 04 Çantama Bir Şey Oldu
  { id: "kiraz-canta-susu",     cat: "cantama-bir-sey-oldu", name: "Kiraz Çanta Süsü",    price: 219.90, kind: "cherry",   bg: "butter", main: "#65052B", badge: "cok", desc: "Çantanın sapında sallanan iki tatlı kiraz. Altın renk karabina ile kolay takılır." },
  { id: "mini-canta-charm",     cat: "cantama-bir-sey-oldu", name: "Mini Çanta Charm",    price: 249.90, kind: "bagcharm", bg: "sky",    main: "#65052B", desc: "Çantanın çantası. Avuç içi kadar, ilgi odağı kadar büyük." },
  { id: "yildiz-puskul-charm",  cat: "cantama-bir-sey-oldu", name: "Yıldız Püsküllü Charm", price: 199.90, kind: "bagcharm", bg: "bordo", main: "#007B9E", badge: "yeni", desc: "Püskül, yıldız ve biraz parıltı. Anahtarlık olarak da kullanılır." },
  { id: "kalpli-canta-zinciri", cat: "cantama-bir-sey-oldu", name: "Kalpli Çanta Zinciri", price: 229.90, kind: "necklace", bg: "rose",  main: "#007B9E", desc: "Sade çantalara altın bir kıvrım. 40 cm, iki ucu karabinalı." },

  // 05 Bir Boncuk Meselesi
  { id: "boncuk-kavanoz-seti",  cat: "bir-boncuk-meselesi", name: "Boncuk Kavanoz Seti",   price: 289.90, kind: "beads",    bg: "cream",  main: "#007B9E", badge: "yeni", desc: "Kendi takını kendin yap: 600+ boncuk, ip, klips ve küçük bir ilham kartı." },
  { id: "nazar-boncuk-bileklik", cat: "bir-boncuk-meselesi", name: "Nazarlık Boncuk Bileklik", price: 149.90, kind: "bracelet", bg: "butter", main: "#007B9E", badge: "cok", desc: "Göz değmesin diye, ama göz alsın diye de. El dizimi cam boncuklar." },
  { id: "harf-boncuk-isimlik",  cat: "bir-boncuk-meselesi", name: "Harf Boncuk İsimlik",   price: 179.90, kind: "beads",    bg: "rose",   main: "#65052B", personal: true, desc: "İsmini, lakabını ya da aranızdaki şifreyi boncuklarla dizelim." },
  { id: "pastel-boncuk-kolye",  cat: "bir-boncuk-meselesi", name: "Pastel Boncuk Kolye",   price: 239.90, kind: "necklace", bg: "sky",    main: "#E8B54B", stock: 1, desc: "Pastel tonlar, yaz akşamı hissi. 42 cm + 5 cm uzatma zinciri." },

  // 06 Evde Bir Hava Var
  { id: "dalgali-vazo",         cat: "evde-bir-hava-var", name: "Dalgalı Vazo",          price: 449.90, kind: "vase",   bg: "petrol", main: "#FFF8EF", badge: "cok", desc: "Tek dal da koysan, demet de koysan yakışır. El yapımı seramik, altın dalga detayı." },
  { id: "bordo-sutun-mum",      cat: "evde-bir-hava-var", name: "Bordo Sütun Mum",       price: 189.90, kind: "candle", bg: "butter", main: "#65052B", desc: "Soya mumu, 40 saat yanma süresi. Yanmasa bile dekor." },
  { id: "altin-cerceve-ayna",   cat: "evde-bir-hava-var", name: "Altın Çerçeveli Ayna",  price: 599.90, kind: "mirror", bg: "rose",   main: "#65052B", stock: 2, desc: "Oval form, ince altın çerçeve. Masa üstünde ya da duvarda, her köşede şık." },
  { id: "petrol-mum-seti",      cat: "evde-bir-hava-var", name: "Petrol Mum Seti (3'lü)", price: 329.90, old: 389.90, kind: "candle", bg: "cream", main: "#007B9E", desc: "Üç farklı boyda petrol mavisi mum. Masaya koy, ortam hazır." },

  // 07 Sana Özel Bi' Şey
  { id: "isim-kolye",           cat: "sana-ozel", name: "İsim Kolye",           price: 399.90, kind: "custom",   bg: "rose",   main: "#65052B", badge: "cok", personal: true, desc: "Senin ismin, el yazısı fontuyla. Altın kaplama, 45 cm zincir. 3 iş gününde hazır." },
  { id: "harfli-anahtarlik",    cat: "sana-ozel", name: "Harfli Anahtarlık",    price: 189.90, kind: "keychain", bg: "sky",    main: "#65052B", personal: true, desc: "Baş harfin, anahtarlarının başında. Deri görünümlü etiket, altın baskı." },
  { id: "tarihli-bileklik",     cat: "sana-ozel", name: "Tarihli Bileklik",     price: 279.90, kind: "bracelet", bg: "bordo",  main: "#E8B54B", personal: true, badge: "yeni", desc: "Unutulmaması gereken bir tarih mi var? Bileğine yazalım." },
  { id: "kisiye-ozel-kupa",     cat: "sana-ozel", name: "Kişiye Özel Kupa",     price: 249.90, kind: "mug",      bg: "butter", main: "#65052B", personal: true, desc: "Sabah kahvesi bile ona özel olsun. İsim ya da kısa not yazıyoruz." },

  // 08 Hediye Bahane
  { id: "surpriz-hediye-kutusu", cat: "hediye-bahane", name: "Sürpriz Hediye Kutusu", price: 549.90, kind: "giftbox", bg: "gold",   main: "#65052B", badge: "cok", desc: "İçinde ne var? Sen de bilmeyeceksin, o da. 4-5 seçili ürün + el yazısı not." },
  { id: "dogum-gunu-kutusu",    cat: "hediye-bahane", name: "Doğum Günü Kutusu",     price: 449.90, kind: "giftbox", bg: "sky",    main: "#007B9E", desc: "Mum, takı, minik bir sürpriz ve doğum günü kartı. Kurdeleli geliyor." },
  { id: "sevgi-kutusu",         cat: "hediye-bahane", name: "Seni Seviyorum Kutusu", price: 649.90, kind: "giftbox", bg: "rose",   main: "#65052B", badge: "yeni", desc: "Söylemesi zor olanı kutuya koyduk. Kalp kolye, mum ve kişisel not." },
  { id: "mini-tesekkur-kutusu", cat: "hediye-bahane", name: "Mini Teşekkür Kutusu",  price: 249.90, kind: "giftbox", bg: "butter", main: "#007B9E", desc: "Küçük bir teşekkür, büyük bir gülümseme. Öğretmenlere, iş arkadaşlarına birebir." },

  // 09 Ellerimden Çıkanlar
  { id: "orgu-kalp-anahtarlik", cat: "ellerimden-cikanlar", name: "Örgü Kalp Anahtarlık", price: 149.90, kind: "keychain", bg: "butter", main: "#007B9E", desc: "Tek tek örüldü, iki tanesi bile birbirine benzemez." },
  { id: "el-boyamasi-tabak",    cat: "ellerimden-cikanlar", name: "El Boyaması Tabak",    price: 379.90, kind: "plate",    bg: "petrol", main: "#65052B", stock: 1, desc: "Fırça izleri görünür, çünkü gerçekten fırçayla boyandı. Takı tabağı ya da duvar süsü." },
  { id: "makrome-duvar-susu",   cat: "ellerimden-cikanlar", name: "Örgü Duvar Süsü",      price: 459.90, kind: "yarn",     bg: "sky",    main: "#65052B", badge: "yeni", desc: "Pamuk ip, saatlerce düğüm. Boş duvara sıcak bir dokunuş." },
  { id: "kurdele-toka",         cat: "ellerimden-cikanlar", name: "El Yapımı Kurdele Toka", price: 119.90, kind: "hairclip", bg: "cream", main: "#007B9E", desc: "Kurdele, iğne, iplik ve bir öğleden sonra. Sonuç: tam senlik bir toka." },

  // 10 Aklımda Yoktu, Aldım
  { id: "disko-topu-magnet",    cat: "aklimda-yoktu-aldim", name: "Disko Topu Magnet",    price: 99.90,  kind: "disco",    bg: "bordo",  main: "#E8B54B", badge: "cok", desc: "Buzdolabında parti var. Gerekli mi? Hayır. Mutlu eder mi? Kesinlikle." },
  { id: "mantar-gece-lambasi",  cat: "aklimda-yoktu-aldim", name: "Mantar Gece Lambası",  price: 389.90, kind: "mushroom", bg: "petrol", main: "#65052B", badge: "yeni", desc: "Ormandan çıkıp komodinine yerleşti. Sıcak ışık, dokunmatik açma kapama." },
  { id: "gulen-surat-rozet",    cat: "aklimda-yoktu-aldim", name: "Gülen Surat Rozet Seti", price: 89.90, kind: "smiley",  bg: "sky",    main: "#65052B", desc: "Ceket, çanta, şapka… Neye takarsan o gün iyi geçer. 4'lü set." },
  { id: "kiraz-kulaklik-kilifi", cat: "aklimda-yoktu-aldim", name: "Kiraz Kulaklık Kılıfı", price: 179.90, kind: "cherry", bg: "rose",   main: "#65052B", stock: 2, desc: "Kulaklığını kirazın içine sakla. Neden mi? Neden olmasın." }
];
