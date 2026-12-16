// 1. Bouton mode sombre
const boutonTheme = document.querySelector("#bouton-theme");

function changerTheme() {
  document.body.classList.toggle("sombre");

  if (document.body.classList.contains("sombre") === true) {
    boutonTheme.textContent = "Mode clair";
  } else {
    boutonTheme.textContent = "Mode sombre";
  }
}

boutonTheme.addEventListener("click", changerTheme);

// 2. Mettre en avant le lien de la page actuelle
const pages = ["index.html", "projets.html", "contact.html"];
let pageActuelle = "index.html";

for (const page of pages) {
  if (window.location.pathname.endsWith(page) === true) {
    pageActuelle = page;
  }
}

const liens = document.querySelectorAll(".nav-link");

for (const lien of liens) {
  if (lien.getAttribute("href") === pageActuelle) {
    lien.classList.add("actif");
  }
}
