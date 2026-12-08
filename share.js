// A "Share" button on each stop. It shares a link that opens the tour at that stop.
// Phones and tablets show their usual share menu; computers copy the link.
(function () {
  var ICON = '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
    '<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="M8.600 10.500l6.800-4M8.600 13.500l6.800 4"/></svg>';

  function copyLink(url, label) {
    function done() {
      label.textContent = 'Link copied!';
      clearTimeout(label.timer);
      label.timer = setTimeout(function () { label.textContent = 'Share'; }, 2500);
    }
    function byHand() { window.prompt('Copy this link to share:', url); }
    if (navigator.clipboard) navigator.clipboard.writeText(url).then(done, byHand);
    else byHand();
  }

  function share(i, name, label) {
    var url = location.origin + location.pathname + '?start_at_slide=' + i;
    if (navigator.share && window.matchMedia('(pointer: coarse)').matches) {
      navigator.share({ title: name, text: name + " on Knoxville's Hidden Gems", url: url }).catch(function (err) {
        if (err.name !== 'AbortError') copyLink(url, label);  // AbortError: they closed the menu
      });
    } else {
      copyLink(url, label);
    }
  }

  // Safe to call repeatedly; it only adds missing buttons.
  window.addShareButtons = function (slides) {
    document.querySelectorAll('.vco-slide').forEach(function (el, i) {
      var box = el.querySelector('.vco-text-content-container');
      var date = box && box.querySelector('.vco-headline-date');
      if (!date || !slides[i] || !slides[i].category || box.querySelector('.share')) return;
      var button = document.createElement('button');
      button.type = 'button';
      button.className = 'share';
      button.title = 'Share ' + slides[i].text.headline;
      button.innerHTML = ICON + '<span aria-live="polite">Share</span>';
      button.addEventListener('click', function () { share(i, slides[i].text.headline, button.querySelector('span')); });
      var row = document.createElement('div');
      row.className = 'share-row';
      row.appendChild(button);
      date.after(row);
    });
  };
})();
