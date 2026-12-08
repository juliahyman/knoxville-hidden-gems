// "Jump to a stop" menu. Stops are grouped by the "category" of each slide in storymap.json.
window.addJumpMenu = function (storymap, slides) {
  var box = document.getElementById('storymap-embed');
  var nav = document.createElement('nav');
  nav.className = 'jump';
  nav.setAttribute('aria-label', 'Jump to a stop');
  nav.innerHTML = '<button type="button" class="jump-toggle" aria-expanded="false" aria-controls="jump-panel">Jump to a stop <span aria-hidden="true">&#9662;</span></button>' +
    '<div class="jump-panel" id="jump-panel" hidden></div>';
  var toggle = nav.querySelector('.jump-toggle'), panel = nav.querySelector('.jump-panel');

  var groups = {};
  slides.forEach(function (s, i) {
    if (s.category) (groups[s.category] = groups[s.category] || []).push(i);
  });
  Object.keys(groups).forEach(function (name) {
    var title = document.createElement('p');
    title.textContent = name;
    panel.appendChild(title);
    groups[name].forEach(function (i) {
      var item = document.createElement('button');
      item.type = 'button';
      item.className = 'jump-item';
      item.setAttribute('data-slide', i);
      item.innerHTML = '<span class="jump-icon" style="background:' + window.STOP_COLORS[i] + '">' + window.stopIconSvg(i) + '</span>';
      item.appendChild(document.createTextNode(i + '. ' + slides[i].text.headline));
      item.addEventListener('click', function () {
        setOpen(false);
        toggle.focus();
        storymap._storyslider.goTo(i);
      });
      panel.appendChild(item);
    });
  });

  function setOpen(open) {
    panel.hidden = !open;
    toggle.setAttribute('aria-expanded', String(open));
    if (!open) return;
    var now = String(storymap._storyslider ? storymap._storyslider.current_slide : 0);
    panel.querySelectorAll('.jump-item').forEach(function (item) {
      if (item.getAttribute('data-slide') === now) item.setAttribute('aria-current', 'true');
      else item.removeAttribute('aria-current');
    });
  }
  toggle.addEventListener('click', function () { setOpen(panel.hidden); });
  document.addEventListener('pointerdown', function (e) { if (!nav.contains(e.target)) setOpen(false); });
  nav.addEventListener('keydown', function (e) {
    e.stopPropagation();  // keep arrow keys from changing slides
    if (e.key === 'Escape') { setOpen(false); toggle.focus(); }
  });
  box.appendChild(nav);
};
