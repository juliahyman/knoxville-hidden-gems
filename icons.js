// Small colorful icons for each stop's map pin, keyed by slide index (1-15).
// Each icon is drawn on a 24x24 grid: color fills first, then white outlines on top.
// STOP_COLORS sets the pin's background and the color of the "Stop N of 15" label.

window.STOP_COLORS = {
  1: '#8E2C5A',  // Painting with a Twist: wine
  2: '#6B4F3A',  // Cherokee Caverns: stone brown
  3: '#D9622B',  // Liza Moz' Pottery: terracotta
  4: '#6F7A1F',  // Holy Land Market: olive
  5: '#2E8BC0',  // Ice Chalet: ice blue
  6: '#1C2430',  // Rubik's Cube: navy (the cube supplies the color)
  7: '#E2558A',  // Phoenix Pharmacy: strawberry pink
  8: '#1F8A85',  // Sharp's Ridge: teal
  9: '#A87A00',  // Lost and Found Records: mustard
  10: '#24663A', // The Barn at Beverly: fairway green
  11: '#3A9D4F',  // Botanical Garden: leaf green
  12: '#7B52AB',  // Ancient Lore Village: storybook purple
  13: '#3F4B8C',  // House Mountain: mountain indigo
  14: '#4F6F8F',  // Seven Islands: heron blue-gray
  15: '#D7263D'  // Lost Creek Flower Farm: tulip red
};

function fill(color, d) { return '<path d="' + d + '" fill="' + color + '" stroke="none"/>'; }

