/* whatweare 1.7.2: homepage "What we are" as a scroll story (desktop + phone).
   Reuses the section's own videos/photo. Full-bleed media. Each line: the background swaps cream/red, its video fades in, its sentence rises in. */
(function(){
  if (location.pathname !== '/') return;
  var ITEMS = [
    { k: 'handcrafted', t: 'Handcrafted', p: 'We make Supergay in small batches, by hand, at our distillery in New York.' },
    { k: 'organic', t: 'Organic', p: 'Our vodka starts with 100% organic corn and gets filtered through coconut charcoal for a super smooth finish.' },
    { k: 'queer-owned', t: 'Queer-Owned', p: 'Supergay is queer-owned and NGLCC certified. We started it in 2020 with the goal of making spirits our community would love.' },
    { k: 'brooklyn-made', t: 'Brooklyn-Made', p: 'Founded in Brooklyn and made from here. Now poured in bars and shops far and wide.' }
  ];
  var css =
  '.sgw{position:relative;z-index:2;isolation:isolate;background:#FCF9EF;color:#353330;border-top:1px dashed #353330;transition:background-color .5s ease,color .5s ease}' +
  '.sgw.is-red{background:#CB4A66;color:#FCF9EF}' +
  '.sgw-pin{position:relative;height:min(92vh,860px);display:grid;grid-template-columns:1fr 1fr;gap:0;padding:0;box-sizing:border-box;align-items:stretch}' +
  '.sgw-media{position:relative;min-height:0;overflow:hidden}' +
  '.sgw-stack{position:absolute;inset:0;overflow:hidden;background:#353330}' +
  '.sgw-m{position:absolute;inset:0;z-index:0;opacity:0;transition:opacity .6s ease}.sgw-m video{z-index:0!important}' +
  '.sgw-m.on{opacity:1}' +
  '.sgw-m>.w-background-video,.sgw-m>img{position:absolute!important;inset:0!important;width:100%!important;height:100%!important;max-width:none!important;max-height:none!important;margin:0!important;border-radius:0!important}' +
  '.sgw-m video,.sgw-m>img{width:100%!important;height:100%!important;object-fit:cover!important}' +
  '.sgw-h{position:absolute;left:0;right:0;top:47%;z-index:2;margin:0;padding:0 24px;transform:translateY(-50%);text-align:center;font:500 52px/1.05 Testfeijoa,Georgia,serif;letter-spacing:-.01em;text-transform:none;color:#CB4A66;text-shadow:none;pointer-events:none;opacity:0;transition:opacity .5s ease}.sgw-h.on{opacity:1;pointer-events:auto}.sgw-h a{color:inherit;text-decoration:none}.sgw-h .sgw-ar{display:inline-block;margin-left:.3em;font:400 .8em/1 Generalsans,Arial,sans-serif;vertical-align:.08em;transition:transform .35s cubic-bezier(.22,.61,.36,1)}.sgw-h a:hover .sgw-ar,.sgw-h a:focus-visible .sgw-ar{transform:translateX(12px)}' +
  '.sgw-side{display:flex;flex-direction:column;justify-content:space-between;min-height:0;padding:clamp(40px,5vw,72px) clamp(32px,4.5vw,72px)}' +
  '.sgw-list{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;align-items:flex-start;gap:8px}' +
  '.sgw-list li{display:flex;align-items:center;gap:16px;font:500 24px/1.2 Testfeijoa,Georgia,serif;text-transform:uppercase;letter-spacing:-.24px;color:rgba(53,51,48,.28);transition:color .4s ease;cursor:pointer}' +
  '.sgw-list li.on{color:#CB4A66}' +
  '.sgw.is-red .sgw-list li{color:rgba(252,249,239,.5)}.sgw.is-red .sgw-list li.on{color:#FCF9EF}' +
  '.sgw-n{flex:0 0 auto;display:inline-flex;align-items:center;justify-content:center;width:30px;height:30px;border:1.5px solid currentColor;border-radius:50%;box-sizing:border-box;font:500 17px/1 Testfeijoa,Georgia,serif;font-variant-numeric:lining-nums}' +
  /* this serif has old-style numbers (3 and 4 drop below the line): lift each one to the optical centre of its circle */
  '.sgw-list li[data-i="0"] .sgw-n,.sgw-list li[data-i="1"] .sgw-n{padding-bottom:3px}.sgw-list li[data-i="2"] .sgw-n,.sgw-list li[data-i="3"] .sgw-n{padding-bottom:7px}' +
  '.sgw-foot{position:relative}' +
  '.sgw-ps{position:relative;min-height:5.6em;font:400 24px/1.4 Testfeijoa,Georgia,serif;letter-spacing:-.24px}' +
  '.sgw-p{position:absolute;left:0;right:0;bottom:0;margin:0;opacity:0;transform:translateY(24px);transition:opacity .5s ease,transform .5s ease}' +
  '.sgw-p.on{opacity:1;transform:none}' +
  '.sgw-ps{color:#CB4A66;transition:color .4s ease}.sgw.is-red .sgw-ps{color:#FCF9EF}' +
  'html body.sgw-in .footer-inner .div-block-58{visibility:hidden!important}' +
  /* Two Fruits illustration that follows the cursor inside this section (mouse only); takes the section's text colour */
  '.sgw-cur{position:fixed;left:0;top:0;z-index:999;width:76px;height:80px;pointer-events:none;background-color:currentColor;-webkit-mask:url("https://cdn.jsdelivr.net/gh/tomjjackson/supergay-stockists@cd2b91ca5d2a/img/home/cursor-fruit.png") center/contain no-repeat;mask:url("https://cdn.jsdelivr.net/gh/tomjjackson/supergay-stockists@cd2b91ca5d2a/img/home/cursor-fruit.png") center/contain no-repeat;opacity:0;transition:opacity .25s ease;will-change:transform}.sgw-cur.on{opacity:1}' +
  '@media (max-width:767px){' +
    '.sgw-pin{height:auto;grid-template-columns:1fr;gap:0;padding:0}.sgw-media{height:auto}' +
    '.sgw-stack{position:relative;inset:auto;width:100%;aspect-ratio:4/5;min-height:300px}@supports not (aspect-ratio:1){.sgw-stack{height:125vw}}' +
    '.sgw-h{font-size:36px;top:47%}.sgw-side{padding:32px 20px 40px}.sgw-list{gap:6px}.sgw-list li{font-size:20.8px;gap:12px}' +
    '.sgw-ps{min-height:4.2em;font-size:20.8px;margin-top:84px}' +
  '}' +
  '@media (prefers-reduced-motion:reduce){.sgw-h,.sgw,.sgw-m,.sgw-p,.sgw-list li{transition:none}}';

  function build(){
    var old = document.querySelector('body>.container .content-wrapper.buttons');
    if (!old || document.querySelector('.sgw')) return;
    var rows = old.querySelectorAll('.button-row');
    var media = {}, shop = null;
    for (var i = 0; i < rows.length; i++) {
      var b = rows[i].querySelector('a.button'); if (!b) continue;
      var key = b.textContent.trim().toLowerCase().replace(/\s+/g, '-');
      var m = rows[i].querySelector('.preview-wrapper > .w-background-video, .preview-wrapper > img');
      if (/shop/.test(key)) { shop = b.getAttribute('href') || '/shop-all'; continue; }
      if (m) { media[key] = m; media['#' + i] = m; }
    }
    var s = document.createElement('style'); s.id = 'sgw-css'; s.textContent = css; document.head.appendChild(s);
    var sec = document.createElement('section'); sec.className = 'sgw'; sec.setAttribute('aria-label', 'What we are');
    var html = '<div class="sgw-pin"><div class="sgw-media"><div class="sgw-stack">';
    for (var j = 0; j < ITEMS.length; j++) html += '<div class="sgw-m" data-i="' + j + '"></div>';
    html += '</div><div class="sgw-h" role="heading" aria-level="2"><a href="/about-page">Who We Are<span class="sgw-ar" aria-hidden="true">\u2192</span></a></div></div><div class="sgw-side"><ol class="sgw-list">';
    for (j = 0; j < ITEMS.length; j++) html += '<li data-i="' + j + '"><span class="sgw-n">' + (j + 1) + '</span>' + ITEMS[j].t + '</li>';
    html += '</ol><div class="sgw-foot"><div class="sgw-ps">';
    for (j = 0; j < ITEMS.length; j++) html += '<p class="sgw-p" data-i="' + j + '">' + ITEMS[j].p + '</p>';
    html += '</div></div></div></div>';
    sec.innerHTML = html;
    var slots = sec.querySelectorAll('.sgw-m');
    for (j = 0; j < ITEMS.length; j++) { var el = media[ITEMS[j].k] || media['#' + j]; if (el) slots[j].appendChild(el); }
    [].forEach.call(sec.querySelectorAll('.sgw-m video'), function(v){
      var w = v.parentElement, po = w && w.getAttribute('data-poster-url');
      if (po && !v.getAttribute('poster')) v.setAttribute('poster', po);
      v.muted = true; v.setAttribute('muted', ''); v.setAttribute('playsinline', ''); v.setAttribute('webkit-playsinline', ''); v.setAttribute('preload', 'auto');
    });
    /* Brooklyn-Made: the still in Brooklyn (the homepage slides script used to swap this in on the old block) */
    var BK = 'https://cdn.jsdelivr.net/gh/tomjjackson/supergay-stockists@c19c8f7d72b1/img/home/brooklyn-made';
    var bw = slots[3] && slots[3].querySelector('[data-video-urls]'), bv = bw && bw.querySelector('video');
    if (bv && !/brooklyn-made\.mp4/.test(bv.currentSrc || (bv.querySelector('source') || {}).src || '')) {
      bw.setAttribute('data-video-urls', BK + '.mp4'); bw.setAttribute('data-poster-url', BK + '-poster.jpg');
      bv.style.backgroundImage = 'url(' + BK + '-poster.jpg)'; bv.setAttribute('poster', BK + '-poster.jpg');
      bv.innerHTML = '<source src="' + BK + '.mp4" type="video/mp4">'; bv.load();
    }
    /* Handcrafted: the Supergay T-shirt photo instead of the distillery video */
    if (slots[0]) { slots[0].innerHTML = '<img src="https://cdn.jsdelivr.net/gh/tomjjackson/supergay-stockists@8e785e9df0ba/img/home/who-we-are-tee.jpg" alt="Someone in a Supergay T-shirt with the face artwork on the back, holding a martini" style="object-position:50% 50%">'; }
    var host = old.closest('body>.container') || old.parentNode;
    if (host.firstElementChild === old || host === old.parentNode) host.parentNode.insertBefore(sec, host); else old.parentNode.insertBefore(sec, old);
    old.style.display = 'none';
    /* the old block's container now holds nothing visible: hide it so it adds no gap */
    if (host !== old.parentNode || host.children.length === 1) host.style.setProperty('display', 'none', 'important');
    /* the home spacing script measures the gap above the About section; it can't measure this tall pinned section,
       so take that one entry out and set the gap here */
    var L = window.__sgL;
    if (L && L.splice) for (var q = L.length - 1; q >= 0; q--) if (/^body>\.(section-10|container)$/.test(L[q][1]) || /^body>\.container /.test(L[q][0])) L.splice(q, 1);
    var nx = document.querySelector('body>.section-10');
    if (nx) nx.style.setProperty('margin-top', '0px', 'important');

    var lis = sec.querySelectorAll('.sgw-list li'), ps = sec.querySelectorAll('.sgw-p'), cur = -1;
    function vid(j){ return slots[j].querySelector('video'); }
    function set(n){
      if (n === cur) return; cur = n; sec.classList.toggle('is-red', n % 2 === 1); var hd = sec.querySelector('.sgw-h'); if (hd) hd.classList.toggle('on', n === 0);
      for (var k = 0; k < ITEMS.length; k++) {
        var on = k === n;
        slots[k].classList.toggle('on', on); lis[k].classList.toggle('on', on); ps[k].classList.toggle('on', on);
        var v = vid(k); if (v) { if (on) { v.muted = true; var pr = v.play(); if (pr && pr.catch) pr.catch(function(){}); } else v.pause(); }
      }
    }
    function update(){
      var r = sec.getBoundingClientRect(), vh = window.innerHeight;
      document.body.classList.toggle('sgw-in', r.top < vh && r.bottom > 0);
    }
    /* click or tap a line to switch to it; hover also switches on desktop */
    for (j = 0; j < lis.length; j++) {
      lis[j].addEventListener('click', function(){ set(+this.getAttribute('data-i')); });
      lis[j].addEventListener('mouseenter', function(){ if (window.matchMedia('(hover: hover)').matches) set(+this.getAttribute('data-i')); });
      lis[j].setAttribute('role', 'button'); lis[j].setAttribute('tabindex', '0');
      lis[j].addEventListener('keydown', function(e){ if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); set(+this.getAttribute('data-i')); } });
    }
    /* cursor follower: desktop mouse only */
    if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
      var fol = document.createElement('div'); fol.className = 'sgw-cur'; fol.setAttribute('aria-hidden', 'true'); document.body.appendChild(fol);
      /* follows the cursor here and in the questions section below; charcoal outside this section */
      var zones = [sec, document.querySelector('body>.section-10')].filter(Boolean);
      zones.forEach(function(z){
        z.addEventListener('mousemove', function(e){ fol.style.transform = 'translate(' + (e.clientX + 14) + 'px,' + (e.clientY + 14) + 'px)'; fol.style.color = z === sec ? getComputedStyle(sec).color : '#353330'; fol.classList.add('on'); });
        z.addEventListener('mouseleave', function(){ fol.classList.remove('on'); });
      });
      window.addEventListener('scroll', function(){ if (!zones.some(function(z){ return z.matches(':hover'); })) fol.classList.remove('on'); }, { passive: true });
    }
    var raf = 0;
    window.addEventListener('scroll', function(){ if (!raf) raf = requestAnimationFrame(function(){ raf = 0; update(); }); }, { passive: true });
    window.addEventListener('resize', update);
    set(0); update();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', build); else build();
  window.addEventListener('load', build);
})();
