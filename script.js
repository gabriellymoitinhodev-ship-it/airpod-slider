// ===============================
// ELEMENTOS DO DOM
// ===============================
const nextButton = document.getElementById("next");
const prevButton = document.getElementById("prev");
const carousel = document.querySelector(".carousel");
const listHTML = document.querySelector(".carousel .list");
const seeMoreButtons = document.querySelectorAll(".seeMore");
const backButton = document.getElementById("back");

// variável usada para bloquear cliques durante a animação
let unAcceptClick;

// ===============================
// EVENTOS
// ===============================
nextButton.onclick = () => showSlider("next");
prevButton.onclick = () => showSlider("prev");

seeMoreButtons.forEach((button) => {
    button.onclick = () => {
        carousel.classList.remove("next", "prev");
        carousel.classList.add("showDetail");
    };
});

backButton.onclick = () => {
    carousel.classList.remove("showDetail");
};

// ===============================
// FUNÇÃO PRINCIPAL DO CARROSSEL
// ===============================
function showSlider(type) {
    // evita spam de clique durante a animação
    nextButton.style.pointerEvents = "none";
    prevButton.style.pointerEvents = "none";

    // limpa classes anteriores
    carousel.classList.remove("next", "prev");

    // pega todos os itens atuais
    const items = document.querySelectorAll(".carousel .list .item");

    // dependendo do tipo, move o card
    if (type === "next") {
        listHTML.appendChild(items[0]); // manda o primeiro para o final
        carousel.classList.add("next");
    } else {
        listHTML.prepend(items[items.length - 1]); // puxa o último para o início
        carousel.classList.add("prev");
    }

    // libera o clique após a animação
    clearTimeout(unAcceptClick);
    unAcceptClick = setTimeout(() => {
        nextButton.style.pointerEvents = "auto";
        prevButton.style.pointerEvents = "auto";
    }, 2000);
}
