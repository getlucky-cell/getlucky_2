const listaUsuarios = document.getElementById("listaUsuarios");
const usuarioActivo = JSON.parse(localStorage.getItem("usuarioActivo"));

if (!usuarioActivo) {
    alert("❌ No hay una sesión iniciada.");
    window.location.href = "../pages/login.html";
}
else if (usuarioActivo.rol !== "Administrador") {
    alert("❌ No tienes permisos para entrar al panel de administrador.");
    window.location.href = "../pages/login.html";
}
else {
    renderizarUsuarios();
}

function renderizarUsuarios() {

    listaUsuarios.innerHTML = "";

    const usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];

    usuarios.forEach(function (usuario, index) {

        const tarjeta = document.createElement("div");
        tarjeta.classList.add("usuario-admin");

        tarjeta.innerHTML = `
            <h3>👤 ${usuario.nombre} ${usuario.apellido}</h3>
            <p>📧 ${usuario.correo}</p>
            <p>📱 ${usuario.telefono}</p>
            <p>🎂 ${usuario.fechaNacimiento || "N/A"}</p>
            <p>🔑 Rol actual: <strong>${usuario.rol}</strong></p>

            <label><strong>Asignar rol:</strong></label>
            <select id="selectorRol-${index}" class="selector-rol">
                <option value="">Seleccionar rol</option>
                <option value="Administrador">👑 Administrador</option>
                <option value="Procesos">⚙️ Procesos</option>
                <option value="Inventario">📦 Inventario de insumos</option>
                <option value="Produccion">🧁 Producción</option>
                <option value="Pedidos">🛒 Pedidos</option>
                <option value="Ventas">💰 Ventas</option>
                <option value="Distribucion">🚚 Distribución</option>
            </select>

            <button id="guardarRol-${index}" class="guardar-rol">💾 Guardar rol</button>
        `;

        listaUsuarios.appendChild(tarjeta);

        document.getElementById(`guardarRol-${index}`).addEventListener("click", function () {

            const nuevoRol = document.getElementById(`selectorRol-${index}`).value;

            if (nuevoRol === "") {
                alert("⚠️ Selecciona un rol primero.");
                return;
            }

            const listaUsuarios = document.getElementById("listaUsuarios");

const usuarioActivo =
    JSON.parse(localStorage.getItem("usuarioActivo"));


// ==========================================
// MOSTRAR NOMBRE DEL ADMINISTRADOR
// ==========================================

const nombreAdministrador =
    document.getElementById("nombreAdministrador");

if (usuarioActivo && nombreAdministrador) {

    nombreAdministrador.textContent =
        usuarioActivo.nombre +
        " " +
        usuarioActivo.apellido;

}


// ==========================================
// COMPROBAR SESIÓN
// ==========================================

if (!usuarioActivo) {

    alert("❌ No hay una sesión iniciada.");

    window.location.href = "../pages/login.html";

}

else if (usuarioActivo.rol !== "Administrador") {

    alert(
        "❌ No tienes permisos para entrar al panel de administrador."
    );

    window.location.href = "../pages/login.html";

}

else {

    renderizarUsuarios();

}
            usuariosActualizados[index].rol = nuevoRol;
            localStorage.setItem("usuarios", JSON.stringify(usuariosActualizados));

            // Si el admin se edita a sí mismo, actualizar también su sesión activa
            if (usuario.correo === usuarioActivo.correo) {
                localStorage.setItem("usuarioActivo", JSON.stringify(usuariosActualizados[index]));
            }

            alert("✅ Rol actualizado correctamente.");
            renderizarUsuarios();
        });
     });
     }   
        function cerrarSesion() {

    localStorage.removeItem("usuarioActivo");

    window.location.href =
        "../pages/login.html";

     }