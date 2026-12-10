// Thème : chargé dans <head> (sans defer) pour poser data-theme avant l'affichage.
// Choix mémorisé, sinon préférence du système (prefers-color-scheme).
const racine = document.documentElement;
let themeMemo = null;
try {
  themeMemo = localStorage.getItem("theme"); // peut échouer (navigation privée, iframe)
} catch {}
const systemeSombre = matchMedia("(prefers-color-scheme: dark)").matches;
racine.dataset.theme = themeMemo ?? (systemeSombre ? "dark" : "light");

document.addEventListener("DOMContentLoaded", () => {
  const bouton = document.querySelector("[data-bascule-theme]");
  const maj = () => bouton.setAttribute("aria-pressed", racine.dataset.theme === "dark");
  maj();
  bouton.addEventListener("click", () => {
    racine.dataset.theme = racine.dataset.theme === "dark" ? "light" : "dark";
    try {
      localStorage.setItem("theme", racine.dataset.theme);
    } catch {}
    maj();
  });
});
