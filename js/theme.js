// Thème : chargé dans <head> (sans defer) pour poser data-theme avant l'affichage.
// Choix mémorisé, sinon préférence du système (prefers-color-scheme).
const racine = document.documentElement;
const themeMemo = localStorage.getItem("theme");
const systemeSombre = matchMedia("(prefers-color-scheme: dark)").matches;
racine.dataset.theme = themeMemo ?? (systemeSombre ? "dark" : "light");

document.addEventListener("DOMContentLoaded", () => {
  const bouton = document.querySelector("[data-bascule-theme]");
  const maj = () => bouton.setAttribute("aria-pressed", racine.dataset.theme === "dark");
  maj();
  bouton.addEventListener("click", () => {
    racine.dataset.theme = racine.dataset.theme === "dark" ? "light" : "dark";
    localStorage.setItem("theme", racine.dataset.theme);
    maj();
  });
});
