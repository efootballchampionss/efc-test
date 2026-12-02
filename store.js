/* store.js — المتجر (النسخة التجريبية): تصفح الحسابات + سحب المسابقات.
   تصميم مستوحى من هيكل تطبيقات المتاجر (تايبات علوية، بحث، شريط ألعاب، بطاقات،
   شريط سفلي بزر مركزي) بهويتنا: كحلي/ذهبي وخطوط الموقع. بيانات السحب ثابتة
   تجريبية على الواجهة فقط. إضافي بالكامل — لا يمس أي كود قائم. */
(function () {
  'use strict';
  if (window.__efcStore) return; window.__efcStore = 1;
  var ORG_WA = '200000000000'; // PLACEHOLDER — يتبدل برقم المنظم الرسمي قبل النقل للموقع الرئيسي

  var GAMES = [
    { k: 'ff', t: 'فري فاير', i: '🔥', logo: 'ff-logo.jpg' },
    { k: 'pb', t: 'ببجي', i: '🔫', logo: 'https://commons.wikimedia.org/wiki/Special:FilePath/PUBG_Studios_Logo.svg?width=240' },
    { k: 'ef', t: 'إيفوتبول', i: '⚽', logo: 'https://commons.wikimedia.org/wiki/Special:FilePath/EFootball_colored_logo.svg?width=240' }
  ];
  function gicon(g, big) {
    if (g.logo) return '<img src="' + g.logo + '" alt="' + g.t + '" style="height:' + (big ? '46px' : '30px') + ';vertical-align:middle;background:#fff;border-radius:8px;padding:3px" onerror="this.outerHTML=\'' + g.i + '\'">';
    return '<span style="font-size:' + (big ? '2rem' : '1.5rem') + '">' + g.i + '</span>';
  }
  var ACCOUNTS = {
    ff: [['حساب فري فاير لفل عالي', 'تفاصيل وسعر عند الطلب'], ['حساب فري فاير نادر السكنات', 'تفاصيل وسعر عند الطلب']],
    pb: [['حساب ببجي كونكر', 'تفاصيل وسعر عند الطلب'], ['حساب ببجي سيزونات قديمة', 'تفاصيل وسعر عند الطلب']],
    ef: [['حساب إيفوتبول أيكونز', 'تفاصيل وسعر عند الطلب'], ['حساب إيفوتبول فريق قوي', 'تفاصيل وسعر عند الطلب']]
  };
  /* بيانات تجريبية ثابتة للسحب — تتبدل بباك إند لاحقًا */
  var DRAW = {
    title: 'مسابقة على 4500 كوينز',
    game: 'إي فوتبول',
    prize: '4500 كوينز',
    endsAt: Date.now() + (2 * 24 * 3600 + 17 * 3600 + 26 * 60) * 1000,
    seatsTaken: 525,
    seatsTotal: 4000
  };

  var css = document.createElement('style');
  css.textContent = [
    '#st-page{position:fixed;inset:0;z-index:9000;background:#0b2e63;overflow-y:auto;font-family:Alexandria,Tahoma,sans-serif;color:#fff;direction:rtl;padding:14px 14px 110px;display:none}',
    '#st-page.on{display:block}',
    '.st-wrap{max-width:520px;margin:0 auto}',
    '.st-h1{margin:6px 0 10px;font-size:1.3rem;color:#f0c24a;font-weight:800;text-align:center}',
    /* التايبات العلوية */
    '.st-tabs{display:flex;background:#16407f;border:1px solid #f0c24a55;border-radius:999px;padding:4px;margin-bottom:14px}',
    '.st-tabs button{flex:1;background:none;border:0;color:#b9cdee;font:inherit;font-weight:800;padding:10px;border-radius:999px;cursor:pointer;font-size:.95rem}',
    '.st-tabs button.on{background:#f0c24a;color:#0b2e63}',
    /* تايبات فرعية */
    '.st-sub2{display:flex;gap:8px;margin-bottom:12px}',
    '.st-sub2 button{flex:1;background:#16407f;border:1px solid #ffffff1c;color:#b9cdee;font:inherit;font-weight:700;padding:8px;border-radius:12px;cursor:pointer;font-size:.85rem}',
    '.st-sub2 button.on{background:#f0c24a;color:#0b2e63;border-color:#f0c24a}',
    /* البحث */
    '.st-search{display:flex;align-items:center;gap:8px;background:#16407f;border:1px solid #ffffff1c;border-radius:12px;padding:4px 10px;margin-bottom:12px}',
    '.st-search input{flex:1;background:none;border:0;outline:0;color:#fff;font:inherit;font-size:.9rem;padding:8px 2px}',
    '.st-search input::placeholder{color:#7d93c4}',
    '.st-search .fic{background:none;border:0;color:#f0c24a;font-size:1.05rem;cursor:pointer;padding:6px}',
    /* شريط الألعاب الأفقي */
    '.st-games{display:flex;gap:10px;overflow-x:auto;padding:2px 2px 12px;margin-bottom:2px;scrollbar-width:none}',
    '.st-games::-webkit-scrollbar{display:none}',
    '.st-gchip{flex:0 0 auto;width:86px;background:#16407f;border:1.5px solid #ffffff1c;border-radius:16px;padding:10px 6px;text-align:center;color:#fff;font:inherit;cursor:pointer}',
    '.st-gchip .gn{display:block;font-size:.78rem;font-weight:700;margin-top:6px;color:#b9cdee}',
    '.st-gchip.on{border-color:#f0c24a;box-shadow:0 0 0 2px #f0c24a33 inset}',
    '.st-gchip.on .gn{color:#f0c24a}',
    /* بطاقات الحسابات */
    '.st-grid{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-bottom:16px}',
    '.st-item{background:#16407f;border:1px solid #f0c24a44;border-radius:16px;padding:14px 12px;text-align:center}',
    '.st-item b{display:block;font-size:.95rem;margin-bottom:2px}',
    '.st-item .pr{color:#f0c24a;font-weight:800;font-size:.9rem;display:block;margin-bottom:10px}',
    '.st-item .ask{background:#f0c24a;color:#0b2e63;border:0;border-radius:10px;padding:8px 0;width:100%;font:inherit;font-weight:800;cursor:pointer;font-size:.9rem;text-decoration:none;display:block}',
    '.st-empty{text-align:center;color:#b9cdee;padding:44px 0 30px}',
    '.st-empty .ic{width:88px;height:88px;border-radius:50%;background:#16407f;border:1.5px dashed #f0c24a66;display:flex;align-items:center;justify-content:center;font-size:2rem;margin:0 auto 14px}',
    '.st-empty h3{color:#fff;font-size:1rem;margin:0 0 6px}',
    '.st-empty p{font-size:.82rem;margin:0;line-height:1.9}',
    '.st-pay{background:#16407f;border:1px solid #ffffff22;border-radius:16px;padding:12px;text-align:center;margin-bottom:14px}',
    '.st-pay h4{margin:0 0 8px;font-size:.85rem;color:#b9cdee;font-weight:700}',
    '.st-badges{display:flex;gap:10px;justify-content:center}',
    '.st-badge{border-radius:10px;padding:8px 14px;font-weight:800;font-size:.85rem;color:#fff}',
    '.st-vf{background:#e60000}.st-ip{background:linear-gradient(135deg,#6d28d9,#0ea5e9)}',
    '.st-note{color:#b9cdee;font-size:.78rem;text-align:center;margin:0 0 16px;line-height:1.9}',
    /* بطاقة السحب */
    '.st-dcard{background:#16407f;border:1px solid #f0c24a55;border-radius:20px;overflow:hidden;margin-bottom:14px}',
    '.st-dbanner{position:relative;background:linear-gradient(135deg,#0a2450,#123a7a 55%,#0a2450);padding:26px 16px 20px;text-align:center;overflow:hidden}',
    '.st-dbanner:before{content:"";position:absolute;inset:0;background:radial-gradient(circle at 80% 15%,#f0c24a33,transparent 45%),radial-gradient(circle at 15% 85%,#f0c24a22,transparent 40%)}',
    '.st-dlive{position:absolute;top:10px;right:10px;background:#e63946;color:#fff;font-size:.7rem;font-weight:800;border-radius:999px;padding:4px 10px}',
    '.st-dlive:before{content:"●";margin-left:4px;animation:stblink 1.2s infinite}',
    '@keyframes stblink{50%{opacity:.25}}',
    '.st-dtitle{position:relative;font-size:1.7rem;font-weight:900;color:#f0c24a;text-shadow:0 2px 12px #000a;margin:0 0 4px}',
    '.st-dgame{position:relative;color:#fff;font-size:.85rem;font-weight:700;margin:0 0 8px}',
    '.st-dcoins{position:relative;font-size:2.1rem;font-weight:900;color:#fff;text-shadow:0 2px 10px #0009;margin:0}',
    '.st-dcoins small{display:block;font-size:.8rem;color:#f0c24a;font-weight:800}',
    '.st-djoin-ribbon{position:absolute;bottom:10px;left:12px;background:#f0c24a;color:#0b2e63;font-size:.72rem;font-weight:800;border-radius:8px;padding:4px 10px;transform:rotate(-4deg)}',
    '.st-dbody{padding:14px}',
    '.st-dprize{display:flex;align-items:center;justify-content:space-between;background:#f0c24a1a;border:1px solid #f0c24a44;border-radius:12px;padding:10px 14px;margin-bottom:12px}',
    '.st-dprize .lbl{color:#b9cdee;font-size:.8rem;font-weight:700}',
    '.st-dprize .val{color:#f0c24a;font-weight:900;font-size:1.05rem}',
    '.st-dcd{margin-bottom:12px}',
    '.st-dcd .lbl{color:#b9cdee;font-size:.8rem;font-weight:700;margin-bottom:8px;display:flex;align-items:center;gap:6px}',
    '.st-cdcells{display:flex;gap:8px;direction:ltr;justify-content:flex-end}',
    '.st-cdc{background:#0b2e63;border:1px solid #ffffff22;border-radius:10px;padding:7px 12px;font-weight:900;font-size:1rem;color:#fff;text-align:center;min-width:52px}',
    '.st-cdc small{display:block;font-size:.62rem;color:#b9cdee;font-weight:700;margin-top:2px}',
    '.st-seats{margin-bottom:14px}',
    '.st-seats .row{display:flex;justify-content:space-between;align-items:center;font-size:.8rem;color:#b9cdee;font-weight:700;margin-bottom:8px}',
    '.st-seats .row b{color:#fff}',
    '.st-dashes{display:flex;gap:4px;direction:ltr}',
    '.st-dashes i{flex:1;height:8px;border-radius:4px;background:#ffffff1a}',
    '.st-dashes i.f{background:#f0c24a}',
    '.st-djoin{width:100%;background:#f0c24a;color:#0b2e63;border:0;border-radius:12px;padding:13px;font:inherit;font-weight:900;font-size:1rem;cursor:pointer}',
    '.st-djoin:active{transform:scale(.98)}',
    /* توست */
    '.st-toast{position:fixed;bottom:120px;left:50%;transform:translateX(-50%);background:#f0c24a;color:#0b2e63;font-weight:800;font-size:.85rem;border-radius:999px;padding:10px 20px;z-index:9999;opacity:0;transition:opacity .25s;pointer-events:none}',
    '.st-toast.on{opacity:1}',
    /* الشريط السفلي */
    '.st-bbar{position:fixed;bottom:12px;left:50%;transform:translateX(-50%);width:min(480px,92%);background:#16407f;border:1px solid #f0c24a55;border-radius:22px;display:flex;align-items:flex-end;justify-content:space-around;padding:8px 8px 10px;z-index:9500;box-shadow:0 8px 30px #0009}',
    '.st-bb{background:none;border:0;color:#b9cdee;font:inherit;font-size:.68rem;font-weight:700;display:flex;flex-direction:column;align-items:center;gap:3px;cursor:pointer;padding:2px 10px}',
    '.st-bb .ic{font-size:1.25rem}',
    '.st-bb.on{color:#f0c24a}',
    '.st-bbcw{display:flex;flex-direction:column;align-items:center;margin-top:-28px}',
    '.st-bbc{width:56px;height:56px;border-radius:50%;background:#f0c24a;border:4px solid #0b2e63;color:#0b2e63;font:inherit;cursor:pointer;display:flex;align-items:center;justify-content:center;font-size:1.45rem;box-shadow:0 6px 18px #0008}',
    '.st-bbcw .lb{font-size:.66rem;font-weight:900;color:#b9cdee;margin-top:3px;line-height:1}',
    '.st-bbcw.on .lb{color:#f0c24a}',
    '.st-guides{display:block;text-align:center;background:transparent;border:1.5px solid #f0c24a;color:#f0c24a;border-radius:12px;padding:11px;font:inherit;font-weight:800;text-decoration:none;font-size:.95rem}'
  ].join('');
  document.head.appendChild(css);

  var st = { game: 'ef', tab: 'shop', shopTab: 'browse', drawTab: 'open', q: '' };
  var page = document.createElement('div'); page.id = 'st-page';
  var toast = document.createElement('div'); toast.className = 'st-toast';
  document.body.appendChild(toast);
  function showToast(msg) { toast.textContent = msg; toast.classList.add('on'); clearTimeout(toast.__t); toast.__t = setTimeout(function(){ toast.classList.remove('on'); }, 2400); }

  function waLink(text) { return 'https://wa.me/' + ORG_WA + '?text=' + encodeURIComponent(text); }
  function gameOf(k) { return GAMES.filter(function (g) { return g.k === k; })[0]; }

  function cdParts() {
    var ms = Math.max(0, DRAW.endsAt - Date.now());
    var d = Math.floor(ms / 86400000), h = Math.floor(ms / 3600000) % 24, m = Math.floor(ms / 60000) % 60, s = Math.floor(ms / 1000) % 60;
    return [[s, 'ث'], [m, 'د'], [h, 'س'], [d, 'يوم']];
  }

  function renderShop() {
    var q = st.q.trim();
    var items = (ACCOUNTS[st.game] || []).filter(function (it) { return !q || it[0].indexOf(q) >= 0; });
    var body = '';
    if (st.shopTab === 'browse') {
      body += '<div class="st-search">' +
        '<button type="button" class="fic" data-act="filter" title="تصفية">⚙️</button>' +
        '<input type="text" id="st-q" placeholder="ابحث باسم الحساب أو رقمه" value="' + q.replace(/"/g, '&quot;') + '">' +
        '<span style="color:#7d93c4">🔍</span></div>';
      body += '<div class="st-games">' + GAMES.map(function (g) {
        return '<button type="button" class="st-gchip' + (g.k === st.game ? ' on' : '') + '" data-g="' + g.k + '">' + gicon(g) + '<span class="gn">' + g.t + '</span></button>';
      }).join('') + '</div>';
      if (items.length) {
        body += '<div class="st-grid">' + items.map(function (it) {
          var msg = 'أهلًا، عايز أطلب من متجر eFootball Champions: ' + it[0] + ' (' + gameOf(st.game).t + ')';
          return '<div class="st-item"><b>' + it[0] + '</b><span class="pr">' + it[1] + '</span>' +
            '<a class="ask" href="' + waLink(msg) + '" target="_blank" rel="noopener">اطلب 🟢</a></div>';
        }).join('') + '</div>';
      } else {
        body += '<div class="st-empty"><div class="ic">🛍️</div><h3>لا توجد حسابات معروضة بعد</h3><p>ستظهر الحسابات المنشورة هنا.<br>اسحب لتحديث الصفحة.</p></div>';
      }
      body += '<div class="st-pay"><h4>طرق الدفع</h4><div class="st-badges">' +
        '<span class="st-badge" style="background:#fff;padding:6px 14px;display:inline-flex;align-items:center"><img src="vf-cash-logo.jpg" alt="فودافون كاش" style="height:42px"></span><span class="st-badge" style="background:#fff;padding:6px 14px;display:inline-flex;align-items:center"><img src="instapay-logo.jpg" alt="انستاباي InstaPay" style="height:30px"></span>' +
        '</div></div>' +
        '<p class="st-note">الدفع يدوي: بعد ما تطلب على واتساب، المنظم هيبعتلك رقم المحفظة، تحوّل وتبعت صورة التحويل — والطلب يوصلك على طول. ⚡</p>' +
        '<a class="st-guides" href="#guides">📚 شروحات البطولة</a>';
    } else {
      var lbl = st.shopTab === 'mine' ? 'حساباتك المعروضة للبيع' : 'مشترياتك';
      body += '<div class="st-empty"><div class="ic">📦</div><h3>لا يوجد شيء هنا بعد</h3><p>' + lbl + ' هتظهر في الصفحة دي.</p></div>';
    }
    return body;
  }

  function renderDraw() {
    if (st.drawTab === 'mine') {
      return '<div class="st-empty"><div class="ic">🏆</div><h3>لا توجد مسابقات مشترك بها</h3><p>لما تنضم لسحب، هتلاقيه هنا.</p></div>';
    }
    var cd = cdParts().map(function (p) {
      return '<div class="st-cdc">' + String(p[0]).padStart(2, '0') + '<small>' + p[1] + '</small></div>';
    }).join('');
    var dashes = '', segs = 14, filled = Math.round(DRAW.seatsTaken / DRAW.seatsTotal * segs);
    for (var i = 0; i < segs; i++) dashes += '<i class="' + (i < filled ? 'f' : '') + '"></i>';
    return '<div class="st-dcard">' +
      '<div class="st-dbanner"><span class="st-dlive">مباشر</span>' +
      '<p class="st-dtitle">🏆 مسابقة</p>' +
      '<p class="st-dgame">🎮 ' + DRAW.game + '</p>' +
      '<p class="st-dcoins">🪙 ' + DRAW.prize + '<small>سحب على ' + DRAW.prize + '</small></p>' +
      '<span class="st-djoin-ribbon">🎁 شارك الآن</span></div>' +
      '<div class="st-dbody">' +
      '<div class="st-dprize"><span class="lbl">الجائزة</span><span class="val">🏆 ' + DRAW.prize + '</span></div>' +
      '<div class="st-dcd"><div class="lbl">⏱️ تنتهي خلال</div><div class="st-cdcells">' + cd + '</div></div>' +
      '<div class="st-seats"><div class="row"><span>👥 المقاعد</span><b>' + DRAW.seatsTaken + ' / ' + DRAW.seatsTotal + '</b></div>' +
      '<div class="st-dashes">' + dashes + '</div></div>' +
      '<button type="button" class="st-djoin" data-act="join">انضم الآن ≫</button>' +
      '</div></div>';
  }

  function render() {
    var html = '<div class="st-wrap">' +
      '<h1 class="st-h1">🛍️ المتجر</h1>' +
      '<div class="st-tabs">' +
      '<button type="button" data-tab="shop" class="' + (st.tab === 'shop' ? 'on' : '') + '">👤 الحسابات</button>' +
      '<button type="button" data-tab="draw" class="' + (st.tab === 'draw' ? 'on' : '') + '">🏆 السحب</button>' +
      '</div>';
    if (st.tab === 'shop') {
      html += '<div class="st-sub2">' +
        '<button type="button" data-st2="browse" class="' + (st.shopTab === 'browse' ? 'on' : '') + '">تصفح</button>' +
        '<button type="button" data-st2="mine" class="' + (st.shopTab === 'mine' ? 'on' : '') + '">حساباتي</button>' +
        '<button type="button" data-st2="purch" class="' + (st.shopTab === 'purch' ? 'on' : '') + '">مشترياتي</button>' +
        '</div>' + renderShop();
    } else {
      html += '<div class="st-sub2">' +
        '<button type="button" data-dt2="open" class="' + (st.drawTab === 'open' ? 'on' : '') + '">المتاحة</button>' +
        '<button type="button" data-dt2="mine" class="' + (st.drawTab === 'mine' ? 'on' : '') + '">مسابقاتي</button>' +
        '</div>' + renderDraw();
    }
    html += '</div>';
    /* الشريط السفلي */
    var shopOn = st.tab === 'shop';
    html += '<div class="st-bbar">' +
      '<button type="button" class="st-bb" data-act="home"><span class="ic">🏠</span>الرئيسية</button>' +
      '<button type="button" class="st-bb' + (shopOn && st.shopTab === 'browse' ? ' on' : '') + '" data-tab="shop"><span class="ic">🛍️</span>المتجر</button>' +
      '<div class="st-bbcw' + (st.tab === 'draw' ? ' on' : '') + '"><button type="button" class="st-bbc" data-tab="draw" title="السحب">🏆</button><span class="lb">السحب</span></div>' +
      '<button type="button" class="st-bb' + (shopOn && st.shopTab === 'mine' ? ' on' : '') + '" data-st2nav="mine"><span class="ic">👤</span>حساباتي</button>' +
      '<button type="button" class="st-bb' + (shopOn && st.shopTab === 'purch' ? ' on' : '') + '" data-st2nav="purch"><span class="ic">📦</span>مشترياتي</button>' +
      '</div>';
    page.innerHTML = html;

    page.querySelectorAll('[data-tab]').forEach(function (b) { b.onclick = function () { st.tab = b.getAttribute('data-tab'); render(); }; });
    page.querySelectorAll('[data-st2]').forEach(function (b) { b.onclick = function () { st.shopTab = b.getAttribute('data-st2'); render(); }; });
    page.querySelectorAll('[data-st2nav]').forEach(function (b) { b.onclick = function () { st.tab = 'shop'; st.shopTab = b.getAttribute('data-st2nav'); render(); }; });
    page.querySelectorAll('[data-dt2]').forEach(function (b) { b.onclick = function () { st.drawTab = b.getAttribute('data-dt2'); render(); }; });
    page.querySelectorAll('.st-gchip').forEach(function (b) { b.onclick = function () { st.game = b.getAttribute('data-g'); render(); }; });
    var si = page.querySelector('#st-q');
    if (si) si.oninput = function () { st.q = si.value; var pos = si.selectionStart; render(); var n2 = page.querySelector('#st-q'); if (n2) { n2.focus(); n2.setSelectionRange(pos, pos); } };
    var fb = page.querySelector('[data-act="filter"]');
    if (fb) fb.onclick = function () { var x = page.querySelector('#st-q'); if (x) x.focus(); };
    var jb = page.querySelector('[data-act="join"]');
    if (jb) jb.onclick = function () { showToast('التسجيل في السحب يفتح قريبًا 🎁'); };
    var hb = page.querySelector('[data-act="home"]');
    if (hb) hb.onclick = function () { location.hash = ''; };
  }

  function syncNav() {
    var a = document.querySelector('#nav a[href="#guides"]');
    if (a && !a.__store) {
      a.__store = 1;
      a.classList.add('st-navstore');
      a.addEventListener('click', function (ev) { ev.preventDefault(); ev.stopPropagation(); location.hash = '#store'; }, true);
      var ic = a.querySelector('svg, img, i'); if (ic) ic.style.display = 'none';
      if (!a.querySelector('.st-navic')) {
        var s = document.createElement('span'); s.className = 'st-navic'; s.textContent = '🛍️'; s.style.fontSize = '1.15rem';
        a.insertBefore(s, a.firstChild);
      }
      [].slice.call(a.children).forEach(function (ch) { if (!ch.classList || (!ch.classList.contains('st-navic') && !ch.classList.contains('st-navlbl'))) ch.style.display = 'none'; });
      a.childNodes.forEach(function (n) { if (n.nodeType === 3) n.nodeValue = ''; });
      var t = a.querySelector('.st-navlbl'); if (!t) { t = document.createElement('span'); t.className = 'st-navlbl'; a.appendChild(t); }
      t.textContent = 'المتجر';
    }
  }
  function onHash() {
    var on = location.hash === '#store';
    page.classList.toggle('on', on);
    if (on) { render(); window.scrollTo(0, 0); page.scrollTop = 0; }
    document.querySelectorAll('#nav a').forEach(function (a) {
      if (a.classList.contains('st-navstore')) { a.classList.toggle('on', on); }
      else if (on) { a.classList.remove('on'); }
    });
  }
  document.body.appendChild(page);
  window.addEventListener('hashchange', onHash);
  /* العداد التنازلي بيتحدث كل ثانية لما صفحة السحب مفتوحة */
  setInterval(function () {
    if (!page.classList.contains('on') || st.tab !== 'draw' || st.drawTab !== 'open') return;
    var el = page.querySelector('.st-cdcells'); if (!el) return;
    el.innerHTML = cdParts().map(function (p) {
      return '<div class="st-cdc">' + String(p[0]).padStart(2, '0') + '<small>' + p[1] + '</small></div>';
    }).join('');
  }, 1000);
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { syncNav(); onHash(); });
  else { syncNav(); onHash(); }
})();
