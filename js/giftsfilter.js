/* giftsfilter 1.1.0 — adds a GIFTS pill to the shop filter menu and filters /shop-all?filter=gifts */
(function(){
  var GIFTS = ['link-block-11-sg-giftbox', 'link-block-11-sg-wrapped', 'link-block-duo', 'link-block-family-set'];
  var on = /[?&]filter=gifts/.test(location.search) || location.hash === '#gifts';
  var css = 'html body .filter-by-menu .sg-gift-link .filter-by{display:flex;align-items:center;gap:6px}' +
    'html body .filter-by-menu .sg-gift-link .sg-gift-star{color:rgb(253,3,66);font-size:11px;line-height:1}' +
    'html body [data-sg-shop-filters][data-sg-shop-filters]>a.sg-gift-link.is-on{background:rgb(53,51,48)!important;color:rgb(252,249,239)!important;border-color:rgb(53,51,48)!important;border-style:solid!important}' +
    'html body [data-sg-shop-filters][data-sg-shop-filters]>a.sg-gift-link.is-on .sg-gift-star{color:inherit}' +
    'html body.sg-gift-mode .page-content-copy-copy-copy .stacked-content.small>div{display:none!important}' +
    'html body.sg-gift-mode .page-content-copy-copy-copy .stacked-content.small>div.sg-gift{display:block!important}' +
    /* phones: compact pills that wrap instead of a 2-column grid of big buttons */
    '@media (max-width:767px){html body [data-sg-shop-filters][data-sg-shop-filters][data-sg-shop-filters]{display:flex!important;flex-wrap:wrap!important;justify-content:center!important;gap:8px!important;padding:0 16px!important;margin-top:24px!important}' +
    'html body [data-sg-shop-filters][data-sg-shop-filters][data-sg-shop-filters]>a{width:auto!important;min-height:0!important;padding:7px 12px!important;font-size:11px!important}' +
    'html body [data-sg-shop-filters][data-sg-shop-filters][data-sg-shop-filters]>a:first-child{flex:0 0 100%!important;border:0!important;padding:0 0 4px!important}' +
    'html body [data-sg-shop-filters][data-sg-shop-filters][data-sg-shop-filters] .filter-by{font-size:11px!important}}';
  function style(){
    if (document.getElementById('sg-gift-css')) return;
    var s = document.createElement('style'); s.id = 'sg-gift-css'; s.textContent = css;
    (document.head || document.documentElement).appendChild(s);
  }
  function addLabel(){
    var menus = document.querySelectorAll('.filter-by-menu, [data-sg-shop-filters]');
    for (var m = 0; m < menus.length; m++) {
      var menu = menus[m];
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
  function filter(){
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
  function run(){ style(); addLabel(); filter(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run); else run();
  window.addEventListener('load', run);
  setTimeout(run, 1600);
  setTimeout(filter, 3000);
  setTimeout(filter, 5000);
})();
