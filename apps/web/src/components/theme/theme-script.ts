export const THEME_STORAGE_KEY = "doortrip-theme";

/**
 * Runs before first paint so a saved choice never flashes the wrong theme.
 * No saved choice means we leave <html> alone and the CSS follows the system.
 */
export const themeInitScript = `(function(){try{var t=localStorage.getItem(${JSON.stringify(
  THEME_STORAGE_KEY,
)});if(t==="light"||t==="dark"){document.documentElement.setAttribute("data-theme",t)}}catch(e){}})();`;
