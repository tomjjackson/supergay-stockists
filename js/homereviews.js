/*SG home: review badge (red pill: stars, average, count) top-right on product card photos with 10+ reviews. Live from Supersparks, same data as the product pages. Also drops the doubled dashed rule above About (the section-10 rule sits right on top of the About rule). Remove to undo.*/
!function(){if("/"==location.pathname){var e="https://api.supersparks.io/webhook/sparkdata/?code=ccccc&domain=www.supergayspirits.com&spark=1735514218887x780940734699667500&slug=",t=10,n={},r=document.createElement("style");r.textContent=".sg-rev{position:absolute;top:10px;right:10px;z-index:3;box-sizing:border-box;padding:2.85px 6.65px;background:#CB4A66;border:0;border-radius:999px;color:#FCF9EF;font:700 7.6px/1.3 Generalsans,Arial,sans-serif;letter-spacing:.57px;text-transform:uppercase;white-space:nowrap;pointer-events:none}.sg-rev i{font-style:normal;color:#FCF9EF;margin-right:3px}html body .section-10{border-top:0!important}@media(max-width:767px){.sg-rev{padding:4px 8px;font-size:8.5px;line-height:1.3;letter-spacing:.6px}}",document.head.appendChild(r),"loading"==document.readyState?document.addEventListener("DOMContentLoaded",i):i(),addEventListener("load",a)}function o(e){var t=(e.comments||[]).filter((function(e){return"reply"!=e.comment_type&&!e.reply_to&&+e.rating>0&&(t=function(e){try{return decodeURIComponent(escape(atob(e.comment_content||""))).trim()}catch(e){return""}}(e),!(/^[A-Za-z]{8,}$/.test(t)&&/[a-z]/.test(t)&&/[A-Z]/.test(t)));var t})).map((function(e){return+e.rating}));return{n:t.length,a:t.length?t.reduce((function(e,t){return e+t}),0)/t.length:0}}function a(){[].forEach.call(document.querySelectorAll(".feature-card-front"),(function(r){var a=r.querySelector("[class*=divfrontpage-]"),i=r.querySelector('a[href*="/product-page-"]');a&&i&&!a.__rev&&(a.__rev=1,function(t){return n[t]||(n[t]=fetch(e+t).then((function(e){return e.json()})).then(o).catch((function(){return{n:0}})))}(i.getAttribute("href").split("/").pop().split(/[?#]/)[0]).then((function(e){if(!(e.n<t)){"static"==getComputedStyle(a).position&&(a.style.position="relative");var n=document.createElement("div");n.className="sg-rev",n.innerHTML="<i>★</i>"+e.a.toFixed(1)+" | "+e.n+" reviews",a.appendChild(n)}})))}))}function i(){a(),setTimeout(a,1500)}}();
/* Holiday hero (desktop, homepage): holiday duo photo in place of the hero video, logo + "Happy Holigays!" + Shop Gifts on the left. Turns itself off Jan 2, 2027. To switch back sooner, delete this block. */
!function(){if("/"!=location.pathname||new Date>=new Date("2027-01-02T05:00:00Z"))return;var I="https://cdn.jsdelivr.net/gh/tomjjackson/supergay-stockists@122d41ca9219/img/hero/holiday-duo-landscape-v3.jpg",s=document.createElement("style");s.id="sg-holiday-hero";s.textContent="@media (min-width:992px){.hero-video-container .background-video{background:#c9dcf0 url("+I+") 68% 100%/cover no-repeat!important}.hero-video-container .background-video>video{visibility:hidden!important}html body .hero-section{position:relative}html body .hero-section .div-block-572{right:46%!important;bottom:30%!important;width:auto!important}html body .hero-section .div-block-572 .hero-logo{max-width:400px!important;width:400px}html body .hero-section .div-block-572 .sg-hero-alt{width:300px!important;max-width:300px!important}html body .hero-section .sg-mh{display:flex;position:absolute;left:0;right:46%;top:58%;z-index:6;flex-direction:column;align-items:center;gap:24px;pointer-events:none}html body .hero-section .sg-mh h2{margin:0;text-align:center;font:500 clamp(33px,3.45vw,54px)/1.05 Testfeijoa,Georgia,serif;letter-spacing:-.5px;color:#fcf9ef;text-shadow:0 2px 18px rgba(0,0,0,.35)}html body .hero-section .sg-mh a{pointer-events:auto;display:block;padding:10.5px 30px;border:2px solid #353330;border-radius:999px;background:#fcf9ef;color:#cb4a66;font:500 15px/1 Generalsans,Arial,sans-serif;text-transform:uppercase;text-decoration:none}html body .hero-section .sg-mh{transition:opacity .4s ease}html.sg-hs body .hero-section .sg-mh{opacity:0!important}html.sg-hs body .hero-section .sg-mh a{pointer-events:none!important}}";(document.head||document.documentElement).appendChild(s);function p(){if(innerWidth<992)return;var v=document.querySelector(".hero-video-container .background-video>video");if(v)try{v.pause();v.removeAttribute("autoplay")}catch(e){}}"loading"==document.readyState?document.addEventListener("DOMContentLoaded",p):p();addEventListener("load",p);function f(){document.documentElement.classList.toggle("sg-hs",(window.scrollY||0)>40)}addEventListener("scroll",f,{passive:!0});f()}();

/* Homepage consistency: 3 button styles (primary 52px, secondary 40px, Learn More), one caps heading size, one serif heading size, no Georgia. Distillery heading + text cut, slideshow kept */
!function(){if("/"!=location.pathname)return;var d=document.documentElement;if(d.classList.contains("sg-ld"))return;var s=document.createElement("style");s.id="sg-intro-guard";s.textContent="html:not(.sg-ld) body .hero-section~.story-scroll .row.collaboration{visibility:hidden!important}html body .hero-section~.story-scroll .row.collaboration{transition:opacity .25s ease}html:not(.sg-ld) body .hero-section~.story-scroll .row.collaboration{opacity:0}";(document.head||d).appendChild(s);function on(){setTimeout(function(){d.classList.add("sg-ld")},150)}"complete"==document.readyState?on():addEventListener("load",on);setTimeout(function(){d.classList.add("sg-ld")},4000)}();
!function(){if("/"!=location.pathname)return;var s=document.createElement("style");s.id="sg-consist";s.textContent="html body .sg-slides-btn,html body .sgh-a,html body .sge-f button{height:52px!important;min-height:0!important;padding:0 28px!important;display:inline-flex!important;align-items:center!important;justify-content:center!important;box-sizing:border-box!important;font:600 16px/1 Generalsans,Arial,sans-serif!important;letter-spacing:.02em!important;text-transform:uppercase!important;border:2px solid #353330!important;border-radius:999px!important;background:#fcf9ef!important;color:#353330!important;transition:background .2s,color .2s}html body .sg-slides-btn:hover,html body .sgh-a:hover,html body .hero-section .sg-mh a:hover{background:#cb4a66!important;border-color:#cb4a66!important;color:#fcf9ef!important}html body .hero-section .sg-mh a{transition:background .2s,color .2s,border-color .2s}html body .sge-f button{background:#353330!important;color:#fcf9ef!important}html body .sge-f button:hover{background:#cb4a66!important;border-color:#cb4a66!important}html body .ap-btn-mp .accelpay-btn,html body .sgg-a{height:40px!important;min-height:0!important;padding:0 20px!important;display:inline-flex!important;align-items:center!important;justify-content:center!important;box-sizing:border-box!important;font:500 14px/1 Generalsans,Arial,sans-serif!important;letter-spacing:1px!important;text-transform:uppercase!important;border:1px solid #353330!important;border-radius:999px!important;background:#fcf9ef!important;color:#cb4a66!important;transition:background .2s,color .2s,border-color .2s}html body .sgg-c:hover .sgg-a,html body .ap-btn-mp .accelpay-btn:hover{background:#cb4a66!important;border-color:#cb4a66!important;color:#fcf9ef!important}html body .sgg-h,html body .text-block-8,html body .our-greatest-sips,html body .text-block-8-story-time{font-size:40px!important;line-height:1.1!important}html body .sgh-h,html body .sge-h,html body .sg-slides-title{font-size:52px!important;line-height:1.05!important;text-transform:none!important;text-wrap:balance}html body .sgh-p,html body .sge-p,html body .the-distillery_story{font-family:Testfeijoa,Georgia,serif!important}html body .slider-9 .w-slide{position:relative}html body .slider-9 .sgp-h{position:absolute;left:0;right:0;top:0;bottom:0;z-index:2;display:block;box-sizing:border-box;cursor:pointer;padding:clamp(32px,5vw,64px) 24px 0;text-align:center;font:500 52px/1.05 Testfeijoa,Georgia,serif;letter-spacing:-.01em;color:#fcf9ef;text-decoration:none;text-wrap:balance;text-shadow:0 2px 18px rgba(0,0,0,.3);background:linear-gradient(rgba(0,0,0,.45),rgba(0,0,0,0) 40%)}html body .slider-9 .sgp-ar{display:inline-block;margin-left:.3em;font:400 .8em/1 Generalsans,Arial,sans-serif;vertical-align:.08em;transition:transform .35s cubic-bezier(.22,.61,.36,1)}html body .slider-9 .w-slide:hover .sgp-ar,html body .slider-9 .sgp-h:focus-visible .sgp-ar{transform:translateX(12px)}@media (prefers-reduced-motion:reduce){html body .slider-9 .sgp-ar{transition:none}}@media (max-width:767px){html body .slider-9 .sgp-h{font-size:36px;padding:28px 20px 0}}@media (max-width:991px){html body .hero-section .sg-mh{gap:30px!important}}@media (max-width:767px){html body .sgg-h,html body .text-block-8,html body .our-greatest-sips,html body .text-block-8-story-time{font-size:28px!important}html body .sgh-h,html body .sge-h,html body .sg-slides-title{font-size:36px!important}}";(document.head||document.documentElement).appendChild(s);function d(){var t=document.querySelector(".the-distillery_story");if(!t)return;var a=t.parentElement,w=a.parentElement;a.style.setProperty("display","none","important");var L=window.__sgL;if(L&&L.splice)for(var q=L.length-1;q>=0;q--)if(/^body>div:not\(\[class\]\) \.text-block-8$/.test(L[q][0]))L.splice(q,1);w.style.setProperty("margin-top","48px","important")}"loading"==document.readyState?document.addEventListener("DOMContentLoaded",d):d();addEventListener("load",d);function sh(){var S=[[".slide-19-copy","Cocktail Recipes","/cocktails"],[".slide-18-copy","Explore Merch","/shop-all-merch"],[".slide-27","The Supergay Way","/about-page"]];S.forEach(function(x){var sl=document.querySelector(".sg-pslider "+x[0]+", .slider-9 "+x[0]);if(!sl||sl.querySelector(".sgp-h"))return;var h=document.createElement("a");h.className="sgp-h";h.href=x[2];h.textContent=x[1];var ar=document.createElement("span");ar.className="sgp-ar";ar.setAttribute("aria-hidden","true");ar.textContent="\u2192";h.appendChild(ar);sl.appendChild(h)})}"loading"==document.readyState?document.addEventListener("DOMContentLoaded",sh):sh();addEventListener("load",sh);setTimeout(sh,1500);function fq(){var f=document.querySelector("body>.section-10 .container-4");if(!f)return;var L=window.__sgL;if(L&&L.splice)for(var q=L.length-1;q>=0;q--)if(/sg-about-eyebrow/.test(L[q][0]))L.splice(q,1);[].forEach.call(f.querySelectorAll(":scope>.sg-about-eyebrow,:scope>.text-block-8"),function(e){e.style.setProperty("display","none","important")});f.style.setProperty("padding-top","clamp(28px,4vw,48px)","important");var ac=f.querySelector(":scope>.accordion");if(ac)ac.style.setProperty("border-top","0","important");var w=document.querySelector(".sgw"),x=w&&w.nextElementSibling;while(x&&!x.matches(".section-10")){if(x.matches(".story-scroll")&&!(x.innerText||"").trim())x.style.setProperty("display","none","important");x=x.nextElementSibling}var db=document.querySelector("body>.section-10 .div-block-54");if(db)db.style.setProperty("margin-top","0px","important")}"loading"==document.readyState?document.addEventListener("DOMContentLoaded",fq):fq();addEventListener("load",fq);setTimeout(fq,1500);}();
!function(){if("/"!=location.pathname)return;var IMG="https://cdn.jsdelivr.net/gh/tomjjackson/supergay-stockists@f651c275c8aaf8503bd9ff6322e67d2e1ab9a5b2/img/journal/sg-journal-wythe-apron.jpg";function jr(){var f=document.querySelector(".slider-9 .slide-18");if(!f)return;var m=f.parentElement;if(m.querySelector(".sgp-jr"))return;var n=document.createElement("div");n.className="w-slide sgp-jr";n.setAttribute("aria-label","Read the Journal");n.style.cssText="position:relative;background-image:url("+IMG+");background-size:cover;background-position:50% 10%";var a=document.createElement("a");a.className="sgp-h";a.href="/journal";a.textContent="Read the Journal";var ar=document.createElement("span");ar.className="sgp-ar";ar.setAttribute("aria-hidden","true");ar.textContent="→";a.appendChild(ar);n.appendChild(a);m.insertBefore(n,m.firstElementChild);try{var S=window.Webflow&&Webflow.require&&Webflow.require("slider");S&&S.redraw&&S.redraw();S&&S.ready&&S.ready()}catch(e){}}function lb(){var f=document.querySelector(".slider-9 .slide-18");if(!f)return;var m=f.parentElement;[[".slide-18","Our Story","/about-page"],[".slide-19","Shop the Vodka","/product-page-vodka"],[".slide-26","Find Us","/find-us"]].forEach(function(x){var sl=m.querySelector(":scope>"+x[0]);if(!sl||sl.querySelector(".sgp-h"))return;sl.style.position="relative";var a=document.createElement("a");a.className="sgp-h";a.href=x[2];a.textContent=x[1];var ar=document.createElement("span");ar.className="sgp-ar";ar.setAttribute("aria-hidden","true");ar.textContent="→";a.appendChild(ar);sl.appendChild(a)})}function go(){jr();lb()}"loading"==document.readyState?document.addEventListener("DOMContentLoaded",go):go();addEventListener("load",go);setTimeout(lb,1500)}();
/* What we are scroll story: source js/whatweare.js */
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
