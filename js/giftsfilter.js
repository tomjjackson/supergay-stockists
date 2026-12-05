/* giftsfilter 1.6.1 — adds a GIFTS pill to the shop filter menu and filters /shop-all?filter=gifts */
(function(){
  var GIFTS = ['link-block-11-sg-giftbox', 'link-block-11-sg-wrapped', 'link-block-duo', 'link-block-family-set'];
  var on = /[?&]filter=gifts/.test(location.search) || location.hash === '#gifts';
  var bsOn = /[?&]filter=bestsellers/.test(location.search) || location.hash === '#bestsellers';
  var css = 'html body [data-sg-shop-filters] .sg-gift-link .filter-by,html body [data-sg-shop-filters] .sg-bs-link .filter-by{display:flex!important;align-items:center!important;gap:6px!important}' +
    'html body [data-sg-shop-filters] .sg-gift-star{color:rgb(253,3,66);font-size:11px;line-height:1}' +
    /* FILTER BY label: our own element, first in the row, on every shop page (the Webflow one hides on some phones) */
    'html body [data-sg-shop-filters] > a.sg-fl-orig{display:none!important}' +
    'html body [data-sg-shop-filters][data-sg-shop-filters][data-sg-shop-filters] > .sg-fl{display:flex!important;align-items:center;flex:0 0 auto;margin:0;padding:8px 4px 8px 0;font-size:12px;line-height:1;letter-spacing:.04em;text-transform:uppercase;color:rgb(53,51,48);white-space:nowrap;visibility:visible;opacity:1}' +
    '@media (max-width:767px){html body [data-sg-shop-filters][data-sg-shop-filters][data-sg-shop-filters] > .sg-fl{flex:0 0 100%!important;padding:0 0 4px!important}}' +
    'html body [data-sg-shop-filters][data-sg-shop-filters]>a.sg-gift-link.is-on{background:rgb(53,51,48)!important;color:rgb(252,249,239)!important;border-color:rgb(53,51,48)!important;border-style:solid!important}' +
    'html body [data-sg-shop-filters][data-sg-shop-filters]>a.sg-gift-link.is-on .sg-gift-star{color:inherit}' +
    'html body.sg-gift-mode .page-content-copy-copy-copy .stacked-content.small>div{display:none!important}' +
    'html body.sg-gift-mode .page-content-copy-copy-copy .stacked-content.small>div.sg-gift{display:block!important}' +
    /* pills match the recipe page filters (.sg-rx-f): 12px, 8px 14px, line-height 1, 8px gaps */
    'html body [data-sg-shop-filters][data-sg-shop-filters][data-sg-shop-filters]{gap:8px!important}' +
    'html body [data-sg-shop-filters][data-sg-shop-filters][data-sg-shop-filters]>a{padding:8px 14px!important;line-height:1!important;font-size:12px!important;letter-spacing:.04em!important;min-height:0!important}' +
    'html body [data-sg-shop-filters][data-sg-shop-filters][data-sg-shop-filters]>a:first-child{border:0!important;padding-left:0!important;padding-right:4px!important}' +
    'html body [data-sg-shop-filters][data-sg-shop-filters][data-sg-shop-filters] .filter-by{font-size:12px!important;line-height:1!important}' +
    '@media (max-width:767px){html body [data-sg-shop-filters][data-sg-shop-filters][data-sg-shop-filters]{display:flex!important;flex-wrap:wrap!important;justify-content:flex-start!important;padding:0 20px!important;margin-top:24px!important}' +
    'html body [data-sg-shop-filters][data-sg-shop-filters][data-sg-shop-filters]>a{width:auto!important}' +
    'html body [data-sg-shop-filters][data-sg-shop-filters][data-sg-shop-filters]>a:first-child{flex:0 0 100%!important;justify-content:flex-start!important;padding:0 0 4px!important}}' +
    /* shop gin card, second photo: Clock Out cocktail */
    'html body .fire-island-slide-2{background-image:url(https://cdn.prod.website-files.com/6743a03fca6699f616f5d96c/6ad65f51650488c4f9c34505_6ad65f12acadcf5421886803_exec-a6f98cea-8aa7-49aa-8e88-1aa682bd4ccf.png)!important;background-size:cover!important;background-position:50% 50%!important}';
  function style(){
    if (document.getElementById('sg-gift-css')) return;
    var s = document.createElement('style'); s.id = 'sg-gift-css'; s.textContent = css;
    (document.head || document.documentElement).appendChild(s);
  }
  function addLabel(){
    var menus = document.querySelectorAll('.filter-by-menu, [data-sg-shop-filters]');
    for (var m = 0; m < menus.length; m++) {
      var menu = menus[m];
      if (!menu.querySelector('.sg-fl')) {
        var orig = menu.firstElementChild;
        var fl = document.createElement('div'); fl.className = 'sg-fl';
        var tf = orig && orig.querySelector('.filter-by'); if (tf) fl.style.fontFamily = getComputedStyle(tf).fontFamily;
        fl.textContent = 'FILTER BY \u2192';
        if (orig && /filter\s*by/i.test(orig.textContent)) orig.classList.add('sg-fl-orig');
        menu.insertBefore(fl, menu.firstChild);
      }
      if (menu.querySelector('.sg-gift-link')) continue;
      var all = menu.querySelector('a[href="/shop-all"], a[href$="supergayspirits.com/shop-all"]');
      if (!all) continue;
      var a = document.createElement('a');
      a.href = '/shop-all?filter=gifts';
      a.className = 'link-block-19 w-inline-block sg-gift-link' + (on ? ' is-on' : '');
      a.innerHTML = '<div class="filter-by"><span class="sg-gift-star">✻</span>GIFTS</div>';
      var bs = menu.querySelector('.sg-bs-link');
      var after = bs || all;
      after.parentNode.insertBefore(a, after.nextSibling);
      if (on) {
        all.classList.remove('w--current'); all.removeAttribute('aria-current');
        var sp = all.querySelector('.text-span-107'); if (sp) sp.replaceWith(document.createTextNode(sp.textContent));
        a.setAttribute('aria-current', 'page');
      }
    }
    /* keep GIFTS right after BESTSELLERS if that pill is added later */
    for (var n = 0; n < menus.length; n++) {
      var g = menus[n].querySelector('.sg-gift-link'), b = menus[n].querySelector('.sg-bs-link');
      if (g && b && b.nextSibling !== g) b.parentNode.insertBefore(g, b.nextSibling);
    }
  }
  /* only the pill for the open view is dark: the site re-marks ALL as current after load */
  function marks(){
    if (!on && !bsOn) return;
    var keep = on ? '.sg-gift-link' : '.sg-bs-link';
    var cur = document.querySelectorAll('[data-sg-shop-filters] > a.w--current, [data-sg-shop-filters] > a.is-on, [data-sg-shop-filters] > a[aria-current]');
    for (var q = 0; q < cur.length; q++) { if (!cur[q].matches(keep)) { cur[q].classList.remove('w--current', 'is-on'); cur[q].removeAttribute('aria-current'); } }
    var k = document.querySelectorAll('[data-sg-shop-filters] > a' + keep);
    for (var j = 0; j < k.length; j++) { k[j].classList.add('is-on'); k[j].setAttribute('aria-current', 'page'); }
  }
  function filter(){
    marks();
    if (!on) return;
    var alls = document.querySelectorAll('.filter-by-menu a.w--current:not(.sg-gift-link)');
    for (var q = 0; q < alls.length; q++) { alls[q].classList.remove('w--current'); alls[q].removeAttribute('aria-current'); }
    var grid = document.querySelector('.page-content-copy-copy-copy .stacked-content.small');
    if (!grid) return;
    document.body.classList.add('sg-gift-mode');
    for (var i = 0; i < GIFTS.length; i++) {
      var card = grid.querySelector('.' + GIFTS[i]);
      if (!card) continue;
      card.classList.add('sg-gift');
      card.style.order = i + 1;
    }
    var h = document.querySelector('.page-content-copy-copy-copy h1.heading.extra-large');
    if (h && !h.getAttribute('data-sg-gift')) { h.setAttribute('data-sg-gift', '1'); h.textContent = 'Gifts →'; }
  }
  /* keep the FILTER BY label clear of the fixed header: on Shop All (phone) it sat underneath.
     Checks what is drawn on top of the label; if it is a fixed/sticky header, push the row below it. */
  function clearHeader(){
    var fl = document.querySelector('[data-sg-shop-filters] > .sg-fl'); if (!fl) return;
    var menu = fl.parentNode;
    if ((window.scrollY || 0) > 4 || window.innerWidth > 767) return;
    if (menu.__sgPad) { menu.style.removeProperty('margin-top'); menu.__sgPad = 0; }
    var r = fl.getBoundingClientRect(); if (!r.height) return;
    var hit = document.elementFromPoint(Math.max(2, r.left + 4), r.top + r.height / 2);
    if (!hit || menu.contains(hit)) return;
    var el = hit, cover = null;
    while (el && el !== document.body) { var pos = getComputedStyle(el).position; if (pos === 'fixed' || pos === 'sticky') { cover = el; break; } el = el.parentElement; }
    if (!cover) return;
    var cr = cover.getBoundingClientRect();
    if (cr.top > 120 || cr.height > Math.min(220, window.innerHeight * 0.35)) return;   /* a top header bar, not a popup or overlay */
    var need = cr.bottom + 20 - r.top; if (need <= 0) return;
    var base = parseFloat(getComputedStyle(menu).marginTop) || 0;
    menu.style.setProperty('margin-top', Math.ceil(base + need) + 'px', 'important'); menu.__sgPad = 1;
  }
  /* Card photo sliders on phones: Webflow only reacts to a fast flick, and the slider sits inside a link,
     so a normal drag either does nothing or opens the product. Any sideways drag over 25px now changes the
     photo (via the slider's own arrows), and a plain tap still opens the product. */
  function swipes(){
    var sl = document.querySelectorAll('.w-slider');
    for (var i = 0; i < sl.length; i++) (function(s){
      if (s.__sgSwipe) return; s.__sgSwipe = 1;
      var m = s.querySelector('.w-slider-mask'); if (!m) return;
      var x0 = 0, y0 = 0, dx = 0, dy = 0, on = false, swiped = 0;
      m.addEventListener('touchstart', function(e){ var t = e.touches[0]; x0 = t.clientX; y0 = t.clientY; dx = dy = 0; on = true; e.stopPropagation(); }, { capture: true, passive: true });
      m.addEventListener('touchmove', function(e){ if (!on) return; var t = e.touches[0]; dx = t.clientX - x0; dy = t.clientY - y0; e.stopPropagation(); }, { capture: true, passive: true });
      m.addEventListener('touchend', function(e){
        if (!on) return; on = false; e.stopPropagation();
        if (Math.abs(dx) > 25 && Math.abs(dx) > Math.abs(dy)) {
          var b = s.querySelector(dx < 0 ? '.w-slider-arrow-right' : '.w-slider-arrow-left');
          if (b) { swiped = Date.now(); b.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true })); }
        }
      }, { capture: true, passive: true });
      m.addEventListener('touchcancel', function(){ on = false; }, { capture: true, passive: true });
      /* a swipe is not a tap: stop the card link from opening */
      s.addEventListener('click', function(e){ if (Date.now() - swiped < 600 && !e.target.closest('.w-slider-arrow-left, .w-slider-arrow-right')) { e.preventDefault(); e.stopPropagation(); } }, true);
      var a = s.closest('a'); if (a) a.addEventListener('click', function(e){ if (Date.now() - swiped < 600) e.preventDefault(); }, true);
    })(sl[i]);
  }
  /* Gift card listing card: the shop pages' head script pulls it up to line up with the card beside it.
     When cards stack (phone), that pulls it up over the T-shirt card above. Clear that pull whenever cards stack. */
  function gcFix(){
    var cards = document.querySelectorAll('.sg-gc-shop-card');
    for (var i = 0; i < cards.length; i++) (function(g){
      if (g.__sgGc) return; g.__sgGc = 1;
      function clean(){
        var sib = g.previousElementSibling, grid = g.parentElement; if (!sib || !grid) return;
        var stacked = window.innerWidth < 768 || sib.getBoundingClientRect().width > grid.getBoundingClientRect().width * 0.6;
        if (stacked && g.style.marginTop) g.style.removeProperty('margin-top');
      }
      new MutationObserver(clean).observe(g, { attributes: true, attributeFilter: ['style'] });
      window.addEventListener('resize', function(){ setTimeout(clean, 150); });
      clean();
    })(cards[i]);
  }
  function run(){ style(); addLabel(); filter(); clearHeader(); swipes(); gcFix(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run); else run();
  window.addEventListener('load', run);
  setTimeout(run, 1600);
  setTimeout(filter, 3000);
  setTimeout(filter, 5000);
  setTimeout(marks, 8000);
  setTimeout(clearHeader, 3000);
  /* again after a tap (the age check closing, a menu closing) */
  document.addEventListener('click', function(){ setTimeout(clearHeader, 450); }, true);
  var rz; window.addEventListener('resize', function(){ clearTimeout(rz); rz = setTimeout(clearHeader, 200); });
})();
