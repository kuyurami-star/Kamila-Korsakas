// Esperar a que el navegador cargue todo el HTML
document.addEventListener("DOMContentLoaded", function() {
    
    // Vincula las variables con los elementos del HTML mediante sus IDs
    const boton = document.getElementById("btn-contacto");
    const mensaje = document.getElementById("mensaje-oculto");

    // Escuchar cuando el usuario hace un clic en el botón
    boton.addEventListener("click", function() {
        
        // Si el mensaje está oculto, lo muestra
        if (mensaje.classList.contains("hidden")) {
            mensaje.classList.remove("hidden");
            mensaje.classList.add("show");
            boton.textContent = "Ocultar Mensaje"; // Cambia el texto del botón
        } 
        // Si el mensaje ya se estaba mostrando, lo vuelve a ocultar
        else {
            mensaje.classList.remove("show");
            mensaje.classList.add("hidden");
            boton.textContent = "Mostrar Mensaje de Inspiración"; // Restaura el texto
        }
    });
});