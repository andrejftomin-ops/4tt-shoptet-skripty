/*!
 * 4TT Group – skripty pre Shoptet e-shopy
 * stolnytenis.sk (SK) · pingpongobchod.cz (CZ) · pingpongbolt.hu (HU)
 *
 * Vloženie do Shoptetu (Vzhľad a obsah → Editor → HTML kód → Pätička):
 *   <script src="https://cdn.jsdelivr.net/gh/andrejftomin-ops/4tt-shoptet-skripty@main/4tt.js" defer></script>
 *
 * Moduly:
 *   1. Upozornenie chlad – lepidlá (celý rok) a čističe (november – marec)
 *   2. Vianočné okno – 2. krok košíka (Doprava a platba), 1. – 24. decembra
 */
(function () {
  'use strict';

  /* ================= NASTAVENIA ================= */
  var CLEANER_MONTHS = [11, 12, 1, 2, 3];   // čističe: mesiace (1 = január). Predĺženie do apríla: pridaj 4
  var XMAS_FROM = { month: 12, day: 1 };     // vianočné okno od
  var XMAS_TO   = { month: 12, day: 24 };    // vianočné okno do (vrátane)

  /* ================= JAZYK ================= */
  var host = location.hostname;
  var lang = /\.hu$/.test(host) ? 'hu' : (/\.cz$/.test(host) ? 'cs' : 'sk');

  var TEXT = {
    sk: {
      glueDetailT: 'Lepidlo je citlivé na chlad',
      glueDetail: 'Mráz môže znehodnotiť lepiace vlastnosti, preto lepidlá nedoručujeme do výdajných boxov (napr. Z-BOX). Pri objednávke si vyber kuriéra na adresu alebo výdajné miesto v prevádzke.',
      glueCartT: 'V košíku máš lepidlo – je citlivé na chlad',
      glueCart: 'Mráz môže znehodnotiť jeho lepiace vlastnosti, preto lepidlá nedoručujeme do výdajných boxov (napr. Z-BOX). V ďalšom kroku si vyber kuriéra na adresu alebo výdajné miesto v prevádzke.',
      cleanT: 'Odporúčanie pre čističe',
      clean: 'Čističom nerobí dobre mráz. V chladnom období neodporúčame doručenie do vonkajších výdajných boxov – lepšia voľba je kuriér na adresu alebo výdajné miesto v prevádzke.',
      xmasT: 'Doručenie pred sviatkami',
      xmas: 'Pred Vianocami majú prepravcovia výrazne viac zásielok, preto sa doručenie môže predĺžiť. Ak potrebuješ tovar načas pod stromček, objednaj čo najskôr.',
      xmasTimesT: 'Orientačná doba doručenia',
      xmasTimes: [['Packeta', '2–6 pracovných dní'], ['GLS', '1–3 pracovné dni']],
      xmasTimesN: 'Podľa vyťaženia prepravcov sa môže predĺžiť.',
      ok: 'Rozumiem', close: 'Zavrieť'
    },
    cs: {
      glueDetailT: 'Lepidlo je citlivé na chlad',
      glueDetail: 'Mráz může znehodnotit lepicí vlastnosti, proto lepidla nedoručujeme do výdejních boxů (např. Z-BOX). Při objednávce si prosím vyberte kurýra na adresu nebo výdejní místo v provozovně.',
      glueCartT: 'V košíku máte lepidlo – je citlivé na chlad',
      glueCart: 'Mráz může znehodnotit jeho lepicí vlastnosti, proto lepidla nedoručujeme do výdejních boxů (např. Z-BOX). V dalším kroku si prosím vyberte kurýra na adresu nebo výdejní místo v provozovně.',
      cleanT: 'Doporučení pro čističe',
      clean: 'Čističům mráz nesvědčí. V chladném období nedoporučujeme doručení do venkovních výdejních boxů – lepší volbou je kurýr na adresu nebo výdejní místo v provozovně.',
      xmasT: 'Doručení před svátky',
      xmas: 'Před Vánoci mají dopravci výrazně více zásilek, proto se doručení může prodloužit. Pokud potřebujete zboží včas pod stromeček, objednejte co nejdříve.',
      xmasTimesT: 'Orientační doba doručení',
      xmasTimes: [['Packeta', '2–6 pracovních dnů'], ['GLS', '2–4 pracovní dny']],
      xmasTimesN: 'Podle vytížení dopravců se může prodloužit.',
      ok: 'Rozumím', close: 'Zavřít'
    },
    hu: {
      glueDetailT: 'A ragasztó érzékeny a hidegre',
      glueDetail: 'A fagy ronthatja a tapadóképességét, ezért a ragasztókat nem szállítjuk csomagautomatákba (pl. Z-BOX). Rendeléskor kérjük, futárszolgálatot vagy beltéri átvevőhelyet válasszon.',
      glueCartT: 'A kosárban ragasztó van – érzékeny a hidegre',
      glueCart: 'A fagy ronthatja a tapadóképességét, ezért a ragasztókat nem szállítjuk csomagautomatákba (pl. Z-BOX). A következő lépésben kérjük, futárszolgálatot vagy beltéri átvevőhelyet válasszon.',
      cleanT: 'Javaslat a tisztítókhoz',
      clean: 'A tisztítóknak nem tesz jót a fagy. A hideg időszakban nem javasoljuk a kültéri csomagautomatába történő szállítást – jobb választás a futárszolgálat vagy a beltéri átvevőhely.',
      xmasT: 'Szállítás az ünnepek előtt',
      xmas: 'Karácsony előtt a futárszolgálatok jóval több csomagot szállítanak, ezért a kézbesítés tovább tarthat. Ha a terméket időben a fa alá szeretné, rendeljen minél előbb.',
      xmasTimesT: 'Tájékoztató szállítási idő',
      xmasTimes: [['Packeta', '3–10 munkanap'], ['GLS', '1–4 munkanap']],
      xmasTimesN: 'A futárszolgálatok leterheltségétől függően hosszabb is lehet.',
      ok: 'Értem', close: 'Bezárás'
    }
  }[lang];

  /* ================= ŠTÝLY ================= */
  var CSS =
    /* upozornenie chlad */
    '.cold-note{display:flex;align-items:stretch;gap:10px;margin:14px 0;padding:12px 14px;border-radius:8px;border-left:5px solid;color:#123;font-size:14px;line-height:1.45}' +
    '.cold-note--glue{background:#eaf4fd;border-color:#1f78c8}.cold-note--clean{background:#fff7e0;border-color:#e0a100}' +
    '.cold-note__flake{font-size:22px;line-height:1;align-self:center}' +
    '.cold-note__excl{display:flex;align-items:center;color:#d61f1f;font:900 52px/1 Arial,sans-serif;margin:0 2px}' +
    '.cold-note__text strong{display:block}.ordering-process .cold-note{margin:0 0 14px}' +
    /* vianočné okno */
    '#xmas-ov{position:fixed;inset:0;background:rgba(10,20,35,.65);z-index:99999;display:flex;align-items:center;justify-content:center;padding:16px;animation:xf .25s ease}' +
    '@keyframes xf{from{opacity:0}to{opacity:1}}@keyframes xu{from{transform:translateY(14px);opacity:0}to{transform:none;opacity:1}}' +
    '#xmas-box{position:relative;display:flex;flex-direction:column;align-items:center;text-align:center;gap:10px;max-width:470px;width:100%;border-radius:16px;padding:26px 30px 24px 36px;color:#1d2b3a;font-size:15px;line-height:1.55;background:linear-gradient(135deg,#fff 0%,#fff 55%,#fdf3f3 100%);box-shadow:0 18px 50px rgba(0,0,0,.4);overflow:hidden;animation:xu .3s ease}' +
    '#xmas-box:before{content:"";position:absolute;left:0;top:0;bottom:0;width:7px;background:repeating-linear-gradient(45deg,#c8102e 0 10px,#fff 10px 20px)}' +
    '#xmas-box .xt svg{width:120px;height:auto;display:block}' +
    '#xmas-box h3{margin:0 0 8px;font-size:22px;line-height:1.25;color:#c8102e;font-weight:800}#xmas-box p{margin:0 0 12px}' +
    '#xmas-box .xd{width:100%;margin:0 0 16px;border:1px solid #e8dede;border-radius:10px;background:#fff;overflow:hidden;font-size:14px}' +
    '#xmas-box .xd-h{background:#f6efef;color:#7a2a2a;font-weight:700;font-size:12px;letter-spacing:.04em;text-transform:uppercase;padding:6px 12px}' +
    '#xmas-box .xd-r{display:flex;justify-content:space-between;align-items:center;gap:10px;padding:8px 14px;border-top:1px solid #f1e8e8}#xmas-box .xd-r b{color:#1d2b3a}#xmas-box .xd-r span{color:#1f7a3a;font-weight:700}' +
    '#xmas-box .xd-n{padding:6px 12px 8px;font-size:12.5px;color:#6b7785;background:#fcfafa;border-top:1px solid #f1e8e8}' +
    '#xmas-box .xok{background:#1f7a3a;color:#fff;border:0;border-radius:8px;padding:11px 34px;font-size:15px;font-weight:700;cursor:pointer;box-shadow:0 3px 0 #145528}#xmas-box .xok:hover{background:#238a42}' +
    '#xmas-box .xx{position:absolute;top:8px;right:12px;background:none;border:0;color:#999;font-size:24px;padding:0;line-height:1;cursor:pointer}#xmas-box .xx:hover{color:#333}' +
    '@media(max-width:480px){#xmas-box{padding:22px 18px 20px 26px}#xmas-box .xt svg{width:95px}#xmas-box h3{font-size:20px}}';

  function addCss() {
    if (document.getElementById('tt4-css')) return;
    var s = document.createElement('style');
    s.id = 'tt4-css';
    s.textContent = CSS;
    document.head.appendChild(s);
  }

  /* ================= 1. UPOZORNENIE CHLAD ================= */
  function isGlue(n) {
    if (/^\s*lepidlo/i.test(n)) return true;                                       // SK + CZ
    if (/sada na lepen/i.test(n) && !/špongi/i.test(n)) return true;               // SK + CZ sady s lepidlom
    return /(^|\s)ragasztó(\s|$)/i.test(n) && !/szivacs/i.test(n);                 // HU
  }
  function isCleaner(n) {
    if (/^\s*čistič/i.test(n)) return true;                                        // SK + CZ
    return /tisztító/i.test(n) && !/tisztító\s+szivacs|kefe/i.test(n);             // HU (nie samotné hubky a kefky)
  }
  var cleanerSeason = CLEANER_MONTHS.indexOf(new Date().getMonth() + 1) !== -1;

  function coldNote(kind, title, text) {
    var d = document.createElement('div');
    d.className = 'cold-note cold-note--' + kind;
    d.innerHTML = '<span class="cold-note__flake">❄️</span><span class="cold-note__excl">!</span>' +
      '<div class="cold-note__text"><strong>' + title + '</strong>' + text + '</div>';
    return d;
  }

  function coldDetail() {
    if (!document.body.classList.contains('type-detail') || document.querySelector('.cold-note')) return;
    var h1 = document.querySelector('h1'), anchor = document.querySelector('.p-info-wrapper .add-to-cart');
    if (!h1 || !anchor) return;
    var name = h1.textContent.trim(), note = null;
    if (isGlue(name)) note = coldNote('glue', TEXT.glueDetailT, TEXT.glueDetail);
    else if (cleanerSeason && isCleaner(name)) note = coldNote('clean', TEXT.cleanT, TEXT.clean);
    if (note) anchor.parentNode.insertBefore(note, anchor.nextSibling);
  }

  function coldCart() {
    var table = document.querySelector('.cart-table');
    if (!table) return;
    var old = document.querySelector('.cold-note');
    if (old) old.remove();
    var names = [].map.call(table.querySelectorAll('a.main-link'), function (a) {
      return (a.firstChild ? a.firstChild.textContent : a.textContent).trim();
    });
    var note = null;
    if (names.some(isGlue)) note = coldNote('glue', TEXT.glueCartT, TEXT.glueCart);
    else if (cleanerSeason && names.some(isCleaner)) note = coldNote('clean', TEXT.cleanT, TEXT.clean);
    if (note) table.parentNode.insertBefore(note, table);
  }

  /* ================= 2. VIANOČNÉ OKNO ================= */
  function inXmas() {
    var d = new Date(), v = (d.getMonth() + 1) * 100 + d.getDate();
    return v >= XMAS_FROM.month * 100 + XMAS_FROM.day && v <= XMAS_TO.month * 100 + XMAS_TO.day;
  }

  function racketTree() {
    function R(x, y, a, c, s) {
      return '<g transform="translate(' + x + ' ' + y + ') rotate(' + a + ') scale(' + (s || 1) + ')">' +
        '<rect x="-3.2" y="9" width="6.4" height="15" rx="2.5" fill="#c58a4f" stroke="#8a5a2b"/>' +
        '<rect x="-3.2" y="9" width="6.4" height="3" fill="#8a5a2b"/>' +
        '<ellipse rx="11.5" ry="12.5" fill="#e9d3a6"/><ellipse rx="10.5" ry="11.5" fill="' + c + '"/></g>';
    }
    function B(x, y, c) {
      return '<circle cx="' + x + '" cy="' + y + '" r="3.6" fill="' + c + '" stroke="#d9d9d9" stroke-width=".6"/>';
    }
    var r = '#d3122f', k = '#1c1c1c', w = '#fff', o = '#ff8a00';
    return '<svg viewBox="0 0 120 152" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
      '<ellipse cx="60" cy="146" rx="46" ry="5" fill="#e6edf3"/>' +
      '<polygon points="60,14 4,130 116,130" fill="#2e8b47" opacity=".9"/>' +
      '<rect x="54" y="122" width="12" height="20" rx="2" fill="#7a4a24"/>' +
      R(19, 112, -48, k) + R(101, 112, 48, r) + R(46, 110, -14, r) + R(74, 110, 14, k) +
      R(32, 84, -34, r) + R(88, 84, 34, r) + R(60, 82, 0, k) +
      R(46, 56, -22, k) + R(74, 56, 22, r) + R(60, 31, 0, r, .95) +
      B(33, 98, w) + B(60, 100, o) + B(87, 98, w) + B(45, 72, o) + B(75, 72, w) + B(60, 46, w) + B(28, 124, o) + B(92, 124, w) +
      '<polygon points="60,2 64,12 74.5,12 66,18.5 69.3,28.5 60,22.5 50.7,28.5 54,18.5 45.5,12 56,12" fill="#f3c623" stroke="#e0a800"/>' +
      '<rect x="20" y="132" width="18" height="12" rx="2" fill="#c8102e"/><rect x="27" y="132" width="4" height="12" fill="#f3c623"/>' +
      '<rect x="83" y="133" width="17" height="11" rx="2" fill="#3b8fd9"/><rect x="89.5" y="133" width="4" height="11" fill="#fff"/>' +
      '</svg>';
  }

  function xmasPopup() {
    if (!inXmas() || !document.getElementById('order-shipping-methods') || document.getElementById('xmas-ov')) return;
    var times = '<div class="xd"><div class="xd-h">' + TEXT.xmasTimesT + '</div>' +
      TEXT.xmasTimes.map(function (t) { return '<div class="xd-r"><b>' + t[0] + '</b><span>' + t[1] + '</span></div>'; }).join('') +
      '<div class="xd-n">' + TEXT.xmasTimesN + '</div></div>';
    var ov = document.createElement('div');
    ov.id = 'xmas-ov';
    ov.innerHTML = '<div id="xmas-box" role="dialog" aria-modal="true">' +
      '<button type="button" class="xx" aria-label="' + TEXT.close + '">×</button>' +
      '<div class="xt">' + racketTree() + '</div>' +
      '<div class="xc"><h3>' + TEXT.xmasT + '</h3><p>' + TEXT.xmas + '</p>' + times +
      '<button type="button" class="xok">' + TEXT.ok + '</button></div></div>';
    [].forEach.call(ov.querySelectorAll('button'), function (b) { b.onclick = function () { ov.remove(); }; });
    ov.onclick = function (e) { if (e.target === ov) ov.remove(); };
    document.body.appendChild(ov);
  }

  /* ================= SPUSTENIE ================= */
  function run() { addCss(); coldDetail(); coldCart(); xmasPopup(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run); else run();
  document.addEventListener('ShoptetDOMCartContentLoaded', run);
  document.addEventListener('ShoptetCartUpdated', run);
})();
