# Knoxville's Hidden Gems

An interactive [StoryMapJS](https://storymap.knightlab.com/) tour of 15 off-the-beaten-path places around Knoxville, Tennessee, hosted on GitHub Pages.

**Live site:** https://juliahyman.github.io/knoxville-hidden-gems/

## Files

- `index.html` loads StoryMapJS from Knight Lab's CDN and renders `storymap.json`.
- `theme.css` holds the visual design (fonts, colors, numbered pins, buttons). Change the colors in the `:root` block at the top.
- `icons.js` holds the small line icon drawn on each stop's map pin (cave, vase, skate, and so on), keyed by slide number. If you add or reorder stops, update this file too.
- `patterns.js` draws the background pattern behind each slide's text, keyed by slide number.
- `jump.js` adds the "Jump to a stop" menu, grouped by each stop's `category` in `storymap.json`.
- `share.js` adds the "Share" button on each stop.
- `access.js` adds screen-reader and keyboard support.
- `knoxville.js` adds the Knoxville map theme: the Smokies and Sunsphere skyline, the orange checkerboard and the illustrated landmarks.
- `storymap.json` holds the story: one slide per place, with text, location, zoom and photo.
- `images/` holds the photos from the original story, resized to 1200x800 (3:2) so every slide lays out the same way.

## Editing

Edit `storymap.json` directly, update the "Last revised" date at the end of that stop's text (and the site date on the last slide), commit, and push. GitHub Pages redeploys in about a minute. Link to a specific stop with `?start_at_slide=N` (0 is the title slide).

## Credits

Photo credits appear on each slide. Map data is © OpenStreetMap contributors.
