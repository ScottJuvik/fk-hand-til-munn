// Christmas theme switch. Flip to false (or delete the components in
// components/christmas) to take the decorations down after the holidays.
export const CHRISTMAS_THEME_ENABLED = true

// Class that gives a page the "blåtime" twilight sky background (see
// .xmas-sky in app/globals.css). Empty when the theme is off.
export const XMAS_SKY = CHRISTMAS_THEME_ENABLED ? "xmas-sky" : ""
