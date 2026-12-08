// A background pattern for each slide, drawn from what the place is known for.
// Keyed by slide number (0 = title, 16 = credits). If you add or reorder stops, update SLIDES below.
(function () {
  // ---- Small drawings, each centered on 0,0 and about 45px wide ----
  function line(d) { return '<path d="' + d + '"/>'; }
  function solid(d, color) { return '<path d="' + d + '" fill="' + (color || 'currentColor') + '" stroke="none"/>'; }
  function dot(x, y, r) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="currentColor" stroke="none"/>'; }
  function ring(x, y, r) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '"/>'; }
  function spin(n, art) {
    var out = '';
    for (var k = 0; k < n; k++) out += '<g transform="rotate(' + (360 / n) * k + ')">' + art + '</g>';
    return out;
  }
  function cube(top, left, right) {
    return solid('M0 -24L21 -12L0 0L-21 -12Z', top) + solid('M-21 -12L0 0V24L-21 12Z', left) + solid('M21 -12L0 0V24L21 12Z', right) +
      '<path stroke="#fff" stroke-width="1.5" d="M-7 -20L14 -8M-14 -16L7 -4M7 -20L-14 -8M14 -16L-7 -4M-14 -8V16M-7 -4V20M14 -8V16M7 -4V20M-21 -4L0 8L21 -4M-21 4L0 16L21 4M-21 -12L0 0L21 -12M0 0V24"/>';
  }

  var A = {
    sunsphere: solid('M-13 -10A13 13 0 1 1 13 -10A13 13 0 1 1 -13 -10Z') + line('M-4 3L-8 26M4 3L8 26M-5 11L7 19M5 11L-7 19'),
    dogwood: spin(4, line('M0 0C-10 -6 -10 -19 -4 -20Q0 -20 0 -16Q0 -20 4 -20C10 -19 10 -6 0 0Z')) + dot(0, 0, 3),
    checker: solid('M-16 -16h8v8h-8zM0 -16h8v8h-8zM-8 -8h8v8h-8zM8 -8h8v8h-8zM-16 0h8v8h-8zM0 0h8v8h-8zM-8 8h8v8h-8zM8 8h8v8h-8z'),
    mountain: line('M-28 16L-9 -16L2 0L10 -10L28 16Z') + line('M-14 -7L-9 -3L-4 -8'),
    bat: solid('M0 7C-4 1 -8 1 -12 5C-14 -1 -20 -1 -26 3C-22 -10 -12 -12 -5 -8L-3 -13L0 -9L3 -13L5 -8C12 -12 22 -10 26 3C20 -1 14 -1 12 5C8 1 4 1 0 7Z'),
    stalactite: solid('M-30 -22H30L25 -8L20 -22L12 10L5 -22L0 -4L-6 -22L-14 18L-21 -22L-26 -6Z'),
    stalagmite: solid('M-28 20H28L22 6L16 20L8 -12L0 20L-6 2L-12 20L-20 -2Z'),
    drop: line('M0 -11C5 -3 7 1 7 4A7 7 0 0 1 -7 4C-7 1 -5 -3 0 -11Z'),
    mug: line('M-16 -14H10V10Q10 16 4 16H-10Q-16 16 -16 10Z') + line('M10 -8H15Q20 -8 20 -1T14 7H10') + dot(-9, 0, 2.5) + dot(-3, 5, 2.5) + dot(3, -2, 2.5),
    steam: line('M-14 -10H10V8Q10 14 4 14H-8Q-14 14 -14 8Z') + line('M10 -5H14Q19 -5 19 0T13 6H10') + line('M-7 -15Q-10 -19 -7 -23M2 -15Q-1 -19 2 -23'),
    vase: line('M-7 -22H7M-4 -22V-13C-12 -9 -15 0 -12 10Q-9 19 0 19T12 10C15 0 12 -9 4 -13V-22') + line('M-13 2L-7 -3L0 2L7 -3L13 2'),
    brush: line('M-18 18L4 -4') + solid('M2 -2C4 -12 10 -20 20 -22C19 -12 12 -4 4 -4Z'),
    splat: dot(0, 0, 9) + dot(13, -5, 4) + dot(-11, -10, 3) + dot(-9, 11, 4) + dot(9, 12, 2.5),
    star8: '<rect x="-20" y="-20" width="40" height="40"/><rect x="-20" y="-20" width="40" height="40" transform="rotate(45)"/>' + spin(8, line('M0 -9L5 -14')) + ring(0, 0, 8),
    olive: line('M-20 18Q2 8 20 -18') + solid('M-8 12C-18 12 -22 4 -22 0C-12 0 -8 4 -8 12ZM6 0C-2 -6 -2 -14 0 -18C8 -12 9 -6 6 0Z') + '<ellipse cx="6" cy="12" rx="5" ry="7" transform="rotate(-35 6 12)"/><ellipse cx="18" cy="0" rx="5" ry="7" transform="rotate(-35 18 0)"/>',
    snow: spin(6, line('M0 0V-22M0 -14L-6 -20M0 -14L6 -20M0 -7L-4 -11M0 -7L4 -11')),
    flake: spin(6, line('M0 0V-11M0 -6L-3 -9M0 -6L3 -9')),
    skate: line('M-16 -20H-5V-8L10 -3Q18 0 18 8V10H-16Z') + line('M-20 19H17Q21 19 22 15M-11 10V19M12 10V19'),
    cubeA: cube('#E8B500', '#D62839', '#1D5FC4'),
    cubeB: cube('#E9E9E9', '#1F9D55', '#F07F13'),
    cone: line('M-11 -2H11L0 24Z') + line('M-13 -2A13 13 0 0 1 13 -2Z') + dot(0, -18, 3.5) + line('M-7 6L3 17M7 6L-3 17'),
    soda: line('M-13 -14H13L8 20H-8Z') + line('M2 -14L9 -27H15') + line('M-11 -5Q-5 -9 0 -5T11 -5') + ring(-3, 4, 2) + ring(3, 11, 2),
    cross: line('M-5 -14H5V-5H14V5H5V14H-5V5H-14V-5H-5Z'),
    sprinkles: line('M-14 -8l5 5M2 -13l0 7M12 2l-6 3M-8 10l6 -3M8 14l4 -5'),
    gull: line('M-20 2Q-10 -12 0 2Q10 -12 20 2'),
    gullSmall: line('M-11 1Q-5 -7 0 1Q5 -7 11 1'),
    star5: solid('M0 -15L4 -5L15 -5L6 2L9 13L0 6L-9 13L-6 2L-15 -5L-4 -5Z'),
    pine: solid('M0 -24L9 -9H5L13 4H7L16 17H3V24H-3V17H-16L-7 4H-13L-5 -9H-9Z'),
    vinyl: ring(0, 0, 25) + ring(0, 0, 20) + ring(0, 0, 15) + dot(0, 0, 9) + '<circle r="2" fill="#fff" stroke="none"/>',
    notes: line('M-7 12V-14L11 -18V8') + '<ellipse cx="-11" cy="12" rx="5" ry="4" fill="currentColor"/><ellipse cx="7" cy="8" rx="5" ry="4" fill="currentColor"/>' + line('M-7 -8L11 -12'),
    note: line('M3 10V-14Q10 -10 10 -3') + '<ellipse cx="-1" cy="11" rx="5" ry="4" fill="currentColor"/>',
    book: line('M0 -10C-8 -16 -18 -16 -25 -13V13C-18 10 -8 10 0 16C8 10 18 10 25 13V-13C18 -16 8 -16 0 -10ZM0 -10V16') + line('M-19 -6Q-12 -8 -6 -5M-19 1Q-12 -1 -6 2M19 -6Q12 -8 6 -5M19 1Q12 -1 6 2'),
    mushroom: solid('M-18 2C-18 -20 18 -20 18 2Z') + line('M-6 2V15Q0 20 6 15V2') + '<g fill="#fff" stroke="none"><circle cx="-8" cy="-5" r="3"/><circle cx="3" cy="-10" r="3"/><circle cx="10" cy="-3" r="2.5"/></g>',
    sparkle: solid('M0 -13Q1 -1 13 0Q1 1 0 13Q-1 1 -13 0Q-1 -1 0 -13Z'),
    flag: line('M-6 -24V18') + solid('M-6 -24L16 -16L-6 -8Z') + '<ellipse cx="-6" cy="19" rx="14" ry="4"/>',
    ball: ring(0, 0, 14) + dot(-5, -5, 1.5) + dot(1, -7, 1.5) + dot(6, -3, 1.5) + dot(-7, 1, 1.5) + dot(-1, -1, 1.5) + dot(4, 4, 1.5) + dot(-3, 6, 1.5),
    tee: solid('M-7 -10H7L2 -4V12L0 16L-2 12V-4Z'),
    barn: line('M-20 18V-4L-13 -15L0 -22L13 -15L20 -4V18Z') + line('M-8 18V2H8V18M-8 2L8 18M8 2L-8 18') + line('M-4 -10H4'),
    leaf: line('M-16 16C-16 -8 -2 -18 18 -18C18 4 8 16 -16 16ZM-16 16L8 -8M-6 6V-4M-1 1H9'),
    sprig: line('M0 20V-18') + solid('M0 10C-12 10 -16 2 -16 -2C-6 -2 0 2 0 10ZM0 2C12 2 16 -6 16 -10C6 -10 0 -6 0 2Z'),
    flower: spin(5, line('M0 -3C-9 -8 -7 -20 0 -20C7 -20 9 -8 0 -3Z')) + dot(0, 0, 4),
    stones: line('M-28 -8H28M-28 4H28M-28 16H28M-14 -8V4M10 -8V4M-22 4V16M0 4V16M20 4V16'),
    door: ring(0, 0, 22) + ring(0, 0, 17) + line('M0 -17V17M-9 -14V14M9 -14V14') + dot(4, 1, 2.5),
    key: ring(0, -14, 8) + line('M0 -6V20M0 12H8M0 19H6'),
    contour: line('M-34 8Q-18 -22 4 -14T34 2M-30 16Q-14 -10 4 -4T32 10M-24 22Q-10 2 4 6T28 18'),
    bird: solid('M-18 6C-17 -8 -6 -16 6 -15C10 -15 14 -12 16 -9L24 -7L17 -3C17 10 6 18 -8 17L-24 20Z') + '<circle cx="10" cy="-8" r="1.800" fill="#fff" stroke="none"/><path stroke="#fff" d="M-10 5Q0 6 6 -2"/>',
    wave: line('M-30 -5Q-22 -14 -15 -5T0 -5T15 -5T30 -5M-30 6Q-22 -3 -15 6T0 6T15 6T30 6'),
    feather: line('M-16 20L14 -16M-10 12C-14 -6 0 -22 20 -24C22 -6 10 10 -10 12ZM-4 5L-7 -3M2 -2L-1 -11M-2 3L7 4M5 -6L14 -5'),
    zinnia: spin(12, '<ellipse cx="0" cy="-17" rx="4.500" ry="8"/>') + spin(8, '<ellipse cx="0" cy="-8" rx="3" ry="5" fill="currentColor" stroke="none"/>') + dot(0, 0, 3),
    daisy: spin(8, '<ellipse cx="0" cy="-9" rx="3" ry="5"/>') + dot(0, 0, 3),
    pin: line('M0 22C-14 4 -15 -2 -15 -8A15 15 0 0 1 15 -8C15 -2 14 4 0 22Z') + ring(0, -8, 5),
    compass: ring(0, 0, 22) + solid('M0 -17L5 0L0 17L-5 0Z') + line('M-18 0H-13M18 0H13')
  };

  // [color, four drawings per tile, optional background strength (0.15 if left out)]
  var SLIDES = [
    ['#E06F00', 'sunsphere', 'dogwood', 'mountain', 'checker'],     // Title: Knoxville
    ['#6B4F3A', 'stalactite', 'bat', 'stalagmite', 'drop'],         // Cherokee Caverns
    ['#7B2CBF', 'vase', 'splat', 'mug', 'brush', 0.15],             // Liza Moz' Pottery
    ['#6F7A1F', 'star8', 'olive', 'star8', 'olive'],                // Holy Land Market
    ['#2E8BC0', 'snow', 'flake', 'skate', 'snow'],                  // Ice Chalet
    ['#1C2430', 'cubeA', 'cubeB', 'cubeB', 'cubeA'],                // Rubik's Cube
    ['#D6447A', 'cone', 'sprinkles', 'soda', 'cross'],              // Phoenix Pharmacy
    ['#1F8A85', 'gull', 'star5', 'mountain', 'gullSmall'],          // Sharp's Ridge
    ['#A87A00', 'vinyl', 'note', 'vinyl', 'notes'],                 // Lost and Found Records
    ['#8E2C5A', 'book', 'sparkle', 'mushroom', 'steam'],            // Fable Hollow
    ['#24663A', 'flag', 'tee', 'barn', 'ball'],                     // The Barn at Beverly
    ['#3A9D4F', 'leaf', 'flower', 'sprig', 'stones'],               // Botanical Garden
    ['#7B52AB', 'door', 'sparkle', 'mushroom', 'key'],              // Ancient Lore Village
    ['#3F4B8C', 'mountain', 'contour', 'pine', 'contour'],          // House Mountain
    ['#4F6F8F', 'bird', 'wave', 'feather', 'wave'],                 // Seven Islands
    ['#D7263D', 'zinnia', 'daisy', 'zinnia', 'sprig'],              // Lost Creek Flower Farm
    ['#5A6472', 'pin', 'checker', 'compass', 'sunsphere']           // Sources & Credits
  ];

  function tint(hex, amount) {
    return 'rgb(' + [1, 3, 5].map(function (k) {
      return Math.round(255 + (parseInt(hex.slice(k, k + 2), 16) - 255) * amount);
    }).join(',') + ')';
  }
  function tile(s) {
    function put(name, x, y, turn) { return '<g transform="translate(' + x + ' ' + y + ') rotate(' + turn + ')">' + A[name] + '</g>'; }
    var upright = /sunsphere|mountain|stalactite|stalagmite|cube|barn|flag|door|mushroom|pine|checker|cone|soda|wave|stones|contour/;
    function turn(name, deg) { return upright.test(name) ? 0 : deg; }
    var art = put(s[1], 42, 42, turn(s[1], -8)) + put(s[2], 126, 42, turn(s[2], 10)) + put(s[3], 126, 126, turn(s[3], 8)) + put(s[4], 42, 126, turn(s[4], -10));
    var svg = '<svg xmlns="http://www.w3.org/2000/svg" width="168" height="168" viewBox="0 0 168 168"><g opacity=".42" color="' + s[0] +
      '" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round">' + art + '</g></svg>';
    return 'url("data:image/svg+xml,' + encodeURIComponent(svg).replace(/'/g, '%27') + '")';
  }

  window.addSlidePatterns = function (storymap) {
    var root = document.getElementById('storymap-embed'), last = -1;
    setInterval(function () {
      var slider = storymap._storyslider;
      if (!slider || slider.current_slide === last) return;
      last = slider.current_slide;
      var s = SLIDES[last] || SLIDES[0];
      root.style.setProperty('--slide-bg', tint(s[0], s[5] || 0.15));
      root.style.setProperty('--slide-pattern', tile(s));
    }, 150);
  };
})();
