 

const coches = document.querySelectorAll(".coche");
const contenedor = document.getElementById("coches");
const enlaces = document.querySelectorAll("nav a");

let marcaSeleccionada = "todos";



function posicionarCoches() {

    const ancho = contenedor.clientWidth;

    let columnas = 4;

    if (ancho < 600) {
        columnas = 1;
    } else if (ancho < 900) {
        columnas = 2;
    } else if (ancho < 1150) {
        columnas = 3;
    }

    const anchoTarjeta = columnas === 1 ? 220 : 250;
    const espacio = (ancho - columnas * anchoTarjeta) / (columnas + 1);

    let posicion = 0;

    coches.forEach(function(coche) {

        if (coche.style.display === "none") {
            return;
        }

        const columna = posicion % columnas;
        const fila = Math.floor(posicion / columnas);

        const izquierda = espacio + columna * (anchoTarjeta + espacio);
        const arriba = 38 + fila * 304;

        coche.style.left = izquierda + "px";
        coche.style.top = arriba + "px";

        posicion++;

    });

    const filas = Math.ceil(posicion / columnas);

    contenedor.style.height = (filas * 304 + 40) + "px";
}



function filtrarCoches(marca) {

    marcaSeleccionada = marca;

    coches.forEach(function(coche) {

        if (marca === "todos" || coche.dataset.marca === marca) {
            coche.style.display = "block";
        } else {
            coche.style.display = "none";
        }

    });

    posicionarCoches();
}



enlaces.forEach(function(enlace) {

    enlace.addEventListener("click", function(event) {

        event.preventDefault();

        const marca = enlace.dataset.marca;

        if (marcaSeleccionada === marca) {
            filtrarCoches("todos");
        } else {
            filtrarCoches(marca);
        }

    });

});


window.addEventListener("load", posicionarCoches);


window.addEventListener("resize", posicionarCoches);
