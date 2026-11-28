// Small line icons for each stop's map pin, keyed by slide index (1-10).
// Drawn on a 24x24 grid; stroke color comes from the pin's CSS `color`.
window.STOP_ICONS = {
  // 1. Historic Cherokee Caverns: cave mouth in a hillside
  1: '<path d="M2 21C2 11.5 6.5 5 12 5s10 6.5 10 16"/><path d="M8 21v-3.5a4 4 0 0 1 8 0V21"/><path d="M2 21h20"/><path d="M9.5 7.5v2M12 7v3M14.5 7.5v2"/>',
  // 2. Liza Moz' Paint Your Own Pottery: vase
  2: '<path d="M9 3h6"/><path d="M10 3v3C7 7.5 5 10.5 5 14c0 4 3 7 7 7s7-3 7-7c0-3.5-2-6.5-5-8V3"/><path d="M5.5 13h13"/>',
  // 3. Ice Chalet: ice skate
  3: '<path d="M6 3h5v6l6 2.5c1.8.7 3 2 3 4V16H6z"/><path d="M4 20h16"/><path d="M8 16v4M17 16v4"/>',
  // 4. World's Largest Rubik's Cube: isometric cube with a grid
  4: '<path d="M12 2l9 5v10l-9 5-9-5V7z"/><path d="M3 7l9 5 9-5M12 12v10"/><path d="M7.5 4.5l9 5M16.5 4.5l-9 5M7.5 9.5v10M3 12l9 5M16.5 9.5v10M12 17l9-5"/>',
  // 5. The Phoenix Pharmacy & Fountain: ice-cream cone
  5: '<path d="M6.5 10a5.5 5.5 0 0 1 11 0"/><path d="M5.5 10h13"/><path d="M7 10l5 11.5 5-11.5"/><path d="M9 14.5h6"/>',
  // 6. Sharp's Ridge: binoculars (birding)
  6: '<circle cx="6.5" cy="16" r="3.5"/><circle cx="17.5" cy="16" r="3.5"/><path d="M3.5 14L5.5 6H9l1 8M20.5 14L18.5 6H15l-1 8"/><path d="M10 15h4"/>',
  // 7. Knoxville Botanical Garden & Arboretum: leaf
  7: '<path d="M5 19C5 10.5 10 5 20 4c-.5 10-6 15-15 15z"/><path d="M5 19l8-8"/>',
  // 8. Ancient Lore Village: round hobbit door
  8: '<path d="M5 21v-8a7 7 0 0 1 14 0v8"/><path d="M3 21h18"/><path d="M12 6v15"/><circle cx="14.5" cy="15" r=".6" fill="currentColor"/>',
  // 9. House Mountain: mountain peaks
  9: '<path d="M2 20L9 7l4 6 3-4 6 11z"/><path d="M7.2 10.3L9 12l1.6-1.6"/>',
  // 10. Lost Creek Flower Farm: tulip
  10: '<path d="M12 21v-9"/><path d="M12 18c-3 0-5-2-5-4.5 3 0 5 2 5 4.5zM12 18c3 0 5-2 5-4.5-3 0-5 2-5 4.5z"/><path d="M8 4l2 2.5L12 3l2 3.5L16 4v4a4 4 0 0 1-8 0z"/>'
};

window.stopIconSvg = function (i) {
  var paths = window.STOP_ICONS[i];
  if (!paths) return '';
  return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" ' +
    'stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + paths + '</svg>';
};
