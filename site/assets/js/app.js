/* =========================================================
   AÇIK ROTA — uygulama
   ========================================================= */
(function () {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const C = AR.config;
  const fmt = n => new Intl.NumberFormat("tr-TR", { style: "currency", currency: "TRY" }).format(n);
  const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const catOf = slug => AR.categories.find(c => c.slug === slug);
  const prod = id => AR.products.find(p => p.id === id);
  const qs = k => new URLSearchParams(location.search).get(k);
  const norm = s => String(s).toLocaleLowerCase("tr").normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/ı/g, "i");
  const store = {
    get(k, d) { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  };

  /* ---------- icons ---------- */
  const sv = (d, w = 2) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
  const I = {
    search: sv('<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>'),
    heart: sv('<path d="M12 20s-7-4.4-9-9.2C1.6 7.3 4 4 7.4 4c2 0 3.4 1.1 4.6 2.7C13.2 5.1 14.6 4 16.6 4 20 4 22.4 7.3 21 10.8 19 15.6 12 20 12 20Z"/>'),
    bag: sv('<path d="M5 8h14l-1.2 12.2a1 1 0 0 1-1 .8H7.2a1 1 0 0 1-1-.8Z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/>'),
    menu: sv('<path d="M4 7h16M4 12h10M4 17h16"/>'),
    close: sv('<path d="M6 6l12 12M18 6 6 18"/>'),
    arrow: sv('<path d="M5 12h14M13 6l6 6-6 6"/>'),
    left: sv('<path d="M15 6l-6 6 6 6"/>'),
    right: sv('<path d="M9 6l6 6-6 6"/>'),
    chev: sv('<path d="M6 9l6 6 6-6"/>', 2.5),
    truck: sv('<path d="M3 6h11v10H3zM14 10h4l3 3v3h-7"/><circle cx="7" cy="18" r="2"/><circle cx="17" cy="18" r="2"/>'),
    gift: sv('<rect x="3" y="9" width="18" height="12" rx="1"/><path d="M12 9v12M3 13h18M12 9C10 4 6 5 7 8c.5 1 3 1 5 1Zm0 0c2-5 6-4 5-1-.5 1-3 1-5 1Z"/>'),
    pen: sv('<path d="M4 20l4-1 11-11-3-3L5 16Z"/><path d="M14 6l3 3"/>'),
    hand: sv('<path d="M7 11V6a1.5 1.5 0 0 1 3 0v5M10 10V4.5a1.5 1.5 0 0 1 3 0V10M13 10V5.5a1.5 1.5 0 0 1 3 0V12M16 9.5a1.5 1.5 0 0 1 3 0V14a7 7 0 0 1-7 7h-1a6 6 0 0 1-5-2.7L3.5 15a1.5 1.5 0 0 1 2.5-1.7L7 15"/>'),
    spark: sv('<path d="M12 3c.6 4.6 2.4 6.4 7 7-4.6.6-6.4 2.4-7 7-.6-4.6-2.4-6.4-7-7 4.6-.6 6.4-2.4 7-7Z"/>'),
    refresh: sv('<path d="M20 11a8 8 0 0 0-14.6-4.5L4 8M4 4v4h4M4 13a8 8 0 0 0 14.6 4.5L20 16M20 20v-4h-4"/>'),
    shield: sv('<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6Z"/><path d="m9 12 2 2 4-4"/>'),
    chat: sv('<path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12Z"/>'),
    compass: sv('<circle cx="12" cy="12" r="9"/><path d="m15.5 8.5-2 5-5 2 2-5Z"/>'),
    help: sv('<circle cx="12" cy="12" r="9"/><path d="M9.5 9a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .9-1 1.5V14M12 17h.01"/>'),
    mail: sv('<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>'),
    ig: sv('<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".6" fill="currentColor"/>'),
    tiktok: sv('<path d="M14 3v11.5a3.5 3.5 0 1 1-3.5-3.5M14 3c.5 3 2.5 5 5.5 5"/>'),
    pin: sv('<circle cx="12" cy="12" r="9"/><path d="M11 8c3-1 6 1 5 4s-4 3-5 2m.5-4L9 21"/>'),
    wa: `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.5-.3Z"/></svg>`
  };
  AR.I = I;

  /* ---------- state ---------- */
  let cart = store.get("ar_cart_v1", []);
  let favs = store.get("ar_fav_v1", []);
  let gift = store.get("ar_gift_v1", { on: false, msg: "" });
  const saveCart = () => { store.set("ar_cart_v1", cart); updateCounts(); renderCart(); };
  const saveFav = () => { store.set("ar_fav_v1", favs); updateCounts(); };

  /* ---------- shell ---------- */
  function logoHTML(light) {
    return `<a href="index.html" class="logo" aria-label="Açık Rota ana sayfa">${AR.bagIcon(light ? 44 : 40)}<span><span class="logo-word">Açık <i>Rota</i></span><small>Düşündüğün karşında</small></span></a>`;
  }
  function shell() {
    const ann = [
      `${fmt(C.freeShip).replace(",00", "")} üzeri <b>kargo bedava</b> ✦ kapına kadar`,
      `Her siparişe <b>el yazısı not</b> bizden`,
      `Kişiye özel ürünler <b>3 iş gününde</b> kargoda`,
      `Hediye paketi <b>ücretsiz</b> — sen sadece notu yaz`
    ];
    const hdr = $("#site-header");
    if (hdr) hdr.outerHTML = `
      <a class="skip" href="#main">İçeriğe geç</a>
      <div class="announce"><div class="wrap"><div class="announce-track">${ann.map((a, i) => `<span class="${i ? "" : "on"}">${a}</span>`).join("")}</div></div></div>
      <header class="hdr" id="hdr">
        <div class="wrap hdr-in">
          <div style="display:flex;align-items:center;gap:6px">
            <button class="icon-btn burger" data-open="mnav" aria-label="Menü">${I.menu}</button>
            ${logoHTML()}
          </div>
          <nav class="nav" aria-label="Ana menü">
            <button aria-expanded="false" aria-controls="mega" id="megaBtn">Kategoriler ${I.chev.replace("<svg", '<svg class="chev"')}</button>
            <a href="kategori.html?k=yeni">Yeni Gelenler</a>
            <a href="kategori.html?k=cok-satan">Çok Satanlar</a>
            <a href="kategori.html?k=hediye-bahane">Hediye Bahane</a>
            <a href="kategori.html?k=sana-ozel" class="hot">Sana Özel ✦</a>
          </nav>
          <div class="hdr-actions">
            <button class="icon-btn" data-open="search" aria-label="Ara">${I.search}</button>
            <a class="icon-btn" href="kategori.html?k=favoriler" aria-label="Favoriler">${I.heart}<span class="count" id="favCount">0</span></a>
            <button class="icon-btn" data-open="cart" aria-label="Sepet">${I.bag}<span class="count" id="cartCount">0</span></button>
          </div>
        </div>
        <div class="mega" id="mega" role="region" aria-label="Kategoriler">
          <div class="wrap mega-in">
            <div class="mega-grid">${AR.categories.map(c => `
              <a class="mega-item" href="kategori.html?k=${c.slug}">
                <div class="thumb bg-${c.bg}">${AR.art(c.kind, c.main)}</div>
                <span class="no">durak ${c.no}</span><b>${c.name}</b><small>${c.desc}</small>
              </a>`).join("")}</div>
            <div class="mega-promo">
              <div><span class="hand" style="color:var(--gold);font-size:1.3rem">kararsız mısın?</span>
              <h4>Bırak <em>pusula</em> seçsin.</h4></div>
              <a class="btn btn-gold btn-sm" href="index.html#pusula" style="align-self:flex-start;position:relative;z-index:2">Pusulayı çevir ${I.arrow}</a>
              ${AR.art("giftbox", "#007B9E").replace("<svg", '<svg class="deco"')}
            </div>
          </div>
        </div>
      </header>`;

    const ftr = $("#site-footer");
    if (ftr) ftr.outerHTML = `
      <footer class="ftr">
        <div class="ftr-big" aria-hidden="true">Açık <i>Rota</i></div>
        <div class="wrap">
          <div class="ftr-in">
            <div>
              ${logoHTML(true)}
              <p>Takıdan ev objesine, kişiye özelden “aklımda yoktu ama aldım”a kadar… Eşsiz bir ıvır zıvır mağazası. Düşündüğün karşında.</p>
              <div class="socials">
                <a href="https://instagram.com/${C.instagram}" target="_blank" rel="noopener" aria-label="Instagram">${I.ig}</a>
                <a href="#" aria-label="TikTok">${I.tiktok}</a>
                <a href="#" aria-label="Pinterest">${I.pin}</a>
                <a href="https://wa.me/${C.whatsapp}" target="_blank" rel="noopener" aria-label="WhatsApp">${I.wa}</a>
              </div>
            </div>
            <div><h5>Duraklar</h5><ul>${AR.categories.slice(0, 6).map(c => `<li><a class="link-u" href="kategori.html?k=${c.slug}">${c.name}</a></li>`).join("")}<li><a class="link-u" href="kategori.html?k=tumu">Tüm ürünler →</a></li></ul></div>
            <div><h5>Açık Rota</h5><ul>
              <li><a class="link-u" href="bilgi.html#hikayemiz">Hikayemiz</a></li>
              <li><a class="link-u" href="kategori.html?k=sana-ozel">Kişiye özel sipariş</a></li>
              <li><a class="link-u" href="bilgi.html#sss">Sıkça sorulanlar</a></li>
              <li><a class="link-u" href="bilgi.html#iletisim">İletişim</a></li>
            </ul></div>
            <div><h5>Yardım</h5><ul>
              <li><a class="link-u" href="bilgi.html#kargo">Kargo & teslimat</a></li>
              <li><a class="link-u" href="bilgi.html#iade">İade & değişim</a></li>
              <li><a class="link-u" href="bilgi.html#kvkk">KVKK & gizlilik</a></li>
              <li><a class="link-u" href="mailto:${C.email}">${C.email}</a></li>
            </ul></div>
          </div>
          <div class="ftr-bottom">
            <span>© ${new Date().getFullYear()} Açık Rota. Sevgiyle, elde yapıldı.</span>
            <div class="pay"><span>VISA</span><span>MASTERCARD</span><span>TROY</span><span>HAVALE</span></div>
          </div>
        </div>
      </footer>`;

    document.body.insertAdjacentHTML("beforeend", `
      <div class="scrim" id="scrim"></div>
      <aside class="drawer" id="cart" aria-label="Sepet" aria-hidden="true">
        <div class="drawer-head"><h3>Sepetin <small id="cartItemsTxt"></small></h3><button class="icon-btn" data-close aria-label="Kapat">${I.close}</button></div>
        <div class="drawer-body" id="cartBody"></div>
        <div class="drawer-foot" id="cartFoot"></div>
      </aside>
      <aside class="drawer left" id="mnav" aria-label="Menü" aria-hidden="true">
        <div class="drawer-head">${logoHTML()}<button class="icon-btn" data-close aria-label="Kapat">${I.close}</button></div>
        <div class="drawer-body m-nav">
          <a href="kategori.html?k=yeni"><span class="mini bg-sky">${AR.art("beads", "#007B9E")}</span><span>Yeni Gelenler<small>Rafa yeni gelenler</small></span></a>
          <a href="kategori.html?k=cok-satan"><span class="mini bg-butter">${AR.art("smiley", "#65052B")}</span><span>Çok Satanlar<small>Herkes bunu aldı</small></span></a>
          ${AR.categories.map(c => `<a href="kategori.html?k=${c.slug}"><span class="mini bg-${c.bg}">${AR.art(c.kind, c.main)}</span><span>${c.name}<small>${c.desc}</small></span></a>`).join("")}
          <a href="bilgi.html"><span class="mini bg-rose">${AR.art("giftbox", "#65052B")}</span><span>Yardım & SSS<small>Kargo, iade, iletişim</small></span></a>
        </div>
      </aside>
      <div class="search" id="search" aria-hidden="true" role="dialog" aria-label="Ürün ara">
        <div class="wrap search-in">
          <div class="search-bar">${I.search}<input id="q" type="search" placeholder="Ne arıyorsun? kolye, taç, hediye…" autocomplete="off"><button class="icon-btn" data-close aria-label="Kapat">${I.close}</button></div>
          <div class="search-tags">${["kolye", "küpe", "taç", "telefon askısı", "hediye kutusu", "isim", "mum", "boncuk", "kiraz"].map(t => `<button class="chip" data-q="${t}">${t}</button>`).join("")}</div>
          <div class="search-results" id="sres"></div>
        </div>
      </div>
      <div class="toast" id="toast" role="status" aria-live="polite"></div>
      <a class="wa" href="https://wa.me/${C.whatsapp}?text=${encodeURIComponent("Merhaba Açık Rota! Bir sorum var 🙂")}" target="_blank" rel="noopener" aria-label="WhatsApp'tan yaz">${I.wa}</a>
    `);

    // announce
    const ann_s = $$(".announce-track span"); let ai = 0;
    if (ann_s.length > 1) setInterval(() => {
      ann_s[ai].classList.replace("on", "out");
      const prev = ann_s[ai]; setTimeout(() => prev.classList.remove("out"), 700);
      ai = (ai + 1) % ann_s.length; ann_s[ai].classList.add("on");
    }, 3800);

    // header scroll
    const H = $("#hdr");
    const onScroll = () => H && H.classList.toggle("scrolled", scrollY > 10);
    addEventListener("scroll", onScroll, { passive: true }); onScroll();

    // mega
    const mb = $("#megaBtn"), mega = $("#mega");
    if (mb) {
      let t;
      const open = v => { mb.setAttribute("aria-expanded", v); mega.classList.toggle("open", v); };
      mb.addEventListener("click", () => open(mb.getAttribute("aria-expanded") !== "true"));
      [mb, mega].forEach(el => {
        el.addEventListener("mouseenter", () => { clearTimeout(t); if (matchMedia("(hover:hover)").matches) open(true); });
        el.addEventListener("mouseleave", () => { t = setTimeout(() => open(false), 180); });
      });
      document.addEventListener("keydown", e => e.key === "Escape" && open(false));
    }
  }

  /* ---------- overlays ---------- */
  let current = null;
  function openPanel(id) {
    closePanel();
    const el = document.getElementById(id); if (!el) return;
    el.classList.add("open"); el.setAttribute("aria-hidden", "false");
    $("#scrim").classList.add("open"); document.body.classList.add("lock"); current = el;
    if (id === "search") setTimeout(() => $("#q").focus(), 300), runSearch($("#q").value);
    if (id === "cart") renderCart();
  }
  function closePanel() {
    if (!current) return;
    current.classList.remove("open"); current.setAttribute("aria-hidden", "true");
    $("#scrim").classList.remove("open"); document.body.classList.remove("lock"); current = null;
  }

  /* ---------- toast ---------- */
  let tt;
  function toast(html, p, action) {
    const t = $("#toast");
    t.innerHTML = (p ? `<span class="mini bg-${p.bg}">${AR.art(p.kind, p.main)}</span>` : "") + `<span>${html}</span>` + (action ? `<button data-open="cart">Sepete git</button>` : "");
    t.classList.add("show"); clearTimeout(tt); tt = setTimeout(() => t.classList.remove("show"), 3200);
  }

  /* ---------- cart ---------- */
  function addToCart(id, qty = 1, variant = "", text = "") {
    const p = prod(id); if (!p) return;
    const key = [id, variant, text].join("|");
    const it = cart.find(i => i.key === key);
    if (it) it.qty += qty; else cart.push({ key, id, qty, variant, text });
    saveCart();
    const cc = $("#cartCount"); cc.classList.remove("bump"); void cc.offsetWidth; cc.classList.add("bump");
    toast(`<b>${esc(p.name)}</b> sepette!`, p, true);
  }
  function totals() {
    const sub = cart.reduce((s, i) => s + (prod(i.id)?.price || 0) * i.qty, 0);
    const ship = sub === 0 || sub >= C.freeShip ? 0 : C.shipFee;
    const wrapFee = gift.on ? C.giftWrap : 0;
    return { sub, ship, wrapFee, total: sub + ship + wrapFee, count: cart.reduce((s, i) => s + i.qty, 0) };
  }
  function updateCounts() {
    const t = totals();
    const cc = $("#cartCount"), fc = $("#favCount");
    if (cc) { cc.textContent = t.count; cc.classList.toggle("show", t.count > 0); }
    if (fc) { fc.textContent = favs.length; fc.classList.toggle("show", favs.length > 0); }
    $$("[data-fav]").forEach(b => { const on = favs.includes(b.dataset.fav); b.classList.toggle("on", on); b.setAttribute("aria-pressed", on); });
  }
  function renderCart() {
    const body = $("#cartBody"), foot = $("#cartFoot"); if (!body) return;
    cart = cart.filter(i => prod(i.id));
    const t = totals();
    $("#cartItemsTxt").textContent = t.count ? `(${t.count} ürün)` : "";
    if (!cart.length) {
      body.innerHTML = `<div class="empty">${AR.art("bagcharm", "#65052B")}<h4>Sepetin bomboş</h4><p>Ama rotada 40'tan fazla ıvır zıvır seni bekliyor.</p><a href="kategori.html?k=tumu" class="btn">Keşfe çık ${I.arrow}</a></div>`;
      foot.innerHTML = ""; foot.style.display = "none"; return;
    }
    foot.style.display = "";
    const left = Math.max(0, C.freeShip - t.sub), pct = Math.min(100, (t.sub / C.freeShip) * 100);
    body.innerHTML = `<div class="ship-bar">${left > 0 ? `Kargonun bedava olmasına <b>${fmt(left)}</b> kaldı 🚚` : `<b>Tebrikler!</b> Kargon bizden 🎉`}<div class="bar"><i style="width:${pct}%"></i></div></div>` +
      cart.map(i => {
        const p = prod(i.id);
        return `<div class="line-item">
          <a href="urun.html?id=${p.id}" class="mini bg-${p.bg}">${AR.art(p.kind, p.main, i.text)}</a>
          <div><b>${esc(p.name)}</b>${i.variant ? `<small>${esc(i.variant)}</small>` : ""}${i.text ? `<span class="hand">“${esc(i.text)}”</span>` : ""}
            <div class="qty"><button data-q-dec="${esc(i.key)}" aria-label="Azalt">−</button><span>${i.qty}</span><button data-q-inc="${esc(i.key)}" aria-label="Arttır">+</button></div></div>
          <div class="li-right"><b>${fmt(p.price * i.qty)}</b><button class="rm" data-rm="${esc(i.key)}">Kaldır</button></div>
        </div>`;
      }).join("");
    foot.innerHTML = `
      <label class="wrap-opt"><input type="checkbox" id="giftOn" ${gift.on ? "checked" : ""}> <span>🎁 <b>Hediye paketi</b> olsun ${C.giftWrap ? `(+${fmt(C.giftWrap)})` : "— ücretsiz"}</span></label>
      <textarea class="gift-msg ${gift.on ? "show" : ""}" id="giftMsg" rows="2" maxlength="160" placeholder="Nota ne yazalım? (el yazısıyla yazacağız)">${esc(gift.msg)}</textarea>
      <div class="sum"><span>Ara toplam</span><span>${fmt(t.sub)}</span></div>
      <div class="sum"><span>Kargo</span><span>${t.ship ? fmt(t.ship) : "Bedava"}</span></div>
      <div class="sum total"><span>Toplam</span><span>${fmt(t.total)}</span></div>
      <button class="btn btn-block" id="checkout">${I.wa} Siparişi WhatsApp'tan tamamla</button>
      <p class="muted" style="font-size:.78rem;text-align:center;margin-top:10px">Sepetin hazır mesaj olarak gelir, ödeme ve adresi oradan konuşuruz.</p>`;
  }
  function checkout() {
    const t = totals();
    let m = `Merhaba Açık Rota! 💛 Sipariş vermek istiyorum:\n\n`;
    cart.forEach(i => {
      const p = prod(i.id);
      m += `• ${i.qty} x ${p.name}${i.variant ? ` (${i.variant})` : ""}${i.text ? ` — Yazı: "${i.text}"` : ""} = ${fmt(p.price * i.qty)}\n`;
    });
    m += `\nAra toplam: ${fmt(t.sub)}\nKargo: ${t.ship ? fmt(t.ship) : "Bedava"}\nToplam: ${fmt(t.total)}\n`;
    if (gift.on) m += `\n🎁 Hediye paketi: Evet${gift.msg ? `\nNot: "${gift.msg}"` : ""}\n`;
    window.open(`https://wa.me/${C.whatsapp}?text=${encodeURIComponent(m)}`, "_blank", "noopener");
  }

  /* ---------- product card ---------- */
  function badgesHTML(p) {
    let b = "";
    if (p.badge === "yeni") b += `<span class="badge yeni">Yeni</span>`;
    if (p.badge === "cok") b += `<span class="badge cok">Çok satan</span>`;
    if (p.old) b += `<span class="badge ind">-%${Math.round((1 - p.price / p.old) * 100)}</span>`;
    if (p.stock && p.stock <= 2) b += `<span class="badge son">Son ${p.stock} tane!</span>`;
    if (p.personal) b += `<span class="badge">✎ Kişiye özel</span>`;
    return b;
  }
  function media(p, text) {
    return p.img ? `<img class="photo" src="${esc(p.img)}" alt="${esc(p.name)}" loading="lazy">` : `<div class="pic">${AR.art(p.kind, p.main, text)}</div>`;
  }
  function card(p) {
    const c = catOf(p.cat);
    const btn = p.personal
      ? `<a class="btn btn-petrol btn-sm" href="urun.html?id=${p.id}">${I.pen} Kişiselleştir</a>`
      : `<button class="btn btn-sm" data-add="${p.id}">${I.bag} Sepete at</button>`;
    return `<article class="card">
      <div class="card-media bg-${p.bg}">
        <div class="badges">${badgesHTML(p)}</div>
        <button class="fav" data-fav="${p.id}" aria-label="Favorilere ekle">${I.heart}</button>
        ${media(p)}
        <div class="quick">${btn}</div>
      </div>
      <div class="card-info">
        <span class="card-cat">${c ? c.name : ""}</span>
        <h3 class="card-title"><a href="urun.html?id=${p.id}">${esc(p.name)}</a></h3>
        <div class="price">${fmt(p.price)}${p.old ? `<s>${fmt(p.old)}</s>` : ""}</div>
        ${p.variants ? `<span class="card-meta">+${p.variants.length} seçenek</span>` : ""}
      </div>
    </article>`;
  }
  AR.card = card;

  /* ---------- search ---------- */
  function runSearch(q) {
    const box = $("#sres"); if (!box) return;
    const n = norm(q.trim());
    let list = n ? AR.products.filter(p => norm(p.name + " " + p.desc + " " + catOf(p.cat).name).includes(n)) : AR.products.filter(p => p.badge === "cok");
    box.innerHTML = list.length
      ? list.slice(0, 10).map(card).join("")
      : `<div class="no-res">${AR.art("disco", "#E8B54B")}<p><b>“${esc(q)}”</b> için bir şey bulamadık. Ama pusula bulur: <a class="link-u" style="color:var(--petrol)" href="index.html#pusula">çevir bakalım →</a></p></div>`;
    if (n && list.length > 10) box.insertAdjacentHTML("beforeend", `<a class="btn btn-ghost" style="grid-column:1/-1;justify-self:center" href="kategori.html?q=${encodeURIComponent(q)}">Tüm ${list.length} sonucu gör</a>`);
    updateCounts();
  }

  /* ---------- global events ---------- */
  function events() {
    document.addEventListener("click", e => {
      const t = e.target.closest("button, a, label");
      if (e.target.id === "scrim") return closePanel();
      if (!t) return;
      if (t.dataset.open) { e.preventDefault(); openPanel(t.dataset.open); return; }
      if (t.hasAttribute("data-close")) return closePanel();
      if (t.dataset.add) { e.preventDefault(); addToCart(t.dataset.add); return; }
      if (t.dataset.fav) {
        e.preventDefault();
        const id = t.dataset.fav, p = prod(id);
        favs = favs.includes(id) ? favs.filter(f => f !== id) : [...favs, id];
        saveFav();
        toast(favs.includes(id) ? `<b>${esc(p.name)}</b> favorilerde ♥` : `Favorilerden çıkarıldı`, favs.includes(id) ? p : null);
        return;
      }
      if (t.dataset.qInc || t.dataset.qDec) {
        const it = cart.find(i => i.key === (t.dataset.qInc || t.dataset.qDec));
        if (it) { it.qty += t.dataset.qInc ? 1 : -1; if (it.qty < 1) cart = cart.filter(i => i !== it); saveCart(); }
        return;
      }
      if (t.dataset.rm) { cart = cart.filter(i => i.key !== t.dataset.rm); saveCart(); return; }
      if (t.id === "checkout") return checkout();
      if (t.dataset.q !== undefined && t.closest(".search")) { $("#q").value = t.dataset.q; runSearch(t.dataset.q); return; }
    });
    document.addEventListener("change", e => {
      if (e.target.id === "giftOn") { gift.on = e.target.checked; store.set("ar_gift_v1", gift); renderCart(); }
    });
    document.addEventListener("input", e => {
      if (e.target.id === "giftMsg") { gift.msg = e.target.value; store.set("ar_gift_v1", gift); }
      if (e.target.id === "q") runSearch(e.target.value);
    });
    document.addEventListener("keydown", e => {
      if (e.key === "Escape") closePanel();
      if (e.key === "Enter" && e.target.id === "q" && e.target.value.trim()) location.href = "kategori.html?q=" + encodeURIComponent(e.target.value.trim());
      if (e.key === "/" && !/input|textarea/i.test(document.activeElement.tagName)) { e.preventDefault(); openPanel("search"); }
    });
  }

  /* ---------- reveal ---------- */
  function reveal() {
    const io = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } }), { threshold: .12, rootMargin: "0px 0px -40px 0px" });
    $$(".rv").forEach(el => io.observe(el));
    const co = new IntersectionObserver(es => es.forEach(en => {
      if (!en.isIntersecting) return; co.unobserve(en.target);
      const el = en.target, end = +el.dataset.count, pre = el.dataset.pre || "", suf = el.dataset.suf || "", t0 = performance.now();
      const step = now => { const k = Math.min(1, (now - t0) / 1400), v = Math.round(end * (1 - Math.pow(1 - k, 3))); el.textContent = pre + v + suf; if (k < 1) requestAnimationFrame(step); };
      requestAnimationFrame(step);
    }), { threshold: .6 });
    $$("[data-count]").forEach(el => co.observe(el));
  }

  /* ---------- rail ---------- */
  function rail(root) {
    const r = $(".rail", root), bar = $(".rail-progress i", root);
    $$("[data-rail]", root).forEach(b => b.addEventListener("click", () => r.scrollBy({ left: (b.dataset.rail === "next" ? 1 : -1) * r.clientWidth * .8, behavior: "smooth" })));
    const up = () => { const max = r.scrollWidth - r.clientWidth; const vis = r.clientWidth / r.scrollWidth; bar.style.width = vis * 100 + "%"; bar.style.transform = `translateX(${max ? (r.scrollLeft / max) * (1 / vis - 1) * 100 : 0}%)`; };
    r.addEventListener("scroll", up, { passive: true }); addEventListener("resize", up); up();
  }

  /* =========================================================
     HOME
     ========================================================= */
  function home() {
    // rotator
    const rot = $(".rotator");
    if (rot) {
      const s = $$("span", rot); let i = 0;
      const fit = () => { s.forEach(x => x.style.width = "auto"); rot.style.width = s[i].offsetWidth + "px"; };
      s.forEach(x => x.style.justifySelf = "start"); fit(); addEventListener("resize", fit);
      document.fonts && document.fonts.ready.then(fit);
      setInterval(() => { s[i].classList.replace("on", "out"); const pv = s[i]; setTimeout(() => pv.classList.remove("out"), 600); i = (i + 1) % s.length; s[i].classList.add("on"); rot.style.width = s[i].offsetWidth + "px"; }, 2200);
    }
    // mosaic
    const picks = ["kralice-gelin-taci", "altin-kalp-kolye", "mantar-gece-lambasi", "kiraz-canta-susu", "renkli-boncuk-aski", "surpriz-hediye-kutusu"];
    const mo = $("#mosaic");
    if (mo) mo.innerHTML = picks.map((id, i) => { const p = prod(id); return `<a class="tile t${i + 1} bg-${p.bg}" href="urun.html?id=${p.id}" aria-label="${esc(p.name)}">${AR.art(p.kind, p.main)}<span class="tag">${esc(p.name)} · ${fmt(p.price)}</span></a>`; }).join("") +
      `<a class="tile t7 bg-petrol" href="#duraklar"><b>10 durak,<br><em>tek rota.</em></b>${AR.art("bagcharm", "#65052B")}</a>`;

    // route
    const rg = $("#route");
    if (rg) rg.innerHTML = AR.categories.map((c, i) => `
      <a class="stop rv rv-d${(i % 5)}" href="kategori.html?k=${c.slug}">
        <span class="pin">DURAK ${c.no}</span>
        <div class="art bg-${c.bg}">${AR.art(c.kind, c.main)}</div>
        <h3>${c.name}</h3><p>${c.desc}</p>
        <span class="go">Rotaya gir ${I.arrow}</span>
      </a>`).join("");

    // rails
    const newL = AR.products.filter(p => p.badge === "yeni").concat(AR.products.filter(p => p.stock && !p.badge));
    const nr = $("#railNew .rail"); if (nr) { nr.innerHTML = newL.map(card).join(""); rail($("#railNew")); }
    const best = $("#best"); if (best) best.innerHTML = AR.products.filter(p => p.badge === "cok").slice(0, 8).map(card).join("");

    // look hotspots
    const look = [["saten-fiyonk-toka", 22, 24], ["altin-kalp-kolye", 74, 30], ["damla-kupe", 30, 76], ["kralice-gelin-taci", 70, 72]];
    const lm = $("#lookMedia");
    if (lm) {
      lm.insertAdjacentHTML("beforeend", look.map(([id, x, y]) => { const p = prod(id); return `<div class="hotspot" style="left:${x}%;top:${y}%"><button aria-label="${esc(p.name)}">+</button><a class="pop" href="urun.html?id=${p.id}"><span class="mini bg-${p.bg}">${AR.art(p.kind, p.main)}</span><span><b>${esc(p.name)}</b><span>${fmt(p.price)}</span></span></a></div>`; }).join(""));
      $$(".hotspot>button", lm).forEach(b => b.addEventListener("click", () => { const h = b.parentElement; const o = h.classList.contains("open"); $$(".hotspot", lm).forEach(x => x.classList.remove("open")); if (!o) h.classList.add("open"); }));
    }
    const ll = $("#lookList");
    if (ll) ll.innerHTML = AR.products.filter(p => p.cat === "bas-taci").slice(0, 3).map(p => `<a href="urun.html?id=${p.id}"><span class="mini bg-${p.bg}">${AR.art(p.kind, p.main)}</span><span><b>${esc(p.name)}</b><span>${fmt(p.price)}</span></span></a>`).join("");

    // compass
    compass();

    // insta
    const ig = $("#insta");
    if (ig) ig.innerHTML = ["isim-kolye", "dalgali-vazo", "disko-topu-magnet", "inci-telefon-askisi", "boncuk-kavanoz-seti", "sevgi-kutusu"].map(id => { const p = prod(id); return `<a class="bg-${p.bg}" href="https://instagram.com/${C.instagram}" target="_blank" rel="noopener" aria-label="Instagram'da gör">${AR.art(p.kind, p.main).replace("<svg", '<svg class="pic"')}${I.ig.replace("<svg", '<svg class="ig"')}</a>`; }).join("");

    // newsletter
    const nf = $("#newsForm");
    if (nf) nf.addEventListener("submit", e => { e.preventDefault(); nf.reset(); toast("Listedesin! İlk mail komik olacak, söz. 💌"); });
  }

  function compass() {
    const el = $("#compass"); if (!el) return;
    const n = AR.categories.length, step = 360 / n;
    $(".labels", el).innerHTML = AR.categories.map((c, i) => `<span style="transform:rotate(${i * step}deg) translateY(calc(var(--rad) * -1)) rotate(${-i * step}deg)">${c.name}</span>`).join("");
    let ticks = ""; for (let i = 0; i < 60; i++) ticks += `<line x1="100" y1="6" x2="100" y2="${i % 6 === 0 ? 14 : 10}" stroke="${i % 6 === 0 ? "#65052B" : "#B8862A"}" stroke-width="${i % 6 === 0 ? 1.6 : .8}" transform="rotate(${i * 6} 100 100)"/>`;
    $(".ticks", el).innerHTML = `<svg viewBox="0 0 200 200" style="position:absolute;inset:0">${ticks}</svg>`;
    let angle = 0, busy = false;
    const btn = $("#spin"), out = $("#compassResult");
    btn.addEventListener("click", () => {
      if (busy) return; busy = true; btn.disabled = true;
      const idx = Math.floor(Math.random() * n);
      const target = idx * step;
      angle += 1440 + ((target - (angle % 360)) + 360) % 360;
      $(".needle", el).style.transform = `rotate(${angle}deg)`;
      out.innerHTML = `<p class="hand" style="color:var(--petrol);font-size:1.4rem;text-align:center">rota hesaplanıyor…</p>`;
      setTimeout(() => {
        const c = AR.categories[idx], list = AR.products.filter(p => p.cat === c.slug), p = list[Math.floor(Math.random() * list.length)];
        out.innerHTML = `<div class="result-card"><a class="mini bg-${p.bg}" href="urun.html?id=${p.id}">${AR.art(p.kind, p.main)}</a>
          <div style="flex:1"><span class="hand">Pusula dedi ki: ${c.name}</span><b>${esc(p.name)}</b><span class="price">${fmt(p.price)}</span></div>
          ${p.personal ? `<a class="btn btn-sm btn-petrol" href="urun.html?id=${p.id}">${I.pen}</a>` : `<button class="btn btn-sm" data-add="${p.id}" aria-label="Sepete at">${I.bag}</button>`}</div>`;
        busy = false; btn.disabled = false; btn.innerHTML = `${I.refresh} Bir daha çevir`;
      }, 3250);
    });
  }

  /* =========================================================
     CATEGORY
     ========================================================= */
  function category() {
    const k = qs("k") || "tumu", q = qs("q");
    const c = catOf(k);
    const special = {
      tumu: { name: "Tüm Rota", desc: "Bütün duraklar, tek sayfada.", kind: "beads", bg: "butter", main: "#65052B", no: "40+ ürün" },
      yeni: { name: "Yeni Gelenler", desc: "Rafa daha dün geldiler. Sıcak sıcak.", kind: "necklace", bg: "sky", main: "#65052B", no: "taze taze" },
      "cok-satan": { name: "Çok Satanlar", desc: "Herkes bunu aldı. Bir bildikleri var.", kind: "smiley", bg: "gold", main: "#65052B", no: "en sevilenler" },
      favoriler: { name: "Favorilerin", desc: "Kalbini çalanlar burada birikiyor.", kind: "custom", bg: "rose", main: "#65052B", no: "♥ senin listen" }
    };
    let info = c || special[k] || special.tumu;
    if (q) info = { name: `“${q}”`, desc: "Arama sonuçların.", kind: "disco", bg: "bordo", main: "#E8B54B", no: "aradığın" };
    document.title = `${q ? "Arama: " + q : info.name} — Açık Rota`;

    const dark = ["bordo", "petrol"].includes(info.bg);
    $("#catHero").innerHTML = `
      <nav class="crumbs" aria-label="Konum"><a href="index.html">Ana sayfa</a><span>/</span><a href="kategori.html?k=tumu">Rota</a><span>/</span><b>${esc(info.name)}</b></nav>
      <div class="cat-banner bg-${info.bg} ${dark ? "dark" : "light"}">
        <div class="copy"><span class="no">${c ? "durak " + c.no : esc(info.no)}</span><h1 class="h-display">${esc(info.name)}</h1><p>${esc(c ? c.line : info.desc)}</p></div>
        <div class="art">${AR.art(info.kind, info.main)}</div>
      </div>
      <div class="cat-nav">${[["tumu", "Hepsi"], ["yeni", "Yeni"], ["cok-satan", "Çok satan"]].concat(AR.categories.map(x => [x.slug, x.name])).map(([s, n]) => `<a class="chip ${s === k && !q ? "on" : ""}" href="kategori.html?k=${s}">${n}</a>`).join("")}</div>`;

    let base;
    if (q) { const n = norm(q); base = AR.products.filter(p => norm(p.name + " " + p.desc + " " + catOf(p.cat).name).includes(n)); }
    else if (c) base = AR.products.filter(p => p.cat === k);
    else if (k === "yeni") base = AR.products.filter(p => p.badge === "yeni");
    else if (k === "cok-satan") base = AR.products.filter(p => p.badge === "cok");
    else if (k === "favoriler") base = AR.products.filter(p => favs.includes(p.id));
    else base = AR.products.slice();

    const state = { price: "all", sort: "rec", personal: false };
    const tb = $("#toolbar");
    tb.innerHTML = `<div class="left"><span class="count-txt" id="cnt"></span>
        ${[["all", "Tüm fiyatlar"], ["lt200", "₺200 altı"], ["200-500", "₺200–500"], ["gt500", "₺500 üzeri"]].map(([v, l]) => `<button class="chip ${v === "all" ? "on" : ""}" data-price="${v}">${l}</button>`).join("")}
        <button class="chip" data-pers>✎ Kişiye özel</button></div>
      <select class="select" id="sort" aria-label="Sırala"><option value="rec">Önerilen</option><option value="asc">Fiyat: artan</option><option value="desc">Fiyat: azalan</option><option value="az">A → Z</option></select>`;
    const draw = () => {
      let l = base.filter(p => state.price === "all" || (state.price === "lt200" ? p.price < 200 : state.price === "gt500" ? p.price > 500 : p.price >= 200 && p.price <= 500));
      if (state.personal) l = l.filter(p => p.personal);
      if (state.sort === "asc") l.sort((a, b) => a.price - b.price);
      if (state.sort === "desc") l.sort((a, b) => b.price - a.price);
      if (state.sort === "az") l.sort((a, b) => a.name.localeCompare(b.name, "tr"));
      $("#cnt").textContent = `${l.length} ürün`;
      $("#catGrid").innerHTML = l.length ? l.map(card).join("") :
        `<div class="no-res">${AR.art(k === "favoriler" ? "custom" : "disco", "#65052B")}<h3 class="h2" style="font-size:2rem;color:var(--bordo)">${k === "favoriler" ? "Henüz favori yok" : "Burada kimse yok…"}</h3><p class="muted" style="margin:10px 0 22px">${k === "favoriler" ? "Beğendiğin ürünlerdeki kalbe dokun, burada biriksin." : "Filtreleri biraz gevşetsek mi?"}</p><a class="btn" href="kategori.html?k=tumu">Tüm ürünler ${I.arrow}</a></div>`;
      updateCounts();
    };
    tb.addEventListener("click", e => {
      const b = e.target.closest("button"); if (!b) return;
      if (b.dataset.price) { state.price = b.dataset.price; $$("[data-price]", tb).forEach(x => x.classList.toggle("on", x === b)); }
      if (b.hasAttribute("data-pers")) { state.personal = !state.personal; b.classList.toggle("on", state.personal); }
      draw();
    });
    $("#sort").addEventListener("change", e => { state.sort = e.target.value; draw(); });
    draw();
  }

  /* =========================================================
     PRODUCT
     ========================================================= */
  function product() {
    const p = prod(qs("id")) || AR.products[0];
    const c = catOf(p.cat);
    document.title = `${p.name} — Açık Rota`;
    const bgs = [p.bg, p.bg === "cream" ? "rose" : "cream", ["bordo", "petrol"].includes(p.bg) ? "butter" : "sky"];
    let text = "", variant = p.variants ? p.variants[0] : "", qty = 1, view = 0;
    const lowStock = p.stock && p.stock <= 2;

    $("#pdp").innerHTML = `
      <div>
        <nav class="crumbs"><a href="index.html">Ana sayfa</a><span>/</span><a href="kategori.html?k=${c.slug}">${c.name}</a><span>/</span><b>${esc(p.name)}</b></nav>
        <div class="gallery">
          <div class="thumbs">${bgs.map((b, i) => `<button class="bg-${b} ${i ? "" : "on"}" data-view="${i}" aria-label="Görsel ${i + 1}">${AR.art(p.kind, p.main)}</button>`).join("")}</div>
          <div class="stage bg-${p.bg}" id="stage"><div class="badges">${badgesHTML(p)}</div><div class="pic" id="pic">${p.img ? `<img src="${esc(p.img)}" alt="${esc(p.name)}">` : AR.art(p.kind, p.main)}</div></div>
        </div>
      </div>
      <div class="pdp-info">
        <a class="card-cat" href="kategori.html?k=${c.slug}">durak ${c.no} · ${c.name}</a>
        <h1>${esc(p.name)}</h1>
        <div class="price">${fmt(p.price)}${p.old ? `<s>${fmt(p.old)}</s>` : ""}</div>
        <span class="stock ${lowStock ? "low" : ""}">${lowStock ? `Acele et, son ${p.stock} tane!` : "Stokta, 1–3 iş gününde kargoda"}</span>
        <p class="lead">${esc(p.desc)}</p>
        ${p.variants ? `<div class="opt-label">Seçenek <span id="vTxt">${esc(variant)}</span></div><div class="variants">${p.variants.map((v, i) => `<button class="chip ${i ? "" : "on"}" data-variant="${esc(v)}">${esc(v)}</button>`).join("")}</div>` : ""}
        ${p.personal ? `<div class="personal"><label for="ptext">Ne yazalım? <span>önizleme canlı ✦</span></label><input id="ptext" maxlength="12" placeholder="Örn: Elif" autocomplete="off"><small>En fazla 12 karakter. Türkçe karakterler sorun değil.</small></div>` : ""}
        <div class="buy-row" id="buyRow">
          <div class="qty lg"><button id="qDec" aria-label="Azalt">−</button><span id="qVal">1</span><button id="qInc" aria-label="Arttır">+</button></div>
          <button class="btn" id="addBtn">${I.bag} Sepete at — <span id="addPrice">${fmt(p.price)}</span></button>
          <button class="fav" data-fav="${p.id}" aria-label="Favorilere ekle">${I.heart}</button>
        </div>
        <div class="perks">
          <div>${I.truck}<b>Hızlı kargo</b><span class="muted">${fmt(C.freeShip).replace(",00", "")} üzeri bedava</span></div>
          <div>${I.gift}<b>Hediye paketi</b><span class="muted">Ücretsiz + el yazısı not</span></div>
          <div>${I.hand}<b>El emeği</b><span class="muted">Özenle hazırlanır</span></div>
        </div>
        <div class="acc">
          <details open><summary>Ürün detayı <i>+</i></summary><div class="acc-body">${esc(p.desc)} Her ürün el ile hazırlandığı için renk ve ölçülerde ufak farklılıklar olabilir; bu da onu senin yapan şey.</div></details>
          <details><summary>Kargo & teslimat <i>+</i></summary><div class="acc-body">Stoktaki ürünler 1–3 iş gününde, kişiye özel ürünler 3 iş gününde kargoya verilir. ${fmt(C.freeShip).replace(",00", "")} ve üzeri siparişlerde kargo bedava.</div></details>
          <details><summary>Bakım önerisi <i>+</i></summary><div class="acc-body">Takılarını parfüm ve suyla temastan uzak tut, kullanmadığında kutusunda sakla. Yumuşak, kuru bir bezle silmen yeterli.</div></details>
          <details><summary>İade & değişim <i>+</i></summary><div class="acc-body">Teslimattan itibaren 14 gün içinde iade edebilirsin. Kişiye özel üretilen ürünlerde, kusur dışında iade yapılamaz.</div></details>
        </div>
      </div>`;

    const pic = $("#pic"), stage = $("#stage");
    const redraw = () => { if (!p.img) pic.innerHTML = AR.art(p.kind, p.main, text); };
    $$("[data-view]").forEach(b => b.addEventListener("click", () => {
      view = +b.dataset.view; $$("[data-view]").forEach(x => x.classList.toggle("on", x === b));
      stage.className = `stage bg-${bgs[view]}`; pic.animate([{ opacity: 0, transform: "scale(.92)" }, { opacity: 1, transform: "none" }], { duration: 450, easing: "cubic-bezier(.2,.8,.2,1)" });
    }));
    $$("[data-variant]").forEach(b => b.addEventListener("click", () => { variant = b.dataset.variant; $$("[data-variant]").forEach(x => x.classList.toggle("on", x === b)); $("#vTxt").textContent = variant; }));
    const pt = $("#ptext"); if (pt) pt.addEventListener("input", () => { text = pt.value.trim(); redraw(); });
    const upQ = () => { $("#qVal").textContent = qty; $("#addPrice").textContent = fmt(p.price * qty); };
    $("#qDec").addEventListener("click", () => { qty = Math.max(1, qty - 1); upQ(); });
    $("#qInc").addEventListener("click", () => { qty = Math.min(20, qty + 1); upQ(); });
    const add = () => {
      if (p.personal && !text) { pt.focus(); pt.animate([{ transform: "translateX(0)" }, { transform: "translateX(-8px)" }, { transform: "translateX(8px)" }, { transform: "translateX(0)" }], { duration: 300 }); toast("Önce ne yazacağımızı söyle ✎"); return; }
      addToCart(p.id, qty, variant, text);
    };
    $("#addBtn").addEventListener("click", add);

    // sticky buy
    document.body.insertAdjacentHTML("beforeend", `<div class="sticky-buy" id="sticky"><div class="wrap"><span class="mini bg-${p.bg}">${AR.art(p.kind, p.main)}</span><div class="grow"><b>${esc(p.name)}</b><span class="price">${fmt(p.price)}</span></div><button class="btn btn-sm" id="stickyAdd">${I.bag} Sepete at</button></div></div>`);
    $("#stickyAdd").addEventListener("click", () => { if (p.personal && !text) { pt.scrollIntoView({ behavior: "smooth", block: "center" }); setTimeout(() => pt.focus(), 500); return; } add(); });
    new IntersectionObserver(([en]) => $("#sticky").classList.toggle("show", !en.isIntersecting && en.boundingClientRect.top < 0)).observe($("#buyRow"));

    // related
    const rel = AR.products.filter(x => x.cat === p.cat && x.id !== p.id).concat(AR.products.filter(x => x.cat !== p.cat && x.badge === "cok")).slice(0, 8);
    $("#related .rail").innerHTML = rel.map(card).join("");
    rail($("#related"));
  }

  /* ---------- boot ---------- */
  document.addEventListener("DOMContentLoaded", () => {
    shell(); events();
    $$('a[href^="https://wa.me/905000000000"]').forEach(a => a.href = a.href.replace("905000000000", C.whatsapp));
    $$('a[href="https://instagram.com/acikrota"]').forEach(a => { a.href = "https://instagram.com/" + C.instagram; if (a.textContent.trim() === "@acikrota") a.textContent = "@" + C.instagram; });
    const page = document.body.dataset.page;
    if (page === "home") home();
    if (page === "category") category();
    if (page === "product") product();
    updateCounts(); renderCart(); reveal();
  });
})();
