/* AÇIK ROTA — ürün çizimleri (gerçek fotoğraf gelene kadar) */
(function () {
  const G = "#E8B54B", GD = "#B8862A", CR = "#FFF8EF", BO = "#65052B", PE = "#007B9E";
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const star = (x, y, s, f = G, o = 1) => `<path d="M${x} ${y - s}Q${x} ${y} ${x + s} ${y}Q${x} ${y} ${x} ${y + s}Q${x} ${y} ${x - s} ${y}Q${x} ${y} ${x} ${y - s}Z" fill="${f}" opacity="${o}"/>`;
  const heart = (cx, cy, s, fill, stroke, sw = 3) =>
    `<path transform="translate(${cx} ${cy}) scale(${s})" d="M0 22C-28 4-32-18-17-23C-8-26 0-19 0-12C0-19 8-26 17-23C32-18 28 4 0 22Z" fill="${fill}" ${stroke ? `stroke="${stroke}" stroke-width="${sw / s}"` : ""} stroke-linejoin="round"/>`;
  const alt = m => (m.toUpperCase() === BO ? PE : BO);

  const K = {
    necklace: m => `
      <path d="M42 30C52 112 148 112 158 30" fill="none" stroke="${G}" stroke-width="4" stroke-linecap="round" stroke-dasharray=".5 8"/>
      <circle cx="100" cy="98" r="5" fill="none" stroke="${G}" stroke-width="3"/>
      ${heart(100, 128, 1.15, m, G, 3.5)}
      <circle cx="88" cy="118" r="3.5" fill="#fff" opacity=".7"/>`,
    earring: m => [68, 132].map((x, i) => `
      <path d="M${x - 8} 42c0-12 16-12 16 0v14" fill="none" stroke="${G}" stroke-width="3.5" stroke-linecap="round"/>
      <circle cx="${x + 8}" cy="62" r="4" fill="${G}"/>
      <line x1="${x + 8}" y1="66" x2="${x + 8}" y2="${86 + i * 6}" stroke="${G}" stroke-width="3"/>
      <path d="M${x + 8} ${86 + i * 6}C${x - 14} ${118 + i * 6} ${x - 10} ${148 + i * 6} ${x + 8} ${148 + i * 6}C${x + 26} ${148 + i * 6} ${x + 30} ${118 + i * 6} ${x + 8} ${86 + i * 6}Z" fill="${m}" stroke="${G}" stroke-width="3"/>
      <ellipse cx="${x + 1}" cy="${124 + i * 6}" rx="3" ry="6" fill="#fff" opacity=".55"/>`).join(""),
    bracelet: m => {
      let s = `<ellipse cx="100" cy="108" rx="62" ry="40" fill="none" stroke="${GD}" stroke-width="2"/>`;
      for (let i = 0; i < 18; i++) {
        const a = (i / 18) * Math.PI * 2, x = 100 + 62 * Math.cos(a), y = 108 + 40 * Math.sin(a);
        const f = i % 3 === 0 ? G : i % 3 === 1 ? m : CR;
        s += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${i % 3 === 0 ? 7 : 9.5}" fill="${f}" stroke="rgba(0,0,0,.12)"/><circle cx="${(x - 3).toFixed(1)}" cy="${(y - 3).toFixed(1)}" r="2.2" fill="#fff" opacity=".6"/>`;
      }
      return s + heart(100, 150, .6, G, GD, 2);
    },
    phonecharm: m => {
      const pts = [[128, 148], [137, 160], [141, 173], [137, 186], [126, 194], [113, 194], [102, 188]];
      return `
      <rect x="58" y="18" width="84" height="136" rx="20" fill="#2a0a16"/>
      <rect x="64" y="24" width="72" height="124" rx="15" fill="${alt(m) === BO ? "#3c1426" : "#0b3e4e"}"/>
      <circle cx="80" cy="42" r="8" fill="#14040b"/><circle cx="80" cy="42" r="3.5" fill="#3a5866"/>
      ${star(112, 92, 10, G)}${star(92, 116, 6, CR, .8)}
      ${pts.map((p, i) => `<circle cx="${p[0]}" cy="${p[1]}" r="${i % 2 ? 5 : 7}" fill="${i % 2 ? G : m}" stroke="rgba(0,0,0,.15)"/>`).join("")}
      ${heart(98, 186, .42, G, GD, 2)}`;
    },
    tiara: m => {
      let pearls = ""; for (let x = 52; x <= 148; x += 12) pearls += `<circle cx="${x}" cy="${136 + Math.abs(100 - x) * -0.02}" r="4.5" fill="#fff" stroke="${GD}" stroke-width="1"/>`;
      return `
      <path d="M38 142L50 78L76 112L100 50L124 112L150 78L162 142Z" fill="${G}" stroke="${GD}" stroke-width="3" stroke-linejoin="round"/>
      <path d="M58 132L66 100L80 120M142 132L134 100L120 120M100 72L100 120" fill="none" stroke="${GD}" stroke-width="2"/>
      <path d="M36 144Q100 166 164 144" fill="none" stroke="${GD}" stroke-width="7" stroke-linecap="round"/>
      ${pearls}
      <path d="M100 42l9 14-9 14-9-14z" fill="${m}" stroke="#fff" stroke-width="1.5"/>
      <circle cx="50" cy="76" r="7" fill="${m}" stroke="#fff" stroke-width="1.5"/><circle cx="150" cy="76" r="7" fill="${m}" stroke="#fff" stroke-width="1.5"/>
      <circle cx="100" cy="106" r="6" fill="${m}"/>${star(160, 46, 9, "#fff", .9)}${star(36, 56, 6, "#fff", .7)}`;
    },
    hairclip: m => `
      <path d="M100 100C68 58 30 66 36 100C30 134 68 142 100 100Z" fill="${m}"/>
      <path d="M100 100C132 58 170 66 164 100C170 134 132 142 100 100Z" fill="${m}"/>
      <path d="M100 100C80 80 56 82 56 100" fill="none" stroke="#fff" stroke-opacity=".3" stroke-width="3"/>
      <path d="M100 100C120 80 144 82 144 100" fill="none" stroke="#fff" stroke-opacity=".3" stroke-width="3"/>
      <path d="M94 106L74 168L88 160L95 174L102 110Z" fill="${m}" opacity=".85"/>
      <path d="M106 106L126 168L112 160L105 174L98 110Z" fill="${m}" opacity=".7"/>
      <rect x="88" y="86" width="24" height="28" rx="8" fill="${G}" stroke="${GD}" stroke-width="2"/>`,
    bagcharm: m => `
      <circle cx="100" cy="30" r="15" fill="none" stroke="${G}" stroke-width="5"/>
      <path d="M100 45v24" stroke="${G}" stroke-width="4" stroke-dasharray="4 3"/>
      <path d="M78 92C78 62 122 62 122 92" fill="none" stroke="${G}" stroke-width="6" stroke-linecap="round"/>
      <path d="M62 90H138L150 168Q100 178 50 168Z" fill="${m}" stroke="rgba(0,0,0,.12)"/>
      <path d="M138 90L150 168L160 160L146 88Z" fill="${alt(m)}" opacity=".9"/>
      ${heart(100, 124, .72, "none", G, 3.5)}
      <circle cx="78" cy="92" r="4" fill="${G}"/><circle cx="122" cy="92" r="4" fill="${G}"/>`,
    beads: m => {
      const B = [[52, 60, 12, 0], [80, 42, 9, 1], [118, 52, 14, 2], [150, 72, 10, 3], [46, 104, 9, 1], [72, 86, 13, 3], [108, 92, 10, 0], [142, 112, 13, 1], [60, 140, 14, 2], [96, 128, 12, 4], [128, 150, 9, 0], [160, 146, 11, 2], [88, 166, 10, 1], [36, 160, 7, 0], [166, 40, 6, 1]];
      const C = [m, G, alt(m), CR, "#E5A1B4"];
      return `<path d="M24 120C70 70 120 190 180 110" fill="none" stroke="${GD}" stroke-width="2" stroke-dasharray="3 4"/>` +
        B.map(b => `<circle cx="${b[0]}" cy="${b[1]}" r="${b[2]}" fill="${C[b[3]]}" stroke="rgba(0,0,0,.12)"/><circle cx="${b[0]}" cy="${b[1]}" r="${b[2] / 3.2}" fill="rgba(0,0,0,.18)"/><circle cx="${b[0] - b[2] / 2.6}" cy="${b[1] - b[2] / 2.6}" r="${b[2] / 4.5}" fill="#fff" opacity=".7"/>`).join("");
    },
    vase: m => `
      <path d="M100 96C96 64 84 42 66 30M100 96C104 58 118 40 138 34M100 96C100 70 100 52 102 26" fill="none" stroke="#3f7a5c" stroke-width="3.5" stroke-linecap="round"/>
      <circle cx="66" cy="30" r="11" fill="${G}"/><circle cx="66" cy="30" r="4" fill="${BO}"/>
      <circle cx="138" cy="34" r="12" fill="#E5A1B4"/><circle cx="138" cy="34" r="4.5" fill="${G}"/>
      <circle cx="102" cy="22" r="9" fill="${CR}" stroke="${G}" stroke-width="2"/>
      <path d="M76 94H124C124 110 142 120 142 148C142 172 122 182 100 182C78 182 58 172 58 148C58 120 76 110 76 94Z" fill="${m}"/>
      <path d="M62 142q9-9 19 0t19 0 19 0 19 0" fill="none" stroke="${G}" stroke-width="3.5" stroke-linecap="round"/>
      <path d="M66 156q9-9 17 0t17 0 17 0 17 0" fill="none" stroke="${G}" stroke-width="2.5" opacity=".7" stroke-linecap="round"/>
      <rect x="74" y="88" width="52" height="9" rx="4" fill="${G}"/>`,
    candle: m => `
      <circle cx="100" cy="46" r="34" fill="${G}" opacity=".18"/>
      <rect x="76" y="72" width="48" height="108" rx="7" fill="${m}"/>
      <path d="M76 82h48v12q-6 12-12 0-6 16-12 0-6 10-12 0-6 14-12 0z" fill="#fff" opacity=".22"/>
      <rect x="132" y="112" width="30" height="68" rx="6" fill="${m}" opacity=".7"/>
      <rect x="40" y="128" width="28" height="52" rx="6" fill="${m}" opacity=".85"/>
      <path d="M100 72V60" stroke="#2a0a16" stroke-width="2.5"/>
      <path d="M100 26C114 42 112 58 100 61C88 58 86 42 100 26Z" fill="${G}"/>
      <path d="M100 40C106 48 105 56 100 58C95 56 94 48 100 40Z" fill="#FFF3C8"/>
      <rect x="66" y="178" width="104" height="5" rx="2.5" fill="${GD}" opacity=".5"/>`,
    mirror: m => `
      <ellipse cx="100" cy="92" rx="54" ry="70" fill="${G}" stroke="${GD}" stroke-width="2"/>
      <ellipse cx="100" cy="92" rx="44" ry="60" fill="#dcecef"/>
      <path d="M78 62L92 48M76 82L108 50M80 100L96 84" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".85"/>
      ${[0, 1, 2, 3, 4, 5, 6, 7].map(i => { const a = i / 8 * Math.PI * 2; return `<circle cx="${(100 + 54 * Math.cos(a)).toFixed(1)}" cy="${(92 + 70 * Math.sin(a)).toFixed(1)}" r="5" fill="${m}" stroke="${G}" stroke-width="2"/>`; }).join("")}
      <path d="M78 178L100 158L122 178" fill="none" stroke="${GD}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>`,
    custom: (m, t) => {
      const txt = esc((t || "Ada").slice(0, 10)); const fs = Math.max(30, 64 - Math.max(0, txt.length - 3) * 5);
      return `
      <path d="M30 26C40 84 50 106 58 112" fill="none" stroke="${G}" stroke-width="3.5" stroke-linecap="round" stroke-dasharray=".5 7"/>
      <path d="M170 26C160 84 150 106 142 112" fill="none" stroke="${G}" stroke-width="3.5" stroke-linecap="round" stroke-dasharray=".5 7"/>
      <text x="100" y="${124 + fs * .12}" text-anchor="middle" font-family="Caveat, cursive" font-weight="700" font-size="${fs}" fill="${GD}" stroke="${G}" stroke-width="1">${txt}</text>
      ${heart(100, 162, .45, m)}${star(160, 150, 8, G)}${star(40, 152, 5, G, .7)}`;
    },
    keychain: (m, t) => `
      <circle cx="100" cy="40" r="22" fill="none" stroke="${G}" stroke-width="6"/>
      <path d="M100 62v18" stroke="${G}" stroke-width="5"/>
      <rect x="66" y="78" width="68" height="94" rx="16" fill="${m}"/>
      <rect x="72" y="84" width="56" height="82" rx="12" fill="none" stroke="${G}" stroke-width="1.5" stroke-dasharray="3 3"/>
      <circle cx="100" cy="92" r="5" fill="${CR}"/>
      <text x="100" y="150" text-anchor="middle" font-family="Fraunces, serif" font-style="italic" font-weight="700" font-size="48" fill="${G}">${esc((t || "A").trim().charAt(0).toLocaleUpperCase("tr") || "A")}</text>`,
    mug: (m, t) => `
      <path d="M78 52c-8-10 8-16 0-26M100 52c-8-10 8-16 0-26M122 52c-8-10 8-16 0-26" fill="none" stroke="${m}" stroke-opacity=".35" stroke-width="4" stroke-linecap="round"/>
      <path d="M140 84C172 84 172 146 140 146" fill="none" stroke="${m}" stroke-width="13"/>
      <rect x="52" y="64" width="92" height="112" rx="14" fill="${m}"/>
      <rect x="52" y="64" width="92" height="12" rx="6" fill="#fff" opacity=".15"/>
      ${t ? `<text x="98" y="132" text-anchor="middle" font-family="Caveat, cursive" font-weight="700" font-size="${Math.max(20, 40 - t.length * 2)}" fill="${G}">${esc(t.slice(0, 12))}</text>` : heart(98, 118, .9, G)}`,
    giftbox: m => `
      <rect x="50" y="94" width="100" height="84" rx="6" fill="${m}"/>
      <rect x="42" y="74" width="116" height="26" rx="6" fill="${m}"/>
      <rect x="42" y="94" width="116" height="6" fill="#000" opacity=".15"/>
      <rect x="92" y="74" width="16" height="104" fill="${G}"/>
      <path d="M100 74C78 44 54 52 66 70C72 78 88 76 100 74Z" fill="${G}" stroke="${GD}" stroke-width="2.5"/>
      <path d="M100 74C122 44 146 52 134 70C128 78 112 76 100 74Z" fill="${G}" stroke="${GD}" stroke-width="2.5"/>
      <circle cx="100" cy="74" r="7" fill="${GD}"/>
      <path d="M118 120l26-6v26l-26 6z" fill="${CR}"/>${heart(131, 128, .3, m)}
      ${star(40, 50, 8)}${star(160, 40, 6, G, .8)}`,
    yarn: m => `
      <path d="M130 140C150 160 160 176 180 172" fill="none" stroke="${m}" stroke-width="4" stroke-linecap="round"/>
      <circle cx="94" cy="112" r="52" fill="${m}"/>
      <path d="M50 92C80 82 120 92 140 120M46 116C78 104 122 118 136 146M60 74C92 66 128 78 144 100M66 150C90 132 120 140 128 158M82 62C70 90 70 130 84 160M112 62C96 96 98 136 112 162" fill="none" stroke="#fff" stroke-opacity=".3" stroke-width="3"/>
      <line x1="40" y1="44" x2="150" y2="170" stroke="${G}" stroke-width="5" stroke-linecap="round"/>
      <line x1="160" y1="44" x2="54" y2="172" stroke="${G}" stroke-width="5" stroke-linecap="round"/>
      <circle cx="40" cy="44" r="7" fill="${GD}"/><circle cx="160" cy="44" r="7" fill="${GD}"/>`,
    plate: m => {
      let p = ""; for (let i = 0; i < 8; i++) p += `<ellipse cx="100" cy="76" rx="9" ry="22" fill="${m}" transform="rotate(${i * 45} 100 100)" opacity="${i % 2 ? .75 : 1}"/>`;
      let d = ""; for (let i = 0; i < 24; i++) { const a = i / 24 * Math.PI * 2; d += `<circle cx="${(100 + 64 * Math.cos(a)).toFixed(1)}" cy="${(100 + 64 * Math.sin(a)).toFixed(1)}" r="2.6" fill="${G}"/>`; }
      return `<circle cx="104" cy="106" r="74" fill="#000" opacity=".12"/><circle cx="100" cy="100" r="74" fill="${CR}"/><circle cx="100" cy="100" r="56" fill="none" stroke="${m}" stroke-width="4"/>${d}${p}<circle cx="100" cy="100" r="11" fill="${G}"/>`;
    },
    disco: m => {
      let l = ""; for (let y = 58; y <= 152; y += 12) { const h = Math.sqrt(Math.max(0, 56 * 56 - (y - 105) ** 2)); l += `<line x1="${(100 - h).toFixed(1)}" y1="${y}" x2="${(100 + h).toFixed(1)}" y2="${y}" stroke="#fff" stroke-opacity=".55" stroke-width="1.5"/>`; }
      const sq = [[84, 74, G], [110, 86, "#fff"], [70, 110, m], [122, 122, G], [96, 134, "#fff"], [132, 96, m], [80, 140, G]];
      return `<line x1="100" y1="12" x2="100" y2="49" stroke="${G}" stroke-width="3"/><circle cx="100" cy="105" r="56" fill="#b9c2cc"/>${l}
      ${[18, 36, 52].map(r => `<ellipse cx="100" cy="105" rx="${r}" ry="56" fill="none" stroke="#fff" stroke-opacity=".55" stroke-width="1.5"/>`).join("")}
      ${sq.map(s => `<rect x="${s[0]}" y="${s[1]}" width="10" height="10" fill="${s[2]}" opacity=".9"/>`).join("")}
      <path d="M58 82A56 56 0 0 1 100 49" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".7"/>
      ${star(158, 52, 12, G)}${star(40, 150, 9, G)}${star(166, 160, 6, "#fff")}${star(34, 60, 6, "#fff", .8)}`;
    },
    mushroom: m => {
      const dots = [[70, 76, 9], [104, 62, 11], [134, 82, 8], [90, 92, 6], [122, 100, 6]];
      return `<circle cx="100" cy="110" r="72" fill="${G}" opacity=".2"/>
      <path d="M78 104H122L128 168Q100 180 72 168Z" fill="${CR}"/>
      <path d="M86 140Q100 148 114 140" fill="none" stroke="${m}" stroke-width="3" stroke-linecap="round"/>
      <circle cx="90" cy="128" r="3" fill="${m}"/><circle cx="110" cy="128" r="3" fill="${m}"/>
      <path d="M36 108C36 46 164 46 164 108Q100 122 36 108Z" fill="${m}"/>
      ${dots.map(d => `<circle cx="${d[0]}" cy="${d[1]}" r="${d[2]}" fill="${CR}"/>`).join("")}
      ${star(160, 40, 8, G)}${star(40, 44, 5, CR)}`;
    },
    smiley: m => `
      <circle cx="100" cy="100" r="58" fill="${G}" stroke="${GD}" stroke-width="3"/>
      <ellipse cx="80" cy="88" rx="6" ry="10" fill="${m}"/><ellipse cx="120" cy="88" rx="6" ry="10" fill="${m}"/>
      <path d="M70 112Q100 146 130 112" fill="none" stroke="${m}" stroke-width="7" stroke-linecap="round"/>
      <circle cx="154" cy="152" r="20" fill="${m}"/>${heart(154, 150, .45, G)}
      <circle cx="44" cy="46" r="15" fill="${alt(m)}"/>${star(44, 46, 7, CR)}`,
    cherry: m => `
      <path d="M78 136C84 100 98 70 118 42M124 128C122 96 120 70 118 42" fill="none" stroke="#3f7a5c" stroke-width="4.5" stroke-linecap="round"/>
      <path d="M118 42C134 28 158 30 166 44C150 54 130 54 118 42Z" fill="#4f9a6c"/>
      <circle cx="76" cy="146" r="28" fill="${m}"/><circle cx="128" cy="136" r="28" fill="${m}"/>
      <circle cx="128" cy="136" r="28" fill="#000" opacity=".1"/>
      <ellipse cx="66" cy="136" rx="6" ry="9" fill="#fff" opacity=".55" transform="rotate(-25 66 136)"/>
      <ellipse cx="118" cy="126" rx="6" ry="9" fill="#fff" opacity=".55" transform="rotate(-25 118 126)"/>
      <circle cx="118" cy="40" r="5" fill="${G}"/>${star(44, 70, 8, G)}`
  };

  AR.art = function (kind, main, text) {
    const f = K[kind] || K.giftbox;
    return `<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${f(main || BO, text)}</svg>`;
  };
  AR.bagIcon = function (size = 34) {
    return `<svg width="${size}" height="${size}" viewBox="0 0 64 64" aria-hidden="true">
      <path d="M22 22C22 10 42 10 42 22" fill="none" stroke="${G}" stroke-width="4.5" stroke-linecap="round"/>
      <path d="M12 22H52L56 56Q32 62 8 56Z" fill="${BO}"/><path d="M52 22L56 56L60 52L56 20Z" fill="${PE}"/>
      <path transform="translate(32 38) scale(.42)" d="M0 22C-28 4-32-18-17-23C-8-26 0-19 0-12C0-19 8-26 17-23C32-18 28 4 0 22Z" fill="none" stroke="${G}" stroke-width="8"/>
      <ellipse cx="34" cy="38" rx="27" ry="7" fill="none" stroke="${PE}" stroke-width="2.4" transform="rotate(-14 34 38)" opacity=".9"/>
      ${star(52, 10, 5, G)}</svg>`;
  };
  AR.star = star;
})();
