// las preguntas en formato JSON
let preguntas = [
    {
        pregunta: "Que significa HTML?",
        opciones: ["Hyper Text Markup Language", "High Tech Modern Language", "Home Tool Markup Language", "Hyper Transfer Mail Language"],
        correcta: 0
    },
    {
        pregunta: "Que etiqueta se usa para un enlace?",
        opciones: ["<link>", "<a>", "<href>", "<url>"],
        correcta: 1
    },
    {
        pregunta: "Que propiedad de CSS cambia el color del texto?",
        opciones: ["background-color", "font-color", "color", "text-color"],
        correcta: 2
    },
    {
        pregunta: "Como se escribe un comentario en JavaScript?",
        opciones: ["<!-- comentario -->", "# comentario", "/* comentario", "// comentario"],
        correcta: 3
    },
    {
        pregunta: "Que metodo agrega un elemento al final de un array?",
        opciones: ["push()", "pop()", "shift()", "add()"],
        correcta: 0
    },
    {
        pregunta: "Que propiedad de CSS se usa para hacer flexbox?",
        opciones: ["display: block", "display: flex", "position: flex", "flex: true"],
        correcta: 1
    },
    {
        pregunta: "Que hace document.getElementById()?",
        opciones: ["Crea un elemento", "Borra un elemento", "Busca un elemento por su id", "Cambia el id"],
        correcta: 2
    },
    {
        pregunta: "Cual es la etiqueta del titulo mas grande?",
        opciones: ["<h6>", "<title>", "<head>", "<h1>"],
        correcta: 3
    }
];

let inicio = document.getElementById("inicio");
let quiz = document.getElementById("quiz");
let final = document.getElementById("final");

let numeroTexto = document.getElementById("numero");
let relojTexto = document.getElementById("reloj");
let preguntaTexto = document.getElementById("pregunta");
let respuestasDiv = document.getElementById("respuestas");
let mensaje = document.getElementById("mensaje");
let btnSiguiente = document.getElementById("btnSiguiente");

let actual = 0;
let puntos = 0;
let resultados = [];
let tiempo = 60;
let intervalo = null;

document.getElementById("btnEmpezar").addEventListener("click", empezar);
document.getElementById("btnOtraVez").addEventListener("click", empezar);
btnSiguiente.addEventListener("click", siguiente);

function empezar() {
    actual = 0;
    puntos = 0;
    resultados = [];

    inicio.classList.add("oculto");
    final.classList.add("oculto");
    quiz.classList.remove("oculto");

    mostrarPregunta();
}

function mostrarPregunta() {
    let p = preguntas[actual];

    numeroTexto.textContent = "Pregunta " + (actual + 1) + " de " + preguntas.length;
    preguntaTexto.textContent = p.pregunta;
    mensaje.textContent = "";
    btnSiguiente.classList.add("oculto");
    respuestasDiv.innerHTML = "";

    for (let i = 0; i < p.opciones.length; i++) {
        let boton = document.createElement("button");
        boton.className = "respuesta";
        boton.textContent = p.opciones[i];
        boton.addEventListener("click", function () {
            responder(i);
        });
        respuestasDiv.appendChild(boton);
    }

    // timer de 1 minuto
    tiempo = 60;
    relojTexto.textContent = tiempo + "s";
    clearInterval(intervalo);
    intervalo = setInterval(function () {
        tiempo--;
        relojTexto.textContent = tiempo + "s";

        if (tiempo <= 0) {
            clearInterval(intervalo);
            puntos--;
            resultados.push({ pregunta: p.pregunta, tuya: "Sin responder", correcta: p.opciones[p.correcta], bien: false });
            siguiente();
        }
    }, 1000);
}

function responder(elegida) {
    clearInterval(intervalo);

    let p = preguntas[actual];
    let botones = document.querySelectorAll(".respuesta");

    // bloquear botones y pintar la correcta de verde
    for (let i = 0; i < botones.length; i++) {
        botones[i].disabled = true;
        if (i == p.correcta) {
            botones[i].classList.add("correcta");
        }
    }

    if (elegida == p.correcta) {
        puntos++;
        mensaje.textContent = "Correcto!";
        mensaje.className = "bien";
    } else {
        botones[elegida].classList.add("incorrecta");
        mensaje.textContent = "Incorrecto. La respuesta era: " + p.opciones[p.correcta];
        mensaje.className = "mal";
    }

    resultados.push({
        pregunta: p.pregunta,
        tuya: p.opciones[elegida],
        correcta: p.opciones[p.correcta],
        bien: elegida == p.correcta
    });

    btnSiguiente.classList.remove("oculto");
}

function siguiente() {
    actual++;

    if (actual < preguntas.length) {
        mostrarPregunta();
    } else {
        terminar();
    }
}

function terminar() {
    clearInterval(intervalo);
    quiz.classList.add("oculto");
    final.classList.remove("oculto");

    document.getElementById("puntaje").textContent = "Tu puntaje: " + puntos + " de " + preguntas.length;

    let lista = document.getElementById("listaResultados");
    lista.innerHTML = "";

    for (let i = 0; i < resultados.length; i++) {
        let r = resultados[i];
        let li = document.createElement("li");
        li.className = r.bien ? "bien" : "mal";
        li.textContent = r.pregunta + " - Tu respuesta: " + r.tuya + " | Correcta: " + r.correcta;
        lista.appendChild(li);
    }
}
