// 1. Bouton mode sombre
const body = document.querySelector("body");
const bouton = document.querySelector(".btn-sombre");
let sombre = false;

function basculer() {
  body.classList.toggle("sombre");
  if (sombre === false) {
    sombre = true;
    bouton.textContent = "Mode clair";
  } else {
    sombre = false;
    bouton.textContent = "Mode sombre";
  }
}

bouton.addEventListener("click", basculer);

// 2. Nombre de projets dans le titre (seulement sur la page Projets)
const titre = document.querySelector("#titre-projets");

if (titre === null) {
  console.log("Pas de titre de projets sur cette page");
} else {
  const projets = ["Application pour le travail de mon père", "Projet d'équipe Scrubas", "Ce portfolio"];
  titre.textContent = `Mes projets (${projets.length})`;
}
