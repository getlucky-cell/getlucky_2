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
//      CARRITO
//==========================

let carrito = JSON.parse(localStorage.getItem("carrito")) || [];

const contadorHTML = document.getElementById("contadorCarrito");

let contador = carrito.length;

contadorHTML.innerText = contador;

const botonesAgregar = document.querySelectorAll(".agregar");

botonesAgregar.forEach(boton => {

    boton.addEventListener("click", () => {

        const producto = {

            nombre: boton.dataset.nombre,

            precio: boton.dataset.precio

        };

        carrito.push(producto);

        localStorage.setItem("carrito", JSON.stringify(carrito));

        contador = carrito.length;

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
/*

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

*/
//========================================
//      MODAL PRODUCTO
//========================================
const modalProducto = document.getElementById("modalProducto");
const modalImagen = document.getElementById("modalImagen");
const modalNombre = document.getElementById("modalNombre");
const modalDescripcion = document.getElementById("modalDescripcion");
const modalPrecio = document.getElementById("modalPrecio");
const cerrarProducto = document.querySelector(".cerrarProducto");

console.log(modalProducto);
console.log(modalImagen);
console.log(modalNombre);
console.log(modalDescripcion);
console.log(modalPrecio);
console.log(cerrarProducto);
//========================================
//      BOTÓN VER PRODUCTO
//========================================

const botonesVer = document.querySelectorAll(".ver");


botonesVer.forEach(boton => {
    
    boton.addEventListener("click", () => {

        console.log("Botón VER presionado");

        modalImagen.src = boton.dataset.imagen;
        modalNombre.innerText = boton.dataset.nombre;
        modalDescripcion.innerText = boton.dataset.descripcion;
        modalPrecio.innerText = "$" + Number(boton.dataset.precio).toLocaleString();

        modalProducto.style.display = "flex";

    });

});

cerrarProducto.onclick = () => {
    modalProducto.style.display = "none";
};

window.addEventListener("click", (e) => {
    if (e.target === modalProducto) {
        modalProducto.style.display = "none";
    }
});