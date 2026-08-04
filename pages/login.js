function mostrarPassword(id, icono){
    const correo = document.getElementById("correo").value.trim();

const regexCorreo = /^[^\s@]+@[^\s@]+\.com$/;

if (!regexCorreo.test(correo)) {
    alert("Ingrese un correo válido. Ejemplo: usuario@gmail.com");
    return;
}

  

document.getElementById("formLogin").addEventListener("submit", function(e){

    e.preventDefault();

    const correo = document.getElementById("correo").value;
    const password = document.getElementById("password").value;

    console.log(correo, password);

    // Aquí irá la validación con la base de datos
})}