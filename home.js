/* CalmMintStudio — the main page became a hub on 2026-12-24.
   Old links to sections that moved (/#pricing, /#products ...) are sent to their new page. */
(function () {
  var h = window.location.hash;
  if (!h) return;
  var ko = /index-ko/.test(window.location.pathname);
  var teams = ko ? '/teams-ko.html' : '/teams.html';
  var map = { '#products': teams + '#products', '#delivery': teams + '#delivery', '#pricing': teams + '#pricing',
              '#faq': teams + '#faq', '#planners': ko ? '/planners-ko.html' : '/planners.html' };
  if (map[h]) window.location.replace(map[h]);
})();
