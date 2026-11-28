// Small colorful icons for each stop's map pin, keyed by slide index (1-10).
// Each icon is drawn on a 24x24 grid: color fills first, then white outlines on top.
// STOP_COLORS sets the pin's background and the color of the "Stop N of 10" label.

window.STOP_COLORS = {
  1: '#6B4F3A',  // Cherokee Caverns: stone brown
  2: '#D9622B',  // Liza Moz' Pottery: terracotta
  3: '#2E8BC0',  // Ice Chalet: ice blue
  4: '#1C2430',  // Rubik's Cube: navy (the cube supplies the color)
  5: '#E2558A',  // Phoenix Pharmacy: strawberry pink
  6: '#1F8A85',  // Sharp's Ridge: teal
  7: '#3A9D4F',  // Botanical Garden: leaf green
  8: '#7B52AB',  // Ancient Lore Village: storybook purple
  9: '#3F4B8C',  // House Mountain: mountain indigo
  10: '#D7263D'  // Lost Creek Flower Farm: tulip red
};

function fill(color, d) { return '<path d="' + d + '" fill="' + color + '" stroke="none"/>'; }

window.STOP_ICONS = {
  // 1. Cave mouth in a hillside, with stalactites
  1: fill('#2B1D12', 'M8 21v-3.5a4 4 0 0 1 8 0V21z') +
     '<path d="M2 21C2 11.5 6.5 5 12 5s10 6.5 10 16"/><path d="M8 21v-3.5a4 4 0 0 1 8 0V21"/><path d="M2 21h20"/><path d="M9.5 7.5v2M12 7v3M14.5 7.5v2"/>',

  // 2. Vase
  2: fill('#F6B48A', 'M10 6C7 7.5 5 10.5 5 14c0 4 3 7 7 7s7-3 7-7c0-3.5-2-6.5-5-8z') +
     '<path d="M9 3h6"/><path d="M10 3v3C7 7.5 5 10.5 5 14c0 4 3 7 7 7s7-3 7-7c0-3.5-2-6.5-5-8V3"/><path d="M5.5 13h13"/>',

  // 3. Ice skate
  3: fill('#CFEAF8', 'M6 3h5v6l6 2.5c1.8.7 3 2 3 4V16H6z') +
     '<path d="M6 3h5v6l6 2.5c1.8.7 3 2 3 4V16H6z"/><path d="M4 20h16"/><path d="M8 16v4M17 16v4"/>',

  // 4. Rubik's cube: yellow top, red and blue sides
  4: fill('#FFD23F', 'M12 2l9 5-9 5-9-5z') + fill('#E63946', 'M3 7l9 5v10l-9-5z') + fill('#1D6FE0', 'M21 7l-9 5v10l9-5z') +
     '<path d="M12 2l9 5v10l-9 5-9-5V7z"/><path d="M3 7l9 5 9-5M12 12v10"/><path d="M7.5 4.5l9 5M16.5 4.5l-9 5M7.5 9.5v10M3 12l9 5M16.5 9.5v10M12 17l9-5"/>',

  // 5. Ice-cream cone: strawberry scoop on a waffle cone
  5: fill('#FFD6E5', 'M6.5 10a5.5 5.5 0 0 1 11 0z') + fill('#F4C27A', 'M7 10h10l-5 11.5z') +
     '<path d="M6.5 10a5.5 5.5 0 0 1 11 0"/><path d="M5.5 10h13"/><path d="M7 10l5 11.5 5-11.5"/><path d="M9 14.5h6"/>',

  // 6. Binoculars with glassy lenses
  6: '<circle cx="6.5" cy="16" r="3.5" fill="#A7E3DE" stroke="none"/><circle cx="17.5" cy="16" r="3.5" fill="#A7E3DE" stroke="none"/>' +
     '<circle cx="6.5" cy="16" r="3.5"/><circle cx="17.5" cy="16" r="3.5"/><path d="M3.5 14L5.5 6H9l1 8M20.5 14L18.5 6H15l-1 8"/><path d="M10 15h4"/>',

  // 7. Leaf
  7: fill('#A8E6B8', 'M5 19C5 10.5 10 5 20 4c-.5 10-6 15-15 15z') +
     '<path d="M5 19C5 10.5 10 5 20 4c-.5 10-6 15-15 15z"/><path d="M5 19l8-8"/>',

  // 8. Round golden hobbit door
  8: fill('#F2C14E', 'M5 21v-8a7 7 0 0 1 14 0v8z') +
     '<path d="M5 21v-8a7 7 0 0 1 14 0v8"/><path d="M3 21h18"/><path d="M12 6v15"/><circle cx="14.5" cy="15" r=".9" fill="#ffffff"/>',

  // 9. Blue mountains with a snowcap
  9: fill('#A9C2E8', 'M2 20L9 7l4 6 3-4 6 11z') + fill('#ffffff', 'M7.2 10.3L9 7l1.8 3.3L9 12z') +
     '<path d="M2 20L9 7l4 6 3-4 6 11z"/><path d="M7.2 10.3L9 12l1.6-1.6"/>',

  // 10. Pink tulip with green leaves
  10: fill('#FFB3C1', 'M8 4l2 2.5L12 3l2 3.5L16 4v4a4 4 0 0 1-8 0z') +
      fill('#8BD17C', 'M12 18c-3 0-5-2-5-4.5 3 0 5 2 5 4.5zM12 18c3 0 5-2 5-4.5-3 0-5 2-5 4.5z') +
      '<path d="M12 21v-9"/><path d="M12 18c-3 0-5-2-5-4.5 3 0 5 2 5 4.5zM12 18c3 0 5-2 5-4.5-3 0-5 2-5 4.5z"/><path d="M8 4l2 2.5L12 3l2 3.5L16 4v4a4 4 0 0 1-8 0z"/>'
};

window.stopIconSvg = function (i) {
  var paths = window.STOP_ICONS[i];
  if (!paths) return '';
  return '<svg viewBox="0 0 24 24" fill="none" stroke="#ffffff" stroke-width="1.8" ' +
    'stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + paths + '</svg>';
};
