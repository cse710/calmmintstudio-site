/* CalmMintStudio — planners page: audience filter, and old #guides links.
   The guides moved to their own page; an old link to /planners#guides is sent there. */
(function () {
  if (window.location.hash === '#guides') {
    var ko = document.documentElement.lang === 'ko';
    window.location.replace(ko ? '/guides-ko.html' : '/guides.html');
    return;
  }
  var buttons = document.querySelectorAll('.filter-btn');
  var cards = document.querySelectorAll('#shop .planner-card[data-for]');
  var series = document.querySelectorAll('#shop .series');
  var empty = document.querySelector('#shop .filter-empty');
  function apply(f) {
    var shown = 0;
    for (var i = 0; i < cards.length; i++) {
      var on = f === 'all' || (' ' + cards[i].getAttribute('data-for') + ' ').indexOf(' ' + f + ' ') > -1;
      cards[i].hidden = !on;
      if (on) shown++;
    }
    for (var j = 0; j < series.length; j++) {
      series[j].hidden = !series[j].querySelector('.planner-card:not([hidden])');
    }
    if (empty) empty.hidden = shown > 0;
    for (var k = 0; k < buttons.length; k++) {
      buttons[k].setAttribute('aria-pressed', buttons[k].getAttribute('data-filter') === f ? 'true' : 'false');
    }
  }
  for (var b = 0; b < buttons.length; b++) {
    buttons[b].addEventListener('click', function () { apply(this.getAttribute('data-filter')); });
  }
})();