window.STOP_ICONS = {
  // 1. Artist's palette with paint dabs
  1: fill('#F6D6E4', 'M12 3C7 3 3 6.6 3 11.5S6.8 21 11 21c1.5 0 2-1 2-2s-.8-1.5-.8-2.5 1-2 2.3-2H17c2.5 0 4-1.7 4-4C21 6.3 17 3 12 3z') +
     '<circle cx="7.5" cy="11" r="1.5" fill="#E63946" stroke="none"/><circle cx="10" cy="7" r="1.5" fill="#FFD23F" stroke="none"/><circle cx="14.5" cy="7" r="1.5" fill="#1D6FE0" stroke="none"/><circle cx="17.5" cy="10.5" r="1.5" fill="#3A9D4F" stroke="none"/>' +
     '<path d="M12 3C7 3 3 6.6 3 11.5S6.8 21 11 21c1.5 0 2-1 2-2s-.8-1.5-.8-2.5 1-2 2.3-2H17c2.5 0 4-1.7 4-4C21 6.3 17 3 12 3z"/>',

  // 2. Cave mouth in a hillside, with stalactites
  2: fill('#2B1D12', 'M8 21v-3.5a4 4 0 0 1 8 0V21z') +
     '<path d="M2 21C2 11.5 6.5 5 12 5s10 6.5 10 16"/><path d="M8 21v-3.5a4 4 0 0 1 8 0V21"/><path d="M2 21h20"/><path d="M9.5 7.5v2M12 7v3M14.5 7.5v2"/>',

  // 3. Vase
  3: fill('#F6B48A', 'M10 6C7 7.5 5 10.5 5 14c0 4 3 7 7 7s7-3 7-7c0-3.5-2-6.5-5-8z') +
     '<path d="M9 3h6"/><path d="M10 3v3C7 7.5 5 10.5 5 14c0 4 3 7 7 7s7-3 7-7c0-3.5-2-6.5-5-8V3"/><path d="M5.5 13h13"/>',

  // 4. Olive branch with two olives
  4: fill('#C9E29A', 'M8.5 15.5c-3 .2-4.7-1.2-5.3-2.8 2.6-.7 4.6.2 5.3 2.8zM13.5 10.5c-.2-3 1.2-4.7 2.8-5.3.7 2.6-.2 4.6-2.8 5.3z') +
     '<ellipse cx="12" cy="15.5" rx="2" ry="2.8" transform="rotate(-40 12 15.5)" fill="#3E4A12" stroke="none"/><ellipse cx="18" cy="10" rx="2" ry="2.8" transform="rotate(-40 18 10)" fill="#3E4A12" stroke="none"/>' +
     '<path d="M3 21C8 16 14 10 21 3"/><path d="M8.5 15.5c-3 .2-4.7-1.2-5.3-2.8 2.6-.7 4.6.2 5.3 2.8zM13.5 10.5c-.2-3 1.2-4.7 2.8-5.3.7 2.6-.2 4.6-2.8 5.3z"/>' +
     '<ellipse cx="12" cy="15.5" rx="2" ry="2.8" transform="rotate(-40 12 15.5)"/><ellipse cx="18" cy="10" rx="2" ry="2.8" transform="rotate(-40 18 10)"/>',

  // 5. Ice skate
  5: fill('#CFEAF8', 'M6 3h5v6l6 2.5c1.8.7 3 2 3 4V16H6z') +
     '<path d="M6 3h5v6l6 2.5c1.8.7 3 2 3 4V16H6z"/><path d="M4 20h16"/><path d="M8 16v4M17 16v4"/>',

  // 6. Rubik's cube: yellow top, red and blue sides
  6: fill('#FFD23F', 'M12 2l9 5-9 5-9-5z') + fill('#E63946', 'M3 7l9 5v10l-9-5z') + fill('#1D6FE0', 'M21 7l-9 5v10l9-5z') +
     '<path d="M12 2l9 5v10l-9 5-9-5V7z"/><path d="M3 7l9 5 9-5M12 12v10"/><path d="M7.5 4.5l9 5M16.5 4.5l-9 5M7.5 9.5v10M3 12l9 5M16.5 9.5v10M12 17l9-5"/>',

  // 7. Ice-cream cone: strawberry scoop on a waffle cone
  7: fill('#FFD6E5', 'M6.5 10a5.5 5.5 0 0 1 11 0z') + fill('#F4C27A', 'M7 10h10l-5 11.5z') +
     '<path d="M6.5 10a5.5 5.5 0 0 1 11 0"/><path d="M5.5 10h13"/><path d="M7 10l5 11.5 5-11.5"/><path d="M9 14.5h6"/>',

  // 8. Binoculars with glassy lenses
  8: '<circle cx="6.5" cy="16" r="3.5" fill="#A7E3DE" stroke="none"/><circle cx="17.5" cy="16" r="3.5" fill="#A7E3DE" stroke="none"/>' +
     '<circle cx="6.5" cy="16" r="3.5"/><circle cx="17.5" cy="16" r="3.5"/><path d="M3.5 14L5.5 6H9l1 8M20.5 14L18.5 6H15l-1 8"/><path d="M10 15h4"/>',

  // 9. Vinyl record with a yellow label
  9: '<circle cx="12" cy="12" r="9" fill="#1A1A1A" stroke="none"/><circle cx="12" cy="12" r="3.2" fill="#FFD166" stroke="none"/>' +
     '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="6.2" stroke-width="1"/><circle cx="12" cy="12" r="3.2"/><circle cx="12" cy="12" r=".8" fill="#ffffff"/>',

  // 10. Golf flag on a green
  10: fill('#9BE09B', 'M3 20.5c2-2.5 5.5-3.5 9-3.5s7 1 9 3.5z') + fill('#FF5A5F', 'M10 3l8 3-8 3z') +
      '<path d="M3 20.5c2-2.5 5.5-3.5 9-3.5s7 1 9 3.5z"/><path d="M10 3l8 3-8 3"/><path d="M10 3v15"/><circle cx="15.5" cy="15" r="1.2" fill="#ffffff"/>',

  // 11. Leaf
  11: fill('#A8E6B8', 'M5 19C5 10.5 10 5 20 4c-.5 10-6 15-15 15z') +
     '<path d="M5 19C5 10.5 10 5 20 4c-.5 10-6 15-15 15z"/><path d="M5 19l8-8"/>',

  // 12. Round golden hobbit door
  12: fill('#F2C14E', 'M5 21v-8a7 7 0 0 1 14 0v8z') +
     '<path d="M5 21v-8a7 7 0 0 1 14 0v8"/><path d="M3 21h18"/><path d="M12 6v15"/><circle cx="14.5" cy="15" r=".9" fill="#ffffff"/>',

  // 13. Blue mountains with a snowcap
  13: fill('#A9C2E8', 'M2 20L9 7l4 6 3-4 6 11z') + fill('#ffffff', 'M7.2 10.3L9 7l1.8 3.3L9 12z') +
     '<path d="M2 20L9 7l4 6 3-4 6 11z"/><path d="M7.2 10.3L9 12l1.6-1.6"/>',

  // 14. Perched songbird
  14: fill('#BFD7EA', 'M5 15c0-4.5 3.5-8 8-8 1.5 0 2.7.6 3.5 1.5L20 9l-3 1.5c.3 4.5-3 8.5-8 8.5H4z') +
      '<path d="M5 15c0-4.5 3.5-8 8-8 1.5 0 2.7.6 3.5 1.5L20 9l-3 1.5c.3 4.5-3 8.5-8 8.5H4z"/><path d="M8 14.5c2 0 4-1 5-3"/><path d="M7 22h11"/><path d="M10 19v3M13 18.5v3.5"/><circle cx="14.5" cy="10" r=".8" fill="#ffffff"/>',

  // 15. Pink tulip with green leaves
  15: fill('#FFB3C1', 'M8 4l2 2.5L12 3l2 3.5L16 4v4a4 4 0 0 1-8 0z') +
      fill('#8BD17C', 'M12 18c-3 0-5-2-5-4.5 3 0 5 2 5 4.5zM12 18c3 0 5-2 5-4.5-3 0-5 2-5 4.5z') +
      '<path d="M12 21v-9"/><path d="M12 18c-3 0-5-2-5-4.5 3 0 5 2 5 4.5zM12 18c3 0 5-2 5-4.5-3 0-5 2-5 4.5z"/><path d="M8 4l2 2.5L12 3l2 3.5L16 4v4a4 4 0 0 1-8 0z"/>'
};

window.stopIconSvg = function (i) {
  var paths = window.STOP_ICONS[i];
  if (!paths) return '';
  return '<svg viewBox="0 0 24 24" fill="none" stroke="#ffffff" stroke-width="1.8" ' +
    'stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + paths + '</svg>';
};
