/* ============================================================
   hadiya-fx.js — الحركات بتاعة أزرار الموقع
   1) زر السلة: cart catches the label  (reel: weblix_jo / Dhf3VVCoCes)
   2) زر تأكيد الطلب: truck drives across (reel: weblix_jo / Dhk4JkkoACs)
   مفيش أي مكتبات — CSS + SVG + JS بس.
   ============================================================ */
(function () {
  'use strict';
  if (window.HFX) return;

  /* ---------------- CSS ---------------- */
  var CSS = [
    /* ---- عام ---- */
    '.hfx{position:relative; padding:0; border:0; background:none; cursor:pointer; font-family:inherit;',
    '  -webkit-tap-highlight-color:transparent; overflow:visible; display:block; isolation:isolate}',

    /* ---- 1) زر السلة ---- */
    '.hfx-cartbtn{color:#fff; background:none!important; box-shadow:none!important}',
    '.hfx-cartbtn .hfx-pill{position:absolute; left:0; right:0; top:0; bottom:0; border-radius:999px; overflow:hidden;',
    '  background:linear-gradient(180deg,#16224a,#060b1c);',
    '  box-shadow:inset 0 1px 0 rgba(212,240,255,.26), inset 0 0 0 1px rgba(150,205,255,.20), 0 12px 26px rgba(0,0,0,.45);',
    '  transition:background .45s, box-shadow .45s}',
    '.hfx-cartbtn.is-done .hfx-pill{background:linear-gradient(180deg,#ff4f9e,#d8006f);',
    '  box-shadow:inset 0 1px 0 rgba(255,205,230,.55), 0 0 30px rgba(255,45,132,.6)}',
    '.hfx-lbl{position:absolute; left:0; right:0; top:0; bottom:0; display:flex; align-items:center; justify-content:center;',
    '  gap:.3em; padding-left:calc(var(--hfx-h,58px) * .30); white-space:nowrap; pointer-events:none; z-index:1;',
    '  font-size:calc(var(--hfx-h,58px) * .295); font-weight:900; letter-spacing:.1px}',
    '.hfx-l{display:inline-block; will-change:transform,opacity}',
    '.hfx-cw{position:absolute; left:13%; top:50%; width:calc(var(--hfx-h,58px) * .345); height:calc(var(--hfx-h,58px) * .345);',
    '  transform:translate(-50%,-50%); z-index:2; will-change:transform}',
    '.hfx-cart{width:100%; height:100%; display:block; fill:none; stroke:#fff; stroke-width:1.7;',
    '  stroke-linecap:round; stroke-linejoin:round}',
    '.hfx-sk{position:absolute; height:2px; border-radius:2px; background:#fff; opacity:0; left:-16%; width:40%}',
    '.hfx-sk:nth-of-type(1){top:32%}',
    '.hfx-sk:nth-of-type(2){top:50%; left:-28%; width:32%}',
    '.hfx-sk:nth-of-type(3){top:68%}',
    '.hfx-ring{position:absolute; inset:0; width:100%; height:100%; z-index:2; opacity:0}',
    '.hfx-arc{fill:none; stroke:#fff; stroke-width:2.6; stroke-linecap:round; stroke-dasharray:377; stroke-dashoffset:377;',
    '  transform:rotate(-90deg); transform-origin:50% 50%}',
    '.hfx-check{position:absolute; left:50%; top:50%; width:calc(var(--hfx-h,58px) * .42); height:calc(var(--hfx-h,58px) * .42);',
    '  transform:translate(-50%,-50%); fill:none; stroke:#fff; stroke-width:2.6; stroke-linecap:round; stroke-linejoin:round;',
    '  z-index:3; opacity:0}',
    '.hfx-check path{stroke-dasharray:22; stroke-dashoffset:22}',

    /* ---- 2) زر تأكيد الطلب ---- */
    '.hfx-order{overflow:hidden; border-radius:999px; color:#fff;',
    '  background:linear-gradient(180deg,#ff4f9e,#d8006f);',
    '  box-shadow:inset 0 1px 0 rgba(255,255,255,.34), 0 16px 36px rgba(255,45,132,.42);',
    '  transition:background .5s ease, box-shadow .5s ease}',
    '.hfx-order.is-done{background:linear-gradient(180deg,#0a2a63,#040a1e);',
    '  box-shadow:inset 0 1px 0 rgba(255,255,255,.18), 0 14px 34px rgba(0,0,0,.5), 0 0 30px rgba(255,45,132,.55)}',
    '.hfx-road{position:absolute; inset:0; opacity:0;',
    '  background:linear-gradient(180deg,#050b1a 0%,#0a1730 46%,#12224a 100%)}',
    '.hfx-road i{position:absolute; left:-30%; right:-30%; bottom:24%; height:2.5px; opacity:.45;',
    '  background:repeating-linear-gradient(90deg,#ffd2e6 0 22px, rgba(255,210,230,0) 22px 58px)}',
    '.hfx-order.is-run .hfx-road i{animation:hfx-road .42s linear infinite}',
    '@keyframes hfx-road{from{background-position:0 0}to{background-position:-58px 0}}',
    '.hfx-olbl{position:absolute; inset:0; display:flex; align-items:center; justify-content:center; z-index:3;',
    '  font-size:calc(var(--hfx-h,106px) * .30); font-weight:900; letter-spacing:.2px; white-space:nowrap}',
    '.hfx-truck text{direction:ltr; unicode-bidi:isolate}',
    '.hfx-truck{position:absolute; left:0; bottom:23%; width:41%; height:auto; z-index:2; opacity:0; will-change:transform; overflow:visible}',
    '.hfx-odone{position:absolute; inset:0; display:flex; align-items:center; justify-content:center; gap:.38em; z-index:4;',
    '  font-size:calc(var(--hfx-h,106px) * .29); font-weight:900; opacity:0; white-space:nowrap}',
    '.hfx-odone svg{width:1.05em; height:1.05em; fill:none; stroke:#ff8cc4; stroke-width:2.8; stroke-linecap:round; stroke-linejoin:round}'
  ].join('\n');

  function css() {
    if (document.getElementById('hfx-css')) return;
    var s = document.createElement('style');
    s.id = 'hfx-css';
    s.textContent = CSS;
    document.head.appendChild(s);
  }

  /* ---------------- helpers ---------------- */
  function clamp(v, a, b) { return v < a ? a : (v > b ? b : v); }
  function P(t, a, b) { return clamp((t - a) / (b - a), 0, 1); }
  function eInOut(p) { return p < .5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2; }
  function eOut(p) { return 1 - Math.pow(1 - p, 3); }
  function eIn(p) { return p * p * p; }
  function raf(dur, step) {
    return new Promise(function (res) {
      var t0 = performance.now();
      function frame(now) {
        var t = now - t0;
        step(Math.min(t, dur), t);
        if (t < dur) requestAnimationFrame(frame); else res();
      }
      requestAnimationFrame(frame);
    });
  }
  function sizeOf(el) {
    var h = el.offsetHeight, w = el.offsetWidth;
    if (h) el.style.setProperty('--hfx-h', h + 'px');
    return { h: h, w: w };
  }
  function watch(el) {
    sizeOf(el);
    if (window.ResizeObserver) {
      var ro = new ResizeObserver(function () { sizeOf(el); });
      ro.observe(el);
    }
  }

  /* ============================================================
     1) زر السلة — العربية بتتخطف والعربية بتلف وتطلع، وبعدها دايرة + صح
     ============================================================ */
  function buildCart(btn, label) {
    css();
    var initialLabel = label || btn.textContent;
    btn.classList.add('hfx', 'hfx-cartbtn');
    btn.innerHTML =
      '<span class="hfx-pill">' +
        '<svg class="hfx-ring" viewBox="0 0 132 132" aria-hidden="true"><circle class="hfx-arc" cx="66" cy="66" r="60"/></svg>' +
        '<span class="hfx-lbl"></span>' +
        '<span class="hfx-cw">' +
          '<i class="hfx-sk"></i><i class="hfx-sk"></i><i class="hfx-sk"></i>' +
          '<svg class="hfx-cart" viewBox="0 0 24 24" aria-hidden="true">' +
            '<path class="hfx-basket" d="M2.1 3.6h2.6l2.3 9.8h10.4l2.3-7.8H6.1"/>' +
            '<circle class="hfx-wh" cx="9.4" cy="18.7" r="1.5"/>' +
            '<circle class="hfx-wh" cx="16.9" cy="18.7" r="1.5"/>' +
            '<rect class="hfx-it" x="7.7" y="6.8" width="3.2" height="3.2" rx=".7"/>' +
            '<rect class="hfx-it" x="12.4" y="6.8" width="3.2" height="3.2" rx=".7"/>' +
          '</svg>' +
        '</span>' +
        '<svg class="hfx-check" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 13.2l4.4 4.4L19 7.4"/></svg>' +
      '</span>';

    var pill = btn.querySelector('.hfx-pill');
    var lbl = btn.querySelector('.hfx-lbl');
    var cw = btn.querySelector('.hfx-cw');
    var arc = btn.querySelector('.hfx-arc');
    var check = btn.querySelector('.hfx-check');
    var ring = btn.querySelector('.hfx-ring');
    var sk = btn.querySelectorAll('.hfx-sk');
    var busy = false, resetTimer = null;

    watch(btn);

    function setLabel(text) {
      var words = String(text || '').trim().split(/\s+/).filter(Boolean);
      lbl.innerHTML = words.map(function (w) {
        return '<span class="hfx-l">' + w.replace(/&/g, '&amp;').replace(/</g, '&lt;') + '</span>';
      }).join(' ');
    }

    /* خط الزمن (مللي ثانية) — نفس تتبّع الريل */
    var D = {
      lean: [0, 130], sweep: [130, 880], hold: [880, 1160], exit: [1160, 1680],
      shrink: [1580, 2060], ring: [1900, 2380], check: [2080, 2440], end: 2480
    };

    function draw(t) {
      var h = pill.offsetHeight || 1, w = pill.offsetWidth || 1;
      var cartW = cw.offsetWidth || 1;
      var leanP = eOut(P(t, D.lean[0], D.lean[1]));
      var exitP = eIn(P(t, D.exit[0], D.exit[1]));
      var rot = -12 * leanP * (1 - exitP) + (-16) * exitP;
      var sc = 1 + 0.12 * leanP * (1 - exitP);
      var dx = eInOut(P(t, D.sweep[0], D.sweep[1])) * 0.36 * w + eIn(P(t, D.exit[0], D.exit[1])) * 0.74 * w;
      cw.style.transform = 'translate(-50%,-50%) translate(' + dx.toFixed(2) + 'px,0) rotate(' + rot.toFixed(2) + 'deg) scale(' + sc.toFixed(3) + ')';

      /* كل كلمة بتتخطف لما العربية تعدي تحتها */
      var front = 0.13 * w + dx + cartW * 0.5;
      var items = lbl.children;
      for (var i = 0; i < items.length; i++) {
        var el = items[i];
        var cx = el.offsetLeft + el.offsetWidth / 2;
        var u = clamp((front - cx + 0.05 * w) / (0.20 * w), 0, 1);
        var y = -0.34 * h * Math.sin(u * Math.PI);
        var x = -0.26 * h * u * u;
        var s = 1 - 0.72 * u;
        el.style.transform = 'translate(' + x.toFixed(2) + 'px,' + y.toFixed(2) + 'px) scale(' + s.toFixed(3) + ')';
        el.style.opacity = (1 - u).toFixed(3);
      }

      /* خطوط السرعة وقت الطلعة */
      var skO = P(t, 880, 1020) * (1 - P(t, 1500, 1650));
      for (var k = 0; k < sk.length; k++) sk[k].style.opacity = skO.toFixed(3);

      /* الدايرة بتصغر */
      var sp = eInOut(P(t, D.shrink[0], D.shrink[1]));
      var inset = sp * Math.max(0, (w - h) / 2);
      pill.style.left = inset.toFixed(2) + 'px';
      pill.style.right = inset.toFixed(2) + 'px';

      /* الرينج + الصح */
      var rp = eOut(P(t, D.ring[0], D.ring[1]));
      ring.style.opacity = rp > 0 ? '1' : '0';
      arc.style.strokeDashoffset = (377 * (1 - rp)).toFixed(1);
      var cp = eOut(P(t, D.check[0], D.check[1]));
      check.style.opacity = cp > 0 ? '1' : '0';
      check.querySelector('path').style.strokeDashoffset = (22 * (1 - cp)).toFixed(1);
    }

    function reset() {
      clearTimeout(resetTimer);
      btn.classList.remove('is-run', 'is-done');
      pill.style.left = pill.style.right = '';
      cw.style.transform = '';
      ring.style.opacity = '0';
      arc.style.strokeDashoffset = 377;
      check.style.opacity = '0';
      check.querySelector('path').style.strokeDashoffset = 22;
      for (var k = 0; k < sk.length; k++) sk[k].style.opacity = 0;
      for (var i = 0; i < lbl.children.length; i++) {
        lbl.children[i].style.transform = '';
        lbl.children[i].style.opacity = '';
      }
    }

    function play() {
      if (busy) return Promise.resolve();
      busy = true;
      clearTimeout(resetTimer);
      btn.classList.add('is-run');
      btn.classList.remove('is-done');
      return raf(D.end, function (t) { draw(t); }).then(function () {
        btn.classList.add('is-done');
        busy = false;
        resetTimer = setTimeout(reset, 1500);
      });
    }

    setLabel(initialLabel);
    var api = { play: play, reset: reset, setLabel: setLabel, seek: draw };
    btn.__fx = api;
    return api;
  }

  /* ============================================================
     2) زر تأكيد الطلب — عربية النقل بتعدي، الباب بيفتح والحردي بيدخل
     ============================================================ */
  var uid = 0;
  function truckSVG() {
    uid++;
    var clip = 'hfx-bodyclip-' + uid;
    var grad = 'hfx-beam-' + uid;
    var ribs = '';
    for (var y = 18; y <= 94; y += 6) {
      ribs += '<line x1="99" y1="' + y + '" x2="163" y2="' + y + '" stroke="#b6bcc1" stroke-width="1.5"/>';
    }
    function wheel(cx) {
      var out = '<circle cx="' + cx + '" cy="100" r="17" fill="#1b1c22"/><circle cx="' + cx + '" cy="100" r="8.6" fill="#f2f2f2"/>';
      for (var a = 0; a < 6; a++) {
        var ang = a * Math.PI / 3;
        out += '<line x1="' + (cx + Math.cos(ang) * 7.6).toFixed(1) + '" y1="' + (100 + Math.sin(ang) * 7.6).toFixed(1) +
               '" x2="' + (cx - Math.cos(ang) * 7.6).toFixed(1) + '" y2="' + (100 - Math.sin(ang) * 7.6).toFixed(1) +
               '" stroke="#3b3f46" stroke-width="2.3"/>';
      }
      return out;
    }
    return '' +
    '<svg class="hfx-truck" viewBox="0 0 268 124" aria-hidden="true" fill="none">' +
      '<defs>' +
        '<clipPath id="' + clip + '"><rect x="4" y="10" width="164" height="90" rx="7"/></clipPath>' +
        '<linearGradient id="' + grad + '" x1="0" y1="0" x2="1" y2="0">' +
          '<stop offset="0" stop-color="#ffd2e6" stop-opacity=".85"/>' +
          '<stop offset="1" stop-color="#ffd2e6" stop-opacity="0"/>' +
        '</linearGradient>' +
      '</defs>' +
      '<path class="hfx-beam" d="M256 78 L330 56 L330 112 L256 98 Z" fill="url(#' + grad + ')"/>' +
      '<ellipse cx="132" cy="119" rx="112" ry="4" fill="#000" opacity=".32"/>' +
      /* body */
      '<rect x="4" y="10" width="164" height="90" rx="7" fill="#eaf4ff"/>' +
      '<g clip-path="url(#' + clip + ')"><rect x="4" y="84" width="164" height="16" fill="#ff2d84"/></g>' +
      '<text x="15" y="51" font-size="12.5" font-weight="900" fill="#0a2a63" letter-spacing="0.7" style="direction:ltr;unicode-bidi:isolate" ' +
        'font-family="Arial,Helvetica,sans-serif" transform="skewX(-7)">TAYFONA</text>' +
      '<rect x="15" y="58" width="62" height="5" rx="2.5" fill="#ff2d84"/>' +
      /* door */
      '<rect x="98" y="14" width="66" height="82" fill="#040a1e"/>' +
      '<g class="hfx-shutter">' +
        '<rect x="98" y="14" width="66" height="82" fill="#9fbdd8"/>' + ribs +
        '<rect x="98" y="14" width="66" height="82" fill="none" stroke="#7c9dbb" stroke-width="2"/>' +
      '</g>' +
      /* cab */
      '<path d="M168 100 V50 q0-6 5-9 l6-3 h47 l26 10 q10 4 10 16 v36 z" fill="#eaf4ff"/>' +
      '<path d="M208 46 h18 l20 8 v20 h-38 z" fill="#0b1533"/>' +
      '<rect x="175" y="44" width="27" height="17" rx="2" fill="#0b1533"/>' +
      '<rect x="168" y="84" width="94" height="16" fill="#ff2d84"/>' +
      '<rect x="248" y="86" width="14" height="9" rx="3" fill="#ffd2e6"/>' +
      /* parcel */
      '<g class="hfx-parcel">' +
        '<rect x="166" y="62" width="32" height="38" rx="2" fill="#ff4f9e"/>' +
        '<rect x="166" y="62" width="32" height="6" rx="2" fill="#d8006f"/>' +
        '<rect x="186" y="72" width="15" height="12" fill="#ffd2e6"/>' +
        '<line x1="166" y1="80" x2="198" y2="80" stroke="#d8006f" stroke-width="1.6"/>' +
      '</g>' +
      wheel(58) + wheel(232) +
    '</svg>';
  }

  function buildOrder(btn, label, doneLabel) {
    css();
    btn.classList.add('hfx', 'hfx-order');
    btn.innerHTML =
      '<span class="hfx-road"><i></i></span>' +
      '<span class="hfx-olbl"></span>' +
      truckSVG() +
      '<span class="hfx-odone"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 13.2l4.4 4.4L19 7.4"/></svg><span></span></span>';

    var road = btn.querySelector('.hfx-road');
    var lbl = btn.querySelector('.hfx-olbl');
    var truck = btn.querySelector('.hfx-truck');
    var shutter = btn.querySelector('.hfx-shutter');
    var parcel = btn.querySelector('.hfx-parcel');
    var beam = btn.querySelector('.hfx-beam');
    var done = btn.querySelector('.hfx-odone');
    var busy = false;

    lbl.textContent = label || 'تأكيد الطلب';
    done.querySelector('span').textContent = doneLabel || 'تم الطلب';
    watch(btn);

    var D = {
      labelOut: [0, 260], roadIn: [120, 430], enter: [180, 1250], drift: [1250, 2250],
      shutterOpen: [600, 980], load: [900, 1200], shutterClose: [1150, 1450],
      exit: [2250, 3050], doneIn: [3050, 3400], end: 3400
    };

    function draw(t) {
      var h = btn.offsetHeight || 1, w = btn.offsetWidth || 1;

      var lp = eInOut(P(t, D.labelOut[0], D.labelOut[1]));
      lbl.style.opacity = (1 - lp).toFixed(3);
      lbl.style.transform = 'translateY(' + (-0.08 * h * lp).toFixed(2) + 'px) scale(' + (1 - 0.12 * lp).toFixed(3) + ')';

      var rp = P(t, D.roadIn[0], D.roadIn[1]);
      var dp0 = eOut(P(t, D.doneIn[0], D.doneIn[1]));
      road.style.opacity = (rp * (1 - dp0)).toFixed(3);
      truck.style.opacity = rp > 0 ? '1' : '0';
      beam.style.opacity = (P(t, D.enter[0], D.enter[0] + 300)).toFixed(3);

      var enterP = eOut(P(t, D.enter[0], D.enter[1]));
      var driftP = P(t, D.drift[0], D.drift[1]);
      var exitP = eIn(P(t, D.exit[0], D.exit[1]));
      var tx = -0.62 * w + enterP * 0.74 * w + driftP * 0.22 * w + exitP * 0.9 * w;
      truck.style.transform = 'translateX(' + tx.toFixed(2) + 'px)';

      var op = eInOut(P(t, D.shutterOpen[0], D.shutterOpen[1]));
      var cl = eInOut(P(t, D.shutterClose[0], D.shutterClose[1]));
      var s = 1 - 0.94 * op + 0.94 * cl;
      shutter.setAttribute('transform', 'translate(0,' + (14 * (1 - s)).toFixed(2) + ') scale(1,' + s.toFixed(3) + ')');

      var lo = eInOut(P(t, D.load[0], D.load[1]));
      parcel.setAttribute('transform', 'translate(' + (-56 * lo).toFixed(2) + ',' + (-22 * lo).toFixed(2) + ') scale(' + (1 - 0.22 * lo).toFixed(3) + ')');
      parcel.style.opacity = (1 - P(t, 1140, 1400)).toFixed(3);

      var dp = dp0;
      done.style.opacity = dp.toFixed(3);
      done.style.transform = 'scale(' + (0.86 + 0.14 * dp).toFixed(3) + ')';
      if (dp > 0) btn.classList.add('is-done');
    }

    function reset() {
      btn.classList.remove('is-run', 'is-done');
      road.style.opacity = 0;
      truck.style.opacity = 0;
      truck.style.transform = '';
      lbl.style.opacity = 1;
      lbl.style.transform = '';
      done.style.opacity = 0;
      shutter.setAttribute('transform', '');
      parcel.setAttribute('transform', '');
      parcel.style.opacity = 1;
    }

    function play() {
      if (busy) return Promise.resolve();
      busy = true;
      btn.classList.add('is-run');
      return raf(D.end, function (t) { draw(t); }).then(function () { busy = false; });
    }

    var api = { play: play, reset: reset, seek: draw };
    btn.__fx = api;
    return api;
  }

  window.HFX = { cart: buildCart, order: buildOrder };
})();
