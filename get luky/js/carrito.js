// ==============================
//      CARRITO GET LUKY
// ==============================

let carrito = JSON.parse(localStorage.getItem("carrito")) || [];

const lista = document.getElementById("listaCarrito");
const total = document.getElementById("totalCompra");

function mostrarCarrito() {

    lista.innerHTML = "";

    let totalCompra = 0;

    if (carrito.length === 0) {

        lista.innerHTML = `
            <h2 style="text-align:center;">
                🛒 Tu carrito está vacío
            </h2>
        `;

        total.innerHTML = "Total: $0";
        return;
    }

    carrito.forEach((producto, index) => {

        totalCompra += Number(producto.precio);

        lista.innerHTML += `
            <div class="itemCarrito">

                <div>

                    <h3>${producto.nombre}</h3>

                    <p>$${Number(producto.precio).toLocaleString()}</p>

                </div>

                <button onclick="eliminar(${index})">
                    🗑 Eliminar
                </button>

            </div>
        `;

    });

    total.innerHTML = "Total: $" + totalCompra.toLocaleString();

}

function eliminar(index){

    carrito.splice(index,1);

    localStorage.setItem("carrito", JSON.stringify(carrito));

    mostrarCarrito();

}

mostrarCarrito();
// ==============================
//      FINALIZAR COMPRA
// ==============================

const btnComprar = document.getElementById("comprar");

btnComprar.addEventListener("click", () => {

    if (carrito.length === 0) {

        alert("🛒 Tu carrito está vacío.");
        return;

    }

    alert("🎉 ¡Gracias por tu compra!");

    carrito = [];

    localStorage.removeItem("carrito");

    mostrarCarrito();

});
const botonComprar = document.getElementById("comprar");

botonComprar.addEventListener("click", () => {

    if(carrito.length == 0){

        alert("Tu carrito está vacío.");

        return;
    }

    alert("✅ ¡Gracias por comprar en Get Luky!");

    localStorage.removeItem("carrito");

    carrito = [];

    mostrarCarrito();

});