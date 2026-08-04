const formulario = document.getElementById("formRegistro");
formulario.addEventListener("submit", function(e){
    e.preventDefault();
    let valido = true;
    const letras = /^[A-Za-zÁÉÍÓÚáéíóúÑñ ]+$/;
    const email = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    document.querySelectorAll(".error").forEach(error=>{
        error.innerHTML="";
    });
    const nombre = document.getElementById("nombre").value.trim();
    const apellido = document.getElementById("apellido").value.trim();
    const correo = document.getElementById("correo").value.trim();
    const password = document.getElementById("password").value;
    const confirmar = document.getElementById("confirmar").value;
    const telefono = document.getElementById("telefono").value.trim();
    if(!letras.test(nombre)){
        document.getElementById("errorNombre").textContent="Solo se permiten letras.";
        valido=false;
    }
    if(!letras.test(apellido)){
        document.getElementById("errorApellido").textContent="Solo se permiten letras.";
        valido=false;
    }
    if(!email.test(correo)){
        document.getElementById("errorCorreo").textContent="Correo electrónico inválido.";
        valido=false;
    }
    if(password.length < 8){
        document.getElementById("errorPassword").textContent="Debe tener mínimo 8 caracteres.";
        valido=false;
    }
    if(password !== confirmar){
        document.getElementById("errorConfirmar").textContent="Las contraseñas no coinciden.";
        valido=false;
    }
    if(!/^[0-9]{10}$/.test(telefono)){
        document.getElementById("errorTelefono").textContent="Debe tener 10 números.";
        valido=false;
    }
    if(valido){
        alert("✅ Cuenta creada correctamente.");
        formulario.reset();
    }
});
function mostrarPassword(id, icono){

    const input = document.getElementById(id);

    if(input.type === "password"){
        input.type = "text";
        icono.textContent = "🙈";
    }else{
        input.type = "password";
        icono.textContent = "👁️";
    }

}