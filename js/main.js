
const informacion = {

    pecado: {
        titulo: "PECADO",
        color: "#3498db",

        significado:
            "El pecado es toda acción, pensamiento o actitud que se aparta de la voluntad y los mandamientos de Dios.",

        caracteristicas:
            "• Desobedecer a Dios.\n• Actuar contra sus enseñanzas.\n• Alejarse del camino espiritual.",

        ejemplo:
            "Mentir conscientemente a otra persona, sabiendo que decir la verdad es lo correcto.",

        reflexion:
            "Reconocer nuestros errores es el primer paso para arrepentirnos y buscar hacer lo correcto."
    },

    iniquidad: {
        titulo: "INIQUIDAD",
        color: "#a855f7",

        significado:
            "La iniquidad representa una conducta de maldad o injusticia, especialmente cuando una persona mantiene prácticas incorrectas.",

        caracteristicas:
            "• Actuar con injusticia.\n• Mantener una conducta dañina.\n• Ignorar conscientemente lo que es correcto.",

        ejemplo:
            "Aprovecharse repetidamente de otras personas para obtener un beneficio propio.",

        reflexion:
            "Es importante examinar nuestras actitudes y procurar actuar con justicia y honestidad."
    },

    transgresion: {
        titulo: "TRANSGRESIÓN",
        color: "#ff579a",

        significado:
            "La transgresión consiste en quebrantar o desobedecer una norma, una ley o un mandamiento establecido.",

        caracteristicas:
            "• Romper una regla.\n• Desobedecer una norma.\n• Ignorar un límite establecido.",

        ejemplo:
            "Desobedecer deliberadamente una norma que se sabe que debe cumplirse.",

        reflexion:
            "Respetar las normas y reconocer nuestras faltas nos ayuda a vivir con responsabilidad."
    }

};

const zonas = document.querySelectorAll(".zona");

const boletin = document.getElementById("boletin");
const titulo = document.getElementById("titulo");
const significado = document.getElementById("significado");
const caracteristicas = document.getElementById("caracteristicas");
const ejemplo = document.getElementById("ejemplo");
const reflexion = document.getElementById("reflexion");

zonas.forEach(zona => {

    zona.addEventListener("click", (event) => {

        event.preventDefault();

        const clave = zona.dataset.info;
        const datos = informacion[clave];

        titulo.textContent = datos.titulo;
        significado.textContent = datos.significado;
        caracteristicas.innerText = datos.caracteristicas;
        ejemplo.textContent = datos.ejemplo;
        reflexion.textContent = datos.reflexion;

        boletin.style.borderColor = datos.color;
        boletin.style.boxShadow = `0 0 25px ${datos.color}55`;

        boletin.classList.remove("oculto");

        boletin.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });

    });

});

document.getElementById("cerrar").addEventListener("click", () => {
    boletin.classList.add("oculto");
});
