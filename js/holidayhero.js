/* holidayhero 1.0.0 — homepage, desktop only: show the holiday duo photo in place of the hero video.
   Turns itself off on END. To switch back sooner, remove this script from the Home page and publish. */
(function(){
  var END = new Date('2027-01-02T05:00:00Z');   /* Jan 2, 2027, midnight New York */
  if (new Date() >= END) return;
  var IMG = 'https://cdn.jsdelivr.net/gh/tomjjackson/supergay-stockists@f790befc77e3/img/hero/holiday-duo-landscape.jpg';
  var css = '@media (min-width:992px){' +
    '.hero-video-container .background-video{background:#c9dcf0 url(' + IMG + ') 50% 62%/cover no-repeat!important}' +
    '.hero-video-container .background-video>video{visibility:hidden!important}}';
  var s = document.createElement('style'); s.id = 'sg-holiday-hero'; s.textContent = css;
  (document.head || document.documentElement).appendChild(s);
  /* stop the hidden desktop video from playing in the background */
  function pause(){
    if (window.innerWidth < 992) return;
    var v = document.querySelector('.hero-video-container .background-video>video');
    if (v) { try { v.pause(); v.removeAttribute('autoplay'); } catch(e){} }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', pause); else pause();
  window.addEventListener('load', pause);
})();
