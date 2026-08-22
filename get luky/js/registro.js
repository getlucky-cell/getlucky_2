const formulario = document.getElementById("formRegistro");

formulario.addEventListener("submit", function(e) {

    e.preventDefault();

    let valido = true;

    const letras = /^[A-Za-zÁÉÍÓÚáéíóúÑñ ]+$/;
    const email = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    // Limpiar errores anteriores
    document.querySelectorAll(".error").forEach(error => {
        error.textContent = "";
    });

    // Obtener datos
    const nombre = document.getElementById("nombre").value.trim();
    const apellido = document.getElementById("apellido").value.trim();
    const correo = document.getElementById("correo").value.trim();
    const password = document.getElementById("password").value;
    const confirmar = document.getElementById("confirmar").value;
    const telefono = document.getElementById("telefono").value.trim();
    const fechaNacimiento = document.getElementById("fechaNacimiento").value;

    // Por ahora el usuario queda sin rol.
    // El administrador será quien le asigne uno.
    const rol = "pendiente";

    // VALIDAR NOMBRE
    if (!letras.test(nombre)) {

        document.getElementById("errorNombre").textContent =
            "Solo se permiten letras.";

        valido = false;
    }

    // VALIDAR APELLIDO
    if (!letras.test(apellido)) {

        document.getElementById("errorApellido").textContent =
            "Solo se permiten letras.";

        valido = false;
    }

    // VALIDAR CORREO
    if (!email.test(correo)) {

        document.getElementById("errorCorreo").textContent =
            "Correo electrónico inválido.";

        valido = false;
    }

    // VALIDAR CONTRASEÑA
    if (password.length < 8) {

        document.getElementById("errorPassword").textContent =
            "Debe tener mínimo 8 caracteres.";

        valido = false;
    }

    // CONFIRMAR CONTRASEÑA
    if (password !== confirmar) {

        document.getElementById("errorConfirmar").textContent =
            "Las contraseñas no coinciden.";

        valido = false;
    }

    // VALIDAR TELÉFONO
    if (!/^[0-9]{10}$/.test(telefono)) {

        document.getElementById("errorTelefono").textContent =
            "Debe tener 10 números.";

        valido = false;
    }

    // SI TODO ESTÁ CORRECTO
    if (valido) {

        const usuario = {

            nombre: nombre,
            apellido: apellido,
            correo: correo,
            password: password,
            telefono: telefono,
            fechaNacimiento: fechaNacimiento,
            rol: rol

        };

        // Obtener usuarios existentes
        let usuarios =
            JSON.parse(localStorage.getItem("usuarios")) || [];

        // Verificar si el correo ya existe
        const existe = usuarios.some(usuario =>
            usuario.correo === correo
        );

        if (existe) {

            alert("⚠️ Este correo ya está registrado.");
            return;
        }

        // Guardar usuario
        usuarios.push(usuario);

        localStorage.setItem(
            "usuarios",
            JSON.stringify(usuarios)
        );

        alert("✅ Cuenta creada correctamente.");

        formulario.reset();
    }

});


// MOSTRAR / OCULTAR CONTRASEÑA

function mostrarPassword(id, icono) {

    const input = document.getElementById(id);

    if (input.type === "password") {

        input.type = "text";
        icono.textContent = "🙈";

    } else {

        input.type = "password";
        icono.textContent = "👁️";
    }
}