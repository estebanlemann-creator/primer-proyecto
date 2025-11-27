/* MENÚ MOBILE */
const hamburguesa = document.getElementById("hamburguesa");
const menu = document.getElementById("menu");

hamburguesa.addEventListener("click", () => {
    menu.classList.toggle("nav-open");
});

/* HERO SLIDER */
const hero = document.getElementById("hero");

const imagenes = [
    "https://images.unsplash.com/photo-1518770660439-4636190af475",
    "https://images.unsplash.com/photo-1517336714731-489689fd1ca8",
    "https://images.unsplash.com/photo-1519389950473-47ba0277781c"
];

let indice = 0;

function actualizarHero() {
    hero.style.backgroundImage = `url(${imagenes[indice]})`;
}
actualizarHero();

document.getElementById("next").onclick = () => {
    indice = (indice + 1) % imagenes.length;
    actualizarHero();
};

document.getElementById("prev").onclick = () => {
    indice = (indice - 1 + imagenes.length) % imagenes.length;
    actualizarHero();
};

setInterval(() => {
    indice = (indice + 1) % imagenes.length;
    actualizarHero();
}, 5000);

/* CONTADOR */
let tiempo = 60;
const contador = document.getElementById("contador");

const intervalo = setInterval(() => {
    tiempo--;
    contador.textContent = tiempo;

    if (tiempo === 0) {
        clearInterval(intervalo);
        contador.textContent = "¡Oferta finalizada!";
    }
}, 1000);

/* CARGAR MÁS PRODUCTOS */
const btnCargar = document.getElementById("btn-cargar");
const productosOcultos = document.querySelectorAll(".producto.hidden");

btnCargar.addEventListener("click", () => {
    productosOcultos.forEach(p => {
        p.classList.remove("hidden");
        p.style.animation = "slideUp 0.8s ease forwards";
    });
    btnCargar.style.display = "none";
});

/* MODAL */
const modalBackdrop = document.getElementById("modal-backdrop");
const btnCerrar = document.getElementById("cerrar-modal");

setTimeout(() => {
    modalBackdrop.classList.add("visible");
}, 5000);

btnCerrar.addEventListener("click", () => {
    modalBackdrop.classList.remove("visible");
});
