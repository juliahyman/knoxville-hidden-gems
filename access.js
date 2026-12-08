// Accessibility fixes for StoryMapJS: photo descriptions for screen readers, buttons that work
// from the keyboard, and Tab skipping the slides that are off screen.
(function () {
  function makeButton(el, label) {
    if (el.getAttribute('role') === 'button') return;
    el.setAttribute('role', 'button');
    el.tabIndex = 0;
    if (label) el.setAttribute('aria-label', label);
    el.addEventListener('keydown', function (e) {
      if (e.key !== 'Enter' && e.key !== ' ') return;
      e.preventDefault();
      e.stopPropagation();
      el.click();
    });
  }

  // Safe to call repeatedly.
  window.improveAccess = function (storymap, slides) {
    var now = storymap._storyslider ? storymap._storyslider.current_slide : -1;
    document.querySelectorAll('.vco-slide').forEach(function (el, i) {
      if (now >= 0 && el.inert !== (i !== now)) el.inert = i !== now;
      var img = el.querySelector('img.vco-media-image, .vco-media img');
      var caption = slides[i] && slides[i].media && slides[i].media.caption;
      if (img && caption && img.alt !== caption) img.alt = caption;
    });
    document.querySelectorAll('.vco-menubar-button').forEach(function (el, i) {
      makeButton(el, ['Map overview', 'Back to beginning'][i]);
    });
    document.querySelectorAll('.vco-slidenav-next').forEach(function (el) { makeButton(el, 'Next stop'); });
    document.querySelectorAll('.vco-slidenav-previous').forEach(function (el) { makeButton(el, 'Previous stop'); });
    document.querySelectorAll('.vco-slide-calltoaction-button-text').forEach(function (el) { makeButton(el); });
  };
})();
