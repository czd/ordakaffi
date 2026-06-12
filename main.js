// ☕ Orðakaffi – hovedlogikken
//
// Dette er startversjonen: appen viser et tilfeldig norsk ord,
// og du klikker på kortet for å se det islandske ordet.
//
// Dagens oppdrag ligger i TASKS.md – lykke til!

import ord from "./words.json";

// Hent tak i elementene fra index.html
const kort = document.getElementById("kort");
const norskEl = document.getElementById("norsk");
const islandskEl = document.getElementById("islandsk");
const kategoriEl = document.getElementById("kategori");
const nyttOrdKnapp = document.getElementById("nytt-ord");

// Litt "state" – det appen husker akkurat nå
let gjeldendeOrd = null; // ordet som vises på kortet
let erSnudd = false; // ligger kortet med islandsk side opp?

// Trekk et tilfeldig ord fra listen
function tilfeldigOrd() {
  const indeks = Math.floor(Math.random() * ord.length);
  return ord[indeks];
}

// Vis et ord på kortet (alltid med norsk side først)
function visOrd(nyttOrd) {
  gjeldendeOrd = nyttOrd;
  erSnudd = false;
  kort.classList.remove("snudd");

  norskEl.textContent = nyttOrd.no;
  islandskEl.textContent = nyttOrd.is;
  kategoriEl.textContent = nyttOrd.kategori;
}

// Snu kortet når man klikker på det
kort.addEventListener("click", () => {
  erSnudd = !erSnudd;
  kort.classList.toggle("snudd", erSnudd);
});

// Knappen henter et nytt tilfeldig ord
nyttOrdKnapp.addEventListener("click", () => {
  visOrd(tilfeldigOrd());
});

// Sett i gang!
visOrd(tilfeldigOrd());
