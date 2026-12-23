// What is liquid glass here: the tray, the map's controls and popups, the
// dialogs and the toast. The weather cards are content, so they stay plain.

import { startGlass } from "./glass-page.js";

startGlass({
  lens: [
    ".tray-tab",
    ".glass-btn",
    ".map-status",
    ".map-note",
    ".map-controls .segmented",
    ".map-controls .toggle-btn",
    ".timeline",
    ".maplibregl-ctrl-group",
    ".maplibregl-popup-content",
    ".modal",
    ".toast",
  ],
});
