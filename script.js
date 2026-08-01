//========================================
//           CARRUSEL
//========================================

const slides = document.querySelector(".slides");
const slide = document.querySelectorAll(".slide");

let indice = 0;

function mostrarSlide() {
    slides.style.transform = `translateX(-${indice * 100}%)`;
}
function siguiente() {
    indice++
    if (indice >= slide.length) {
        indice = 0;
    }
    mostrarSlide();
}
function anterior() {
    indice--;
    if (indice < 0) {
        indice = slide.length - 1;
    }
    mostrarSlide();
}
document.querySelector(".next").onclick = siguiente;
document.querySelector(".prev").onclick = anterior;
setInterval(siguiente, 5000);
//==========================
//      CONTADOR DEL CARRITO
//=============

let contador = 0;

const contadorHTML = document.getElementById("contadorCarrito");

const botonesAgregar = document.querySelectorAll(".agregar");

botonesAgregar.forEach(boton => {

    boton.addEventListener("click", () => {

        contador++;

        contadorHTML.innerText = contador;

        mostrarNotificacion();

    });

});


//===============
//      NOTIFICACIÓN
//==================

function mostrarNotificacion(){

    const aviso = document.createElement("div");

    aviso.classList.add("notificacion");

    aviso.innerHTML = "🍰 Producto agregado al carrito";

    document.body.appendChild(aviso);

    setTimeout(()=>{

        aviso.classList.add("mostrar");

    },100);

    setTimeout(()=>{

        aviso.remove();

    },2500);

}
const modal = document.getElementById("modalRegistro");

const abrir = document.getElementById("abrirModal");

const cerrar = document.querySelector(".cerrar");

abrir.onclick = () => {

    modal.style.display = "flex";

}

cerrar.onclick = () => {

    modal.style.display = "none";

}

window.onclick = (e) => {

    if(e.target == modal){

        modal.style.display = "none";

    }

}