const formulario = document.getElementById("formulario");
const btnImprimir = document.getElementById("btnImprimir");

// Función para imprimir
function imprimirFormulario() {
    window.print();
}

// Función para guardar datos
function guardarDatos(e) {
    e.preventDefault();

    const nombre = document.getElementById("nombre").value.trim();
    const email = document.getElementById("email").value.trim();
    const edad = document.getElementById("edad").value.trim();
    const contraseña = document.getElementById("contraseña").value.trim();
    const fecha = document.getElementById("fecha").value;
    const color = document.getElementById("color").value;
    const genero = document.getElementById("genero").value;
    const terminos = document.getElementById("terminos").checked;
    
    const datos = {
        nombre: nombre,
        email:email,
        edad: edad,
        contraseña: contraseña,
        fecha:fecha,
        color:color,
        genero:genero,
        terminos:terminos
    };

    // Guardar en localStorage
    localStorage.setItem("formulario", JSON.stringify(datos));
    
    alert("✅ Datos cargados correctamente.");
    
    console.log("Datos guardados:", datos);
}

formulario.addEventListener("submit", guardarDatos);
btnImprimir.addEventListener("click", imprimirFormulario);