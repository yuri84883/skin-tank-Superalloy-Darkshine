/**
 * Función para abrir el modal y mostrar la imagen en grande
 * @param {string} src - La ruta de la imagen (URL o local)
 */
function openModal(src) {
    const modal = document.getElementById("imageModal");
    const modalImg = document.getElementById("imgFull");
    
    // Muestra el contenedor del modal
    modal.style.display = "block";
    // Asigna la fuente de la imagen clicada al visor del modal
    modalImg.src = src;
    
    // Bloquea el scroll del cuerpo para que no se mueva el fondo
    document.body.style.overflow = "hidden";
}

/**
 * Función para cerrar el modal
 */
function closeModal() {
    const modal = document.getElementById("imageModal");
    
    // Oculta el contenedor
    modal.style.display = "none";
    
    // Restaura el scroll del cuerpo
    document.body.style.overflow = "auto";
}

// Opcional: Cerrar el modal al presionar la tecla 'Esc'
document.addEventListener('keydown', function(event) {
    if (event.key === "Escape") {
        closeModal();
    }
});