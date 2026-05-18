// Seleccionar todos los botones
const botones = document.querySelectorAll("#filtros > button");

// Seleccionar todas las tarjetas
const proyectos = document.querySelectorAll(".proyecto");

// Para cada botón:
botones.forEach((btn) => {

    // Al hacer clic:
    btn.addEventListener("click", () => {

        // Quitar "seleccionado" de todos los botones
        botones.forEach((b) => b.classList.remove("seleccionado"));

        // Añadir "seleccionado" al botón actual
        btn.classList.add("seleccionado");

        // Obtener categoría del botón
        const categoria = btn.dataset.filtro;

        // Para cada tarjeta:
        proyectos.forEach((proyecto) => {

            // Si categoría es "todos" o categoría de tarjeta coincide:
            if (categoria === "todos" || categoria === proyecto.dataset.categoria) {
                // Mostrar tarjeta (quitar clase "oculto")
                proyecto.classList.remove("oculto");
            } else {
                // Sino: Ocultar tarjeta (añadir clase "oculto")
                proyecto.classList.add("oculto");
            }
        });
    });
});
