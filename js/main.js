// Menu mobile : le bouton ouvre/ferme la navigation et met à jour aria-expanded.
const boutonMenu = document.querySelector("[data-bouton-menu]");
const menu = document.getElementById(boutonMenu.getAttribute("aria-controls"));
boutonMenu.addEventListener("click", () => {
  const ouvert = boutonMenu.getAttribute("aria-expanded") === "true";
  boutonMenu.setAttribute("aria-expanded", !ouvert);
  menu.classList.toggle("hidden", ouvert);
});

const reduit = matchMedia("(prefers-reduced-motion: reduce)");

// Vidéo d'accueil : lecture auto, sauf si l'utilisateur réduit les animations.
// Bouton pause obligatoire (WCAG 2.2.2 : contenu animé de plus de 5 s).
const video = document.querySelector("[data-video-fond]");
if (video) {
  const boutonVideo = document.querySelector("[data-bouton-video]");
  const lire = (oui) => {
    oui ? video.play().catch(() => {}) : video.pause();
    boutonVideo.setAttribute("aria-pressed", !oui);
  };
  lire(!reduit.matches);
  boutonVideo.addEventListener("click", () => lire(video.paused));
}

// Lien « Retour » : revient à la page précédente du site, sinon suit son href (accueil).
document.querySelector("[data-retour]")?.addEventListener("click", (e) => {
  if (document.referrer.startsWith(location.origin)) (e.preventDefault(), history.back());
});

// Carrousel incurvé : chaque carte reçoit --decalage = distance au centre,
// exprimée en largeurs de carte (0 au centre). Le CSS en tire la rotation.
const piste = document.querySelector("[data-carrousel]");
if (piste) {
  const cartes = [...piste.children];
  const placer = () => {
    const centre = piste.scrollLeft + piste.clientWidth / 2;
    for (const carte of cartes) {
      const ecart = (carte.offsetLeft + carte.offsetWidth / 2 - centre) / carte.offsetWidth;
      carte.style.setProperty("--decalage", Math.max(-3, Math.min(3, ecart)).toFixed(2));
      carte.toggleAttribute("data-active", Math.abs(ecart) < 0.5);
    }
  };
  piste.addEventListener("scroll", () => requestAnimationFrame(placer), { passive: true });
  addEventListener("resize", placer);
  piste.scrollLeft = (piste.scrollWidth - piste.clientWidth) / 2; // départ au centre
  placer();

  for (const bouton of document.querySelectorAll("[data-carrousel-sens]")) {
    bouton.addEventListener("click", () => {
      const pas = cartes[0].offsetWidth * Number(bouton.dataset.carrouselSens);
      piste.scrollBy({ left: pas, behavior: reduit.matches ? "auto" : "smooth" });
    });
  }
}
