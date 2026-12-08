export const THEMES = [
  {
    id: "synthwave",
    label: "Synthwave",
    swatches: ["#04193b", "#281e4f", "#c02885", "#f675bd"],
  },
  {
    id: "simple",
    label: "Simples",
    swatches: ["#3c4044", "#ddddcd", "#fd7b41", "#edbf9b"],
  },
  {
    id: "gossamer",
    label: "Gossamer",
    swatches: ["#fafafa", "#939599", "#ec4d25", "#2bcfce"],
  },
] as const;

export type ThemeId = (typeof THEMES)[number]["id"];

export const THEME_KEY = "topum-theme";

// Runs in <head> before the first paint, so a saved theme never flashes the default.
export const THEME_BOOT_SCRIPT = `try{var t=localStorage.getItem(${JSON.stringify(THEME_KEY)});if(t&&t!=="synthwave")document.documentElement.dataset.theme=t}catch(e){}`;
