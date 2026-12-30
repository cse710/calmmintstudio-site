/* CalmMintStudio — language switch helper.
   When a visitor is partway down a page (for example on #pricing or #planners),
   switching between the English and Korean page of that section keeps the same
   anchor so the switch lands on the same part of the page. */
(function () {
  var hash = window.location.hash;
  if (!hash) return;
  var links = document.querySelectorAll('.lang-switch a[href]');
  for (var i = 0; i < links.length; i++) {
    var a = links[i];
    if (a.getAttribute('aria-current') === 'true') continue;
    var href = a.getAttribute('href');
    if (!href || href.charAt(0) === '#' || href.indexOf('#') > -1 || /^https?:/i.test(href)) continue;
    a.setAttribute('href', href.split('#')[0] + hash);
  }
})();
