// ======================================================
// GET LUKY - LOGIN
// ======================================================

// Usuarios "fantasma" precargados (solo se usan si aún
// no existe nada en localStorage)
const usuariosFantasma = [
    { nombre: "Juan", apellido: "Suarez", correo: "admin@getluky.com", password: "123456789", telefono: "1234567890", fechaNacimiento: "20226-08-20", rol: "Administrador" },
    { nombre: "Carlos", apellido: "Gomez", correo: "procesos@getluky.com", password: "Procesos123", telefono: "3001234567", fechaNacimiento: "1999-05-15", rol: "Procesos" },
    { nombre: "Maria", apellido: "Rodriguez", correo: "inventario@getluky.com", password: "Inventario123", telefono: "3012345678", fechaNacimiento: "2001-03-20", rol: "Inventario" },
    { nombre: "Laura", apellido: "Martinez", correo: "produccion@getluky.com", password: "Produccion123", telefono: "3023456789", fechaNacimiento: "1998-11-10", rol: "Produccion" },
    { nombre: "Andres", apellido: "Lopez", correo: "pedidos@getluky.com", password: "Pedidos123", telefono: "3034567890", fechaNacimiento: "2000-08-25", rol: "Pedidos" },
    { nombre: "Sofia", apellido: "Hernandez", correo: "ventas@getluky.com", password: "Ventas123", telefono: "3045678901", fechaNacimiento: "2002-01-18", rol: "Ventas" },
    { nombre: "Daniel", apellido: "Torres", correo: "distribucion@getluky.com", password: "Distribucion123", telefono: "3056789012", fechaNacimiento: "1997-06-12", rol: "Distribucion" }
]
// ------------------------------------------------------
// INICIALIZAR "BASE DE DATOS" EN LOCALSTORAGE
// Si aún no existe la clave "usuarios", la creamos
// con los usuarios fantasma como semilla.
// ------------------------------------------------------
function obtenerUsuarios() {
    let usuarios = JSON.parse(localStorage.getItem("usuarios"));

    if (!usuarios) {
        usuarios = usuariosFantasma;
        localStorage.setItem("usuarios", JSON.stringify(usuarios));
    }
localStorage.clear()
    return usuarios;
}

// ======================================================
// FORMULARIO DE LOGIN
// ======================================================

const formulario = document.getElementById("formLogin");

if (formulario) {

    formulario.addEventListener("submit", function (e) {
        e.preventDefault();

        const correo = document.getElementById("correo").value.trim().toLowerCase();
        const password = document.getElementById("password").value;

        const usuarios = obtenerUsuarios();

        const usuario = usuarios.find(function (u) {
            return u.correo.toLowerCase() === correo && u.password === password;
        });

        if (!usuario) {
            alert("❌ Correo o contraseña incorrectos.");
            return;
        }

        // Si el usuario está pendiente de aprobación, no lo dejamos entrar
        if (usuario.rol === "pendiente") {
            alert("⏳ Tu cuenta aún no tiene un rol asignado. Espera a que un administrador te habilite.");
            return;
        }

        localStorage.setItem("usuarioActivo", JSON.stringify(usuario));

        alert("✅ Bienvenido " + usuario.nombre + " " + usuario.apellido + "\n\nRol: " + usuario.rol);

        switch (usuario.rol) {
            case "Administrador":
                window.location.href = "../admin/admin.html";
                break;
            case "Procesos":
                window.location.href = "../procesos/procesos.html";
                break;
            case "Inventario":
                window.location.href = "../inventario/inventario.html";
                break;
            case "Produccion":
                window.location.href = "../produccion/produccion.html";
                break;
            case "Pedidos":
                window.location.href = "../pedidos/pedidos.html";
                break;
            case "Ventas":
                window.location.href = "../ventas/ventas.html";
                break;
            case "Distribucion":
                window.location.href = "../distribucion/distribucion.html";
                break;
            default:
                alert("❌ El usuario no tiene un rol válido.");
        }
    });
}

// ======================================================
// MOSTRAR / OCULTAR CONTRASEÑA
// ======================================================

function mostrarPassword() {
    const password = document.getElementById("password");
    const icono = document.getElementById("iconoPassword");

    if (!password) return;

    if (password.type === "password") {
        password.type = "text";
        icono.textContent = "🙈";
    } else {
        password.type = "password";
        icono.textContent = "👁️";
    }
}