// Theme storage key and the inline setup script. They live outside the client
// component so the server layout can read the script as a plain string.
export const THEME_STORAGE_KEY = "drumr-theme";

// Runs before first paint so a saved theme never flashes.
export const themeInitScript = `(function(){try{var d=document.documentElement;var t=localStorage.getItem("${THEME_STORAGE_KEY}");if(t==="light"||t==="night")d.setAttribute("data-theme",t)}catch(e){}})()`;
