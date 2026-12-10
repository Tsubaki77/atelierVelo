// Thème : chargé dans <head> (sans defer) pour poser data-theme avant l'affichage.
// Choix mémorisé, sinon thème clair par défaut (demande du client).
const racine = document.documentElement;
racine.classList.add("js"); // le JS tourne : le CSS peut replier le menu mobile
racine.dataset.theme = "light";
try {
  racine.dataset.theme = localStorage.getItem("theme") ?? "light"; // peut échouer (iframe, privé)
} catch {}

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
