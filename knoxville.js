// Knoxville theme for the map: a Smokies-and-Sunsphere skyline along the bottom, an orange
// checkerboard along the top, and small illustrated landmarks. Styles are in theme.css.
(function () {
  var SUNSPHERE =
    '<g stroke="#3F6F6A" stroke-width="1.6" fill="none"><path d="M19 80L22 34M29 80L26 34M24 34V80"/>' +
    '<path d="M21.5 42L27 50M26.5 42L21 50M21 50L27.6 60M27 50L20.4 60M20.4 60L28.4 72M27.6 60L19.6 72" stroke-width="1"/></g>' +
    '<circle cx="24" cy="20" r="16" fill="#E9A91B"/><path d="M24 4a16 16 0 0 0-16 16 16 16 0 0 0 4 10.600C10 20 14 9 24 4z" fill="#FFD766"/>' +
    '<path d="M24 4a16 16 0 0 1 0 32c8-8 8-24 0-32z" fill="#C98408" opacity=".55"/>' +
    '<g stroke="#9A6404" stroke-width=".7" fill="none" opacity=".8"><path d="M8 20h32M10.500 12h27M10.500 28h27M24 4v32"/><ellipse cx="24" cy="20" rx="8" ry="16"/></g>';

  function svg(w, h, body) {
    return '<svg xmlns="http://www.w3.org/2000/svg" width="' + w + '" height="' + h + '" viewBox="0 0 ' + w + ' ' + h + '" aria-hidden="true">' + body + '</svg>';
  }

  var petal = '<path d="M17 17C9 13 9 4 14 3q3 0 3 3q0-3 3-3c5 1 5 10-3 14z" fill="#FFF4F6" stroke="#E79BB0" stroke-width="1"/>';
  var LANDMARKS = [
    { name: 'Sunsphere', at: [35.96194, -83.92333], size: [48, 80], art: svg(48, 80, SUNSPHERE) },
    { name: 'Neyland Stadium', at: [35.955, -83.925], size: [64, 44], art: svg(64, 44,
      '<ellipse cx="32" cy="22" rx="31" ry="21" fill="#6B7178"/><ellipse cx="32" cy="22" rx="27" ry="17.500" fill="#FF8200"/>' +
      '<ellipse cx="32" cy="22" rx="22" ry="13" fill="#E9ECEF"/><rect x="15" y="15" width="34" height="14" rx="1" fill="#3E8E41"/>' +
      '<g fill="#fff"><rect x="15" y="15" width="5" height="14"/><rect x="44" y="15" width="5" height="14"/></g>' +
      '<g fill="#FF8200"><path d="M15 15h2.500v3.500H15zM17.500 18.500H20V22h-2.500zM15 22h2.500v3.500H15zM17.500 25.500H20V29h-2.500zM44 15h2.500v3.500H44zM46.500 18.500H49V22h-2.500zM44 22h2.500v3.500H44zM46.500 25.500H49V29h-2.500z"/></g>' +
      '<path d="M26 15v14M32 15v14M38 15v14" stroke="#fff" stroke-width=".8"/>') },
    { name: 'Tennessee River', at: [35.9555, -83.9122], size: [52, 34], art: svg(52, 34,
      '<path d="M13 4h3v9h-3zM19 4h3v9h-3z" fill="#2B2F36"/><rect x="10" y="11" width="27" height="6" fill="#fff" stroke="#8A9099" stroke-width=".8"/>' +
      '<rect x="6" y="17" width="34" height="6" fill="#fff" stroke="#8A9099" stroke-width=".8"/><path d="M12 14h22M9 20h28" stroke="#FF8200" stroke-width="2" stroke-dasharray="2.500 2"/>' +
      '<path d="M2 23h41l-3 6H7z" fill="#58595B"/><circle cx="44" cy="22" r="6.500" fill="none" stroke="#C0392B" stroke-width="2"/><path d="M37.500 22h13M44 15.500v13M39.500 17.500l9 9M48.500 17.500l-9 9" stroke="#C0392B" stroke-width="1"/>' +
      '<path d="M1 31q4-3 8 0t8 0 8 0 8 0 8 0 8 0" fill="none" stroke="#4A90C2" stroke-width="2"/>') },
    { name: 'Dogwood Trail', at: [35.9345, -83.9625], size: [34, 34], art: svg(34, 34,
      [0, 90, 180, 270].map(function (a) { return '<g transform="rotate(' + a + ' 17 17)">' + petal + '</g>'; }).join('') +
      '<circle cx="17" cy="17" r="3.500" fill="#A9B83B"/>') }
  ];

  // Back ridge, middle ridge, front ridge, then downtown, the Sunsphere, the Henley Bridge and the river.
  var SKYLINE =
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 50 800 80" aria-hidden="true">' +
    '<g transform="translate(0 48) scale(1 .63)"><path d="M0 62C50 44 80 52 130 34s90 18 140 4 100-30 150-10 80 20 130 0 100-8 140 10 80 4 110 12v88H0z" fill="#A9BACB" opacity=".94"/>' +
    '<path d="M0 78c60-20 100-4 150-18s90 14 150 2 110-18 170 0 100-12 160-4 110 12 170 4v68H0z" fill="#7F96AB"/>' +
    '<path d="M0 98c70-18 130 0 200-10s130 6 210-2 140-10 210 2 120 0 180-4v46H0z" fill="#566E84"/></g>' +
    '<g transform="translate(0 28) scale(1 .75)"><path d="M330 112V84h22v28zM356 112V70h26v42zM386 112V90h18v22zM408 112V62h24v50zM436 112V78h30v34zM470 112V92h20v20zM548 112V88h22v24zM574 112V96h26v16z" fill="#34424F"/>' +
    '<path d="M361 76h16M361 82h16M361 88h16M413 70h14M413 77h14M413 84h14M441 85h20M441 92h20" stroke="#FFC46B" stroke-width="1.6" stroke-dasharray="2.500 3"/></g>' +
    '<g transform="translate(499 51) scale(.77)">' + SUNSPHERE + '</g>' +
    '<rect y="110" width="800" height="20" fill="#3F7CAC"/><path d="M0 117q10-4 20 0t20 0 20 0 20 0 20 0 20 0 20 0 20 0 20 0 20 0 20 0 20 0 20 0 20 0 20 0 20 0 20 0 20 0 20 0 20 0 20 0 20 0 20 0 20 0 20 0 20 0 20 0 20 0 20 0 20 0 20 0 20 0 20 0 20 0 20 0 20 0 20 0 20 0 20 0 20 0" fill="none" stroke="#8FBEDF" stroke-width="1.200"/>' +
    '<path d="M610 100h190v4H610z" fill="#E8E2D6"/><path d="M612 118a21 15 0 0 1 42 0M658 118a21 15 0 0 1 42 0M704 118a21 15 0 0 1 42 0M750 118a21 15 0 0 1 42 0" fill="none" stroke="#E8E2D6" stroke-width="3.500"/>' +
    '</svg>';

  // A zoom slider on the map, shown only on the first slide.
  function addZoomSlider(storymap, map, box) {
    var DOWNTOWN = [35.9626, -83.9207];
    var el = document.createElement('div');
    el.className = 'knox-zoom';
    el.innerHTML = '<button type="button" aria-label="Zoom out">&minus;</button>' +
      '<input type="range" min="8" max="16" step="1" aria-label="Zoom the map in and out">' +
      '<button type="button" aria-label="Zoom in">+</button>';
    box.appendChild(el);
    var range = el.querySelector('input'), buttons = el.querySelectorAll('button');

    // Keep the map from dragging, and the tour from changing slides, while the slider is in use.
    ['mousedown', 'touchstart', 'touchmove', 'pointerdown', 'click', 'dblclick', 'wheel', 'keydown', 'keyup'].forEach(function (name) {
      el.addEventListener(name, function (e) { e.stopPropagation(); });
    });

    // Zoom around downtown while it's in view; otherwise around the middle of the visible map.
    function zoomTo(z) {
      z = Math.max(+range.min, Math.min(+range.max, z));
      range.value = z;
      if (z === map.getZoom()) return;
      var size = map.getSize();
      var wide = window.innerWidth > 600;
      var visible = wide ? size.x / 2 : size.x;
      var p = map.latLngToContainerPoint(DOWNTOWN);
      var inView = p.x > 0 && p.x < visible && p.y > 0 && p.y < size.y;
      map.setZoomAround(inView ? p : map.getSize().divideBy(2).subtract([wide ? size.x / 4 : 0, 0]), z);
    }
    range.addEventListener('input', function () { zoomTo(+range.value); });
    buttons[0].addEventListener('click', function () { zoomTo(+range.value - 1); });
    buttons[1].addEventListener('click', function () { zoomTo(+range.value + 1); });

    var dragging = false;
    range.addEventListener('pointerdown', function () { dragging = true; });
    window.addEventListener('pointerup', function () { if (dragging) { dragging = false; zoomTo(+range.value); } });
    map.on('zoomend', function () {
      if (dragging) { zoomTo(+range.value); } else { range.value = map.getZoom(); }
    });
    range.value = map.getZoom();

    setInterval(function () {
      var first = storymap._storyslider.current_slide === 0;
      el.style.display = first ? '' : 'none';
      box.classList.toggle('knox-first', first);
    }, 200);
  }

  window.addKnoxvilleTheme = function (storymap) {
    var tries = 0;
    var timer = setInterval(function () {
      var map = storymap._map && storymap._map._map;
      var pin = map && Object.keys(map._layers).map(function (k) { return map._layers[k]; })
        .filter(function (l) { return l._icon && l._latlng; })[0];
      if (!pin) { if (++tries > 60) clearInterval(timer); return; }
      clearInterval(timer);

      var box = map.getContainer();
      [['knox-skyline', SKYLINE], ['knox-checker', '']].forEach(function (x) {
        var el = document.createElement('div');
        el.className = x[0];
        el.innerHTML = x[1];
        box.appendChild(el);
      });

      // StoryMapJS keeps Leaflet private, so borrow its marker and icon classes from a pin.
      var Marker = pin.constructor, Icon = pin.options.icon.constructor;
      LANDMARKS.forEach(function (m) {
        new Marker(m.at, {
          icon: new Icon({ className: 'knox-landmark', iconSize: m.size, iconAnchor: [m.size[0] / 2, m.size[1]],
            html: m.art + '<span>' + m.name + '</span>' }),
          clickable: false, keyboard: false, zIndexOffset: -100000
        }).addTo(map);
      });
      function setZoom() { box.classList.toggle('knox-far', map.getZoom() < 13); }
      map.on('zoomend', setZoom);
      setZoom();
      addZoomSlider(storymap, map, box);
    }, 250);
  };
})();
