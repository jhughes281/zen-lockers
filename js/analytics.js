/* Cloudflare Web Analytics (cookieless). One place for the whole site.
   Paste the site token between the quotes below. Until then nothing loads. */
(function () {
  var CF_TOKEN = "569e59986105446c94337e41d93e6c0b";
  if (!CF_TOKEN) return;
  var s = document.createElement('script');
  s.defer = true;
  s.src = 'https://static.cloudflareinsights.com/beacon.min.js';
  s.setAttribute('data-cf-beacon', JSON.stringify({ token: CF_TOKEN }));
  document.head.appendChild(s);
})();
