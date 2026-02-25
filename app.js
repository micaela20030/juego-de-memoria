const juego = document.querySelector("#juego");
const botonNuevo = document.querySelector("#empezar-de-nuevo");
const nivelFacil = document.querySelector("#nivel-facil");
const nivelMedio = document.querySelector("#nivel-medio");
const nivelDificil = document.querySelector("#nivel-dificil");
const puntajetxt = document.querySelector("#puntaje")

let primeratarjetaseleccionada = null;
let puntaje = 0;

nivelFacil.addEventListener("click", function () {
    const valores = [
        '😝', '😝',
        '😁', '😁',
    ]

    cambiarNivel(valores, 2)
});

nivelMedio.addEventListener("click", function () {
    const valores = [
        '😝', '😝', '😍', '😍',
        '😁', '😁', '😎', '😎',
        '🥳', '🥳', '😃', '😃',
        '🤩', '🤩', '😉', '😉'
    ]
    cambiarNivel(valores, 4)
});

nivelDificil.addEventListener("click", function () {
    const valores = [
        '😝', '😝', '😍', '😍', '🦮', '🦮',
        '😁', '😁', '😎', '😎', '🐶', '🐶',
        '🥳', '🥳', '😃', '😃', '🐈‍⬛', '🐈‍⬛',
        '🤩', '🤩', '😉', '😉', '🐩', '🐩',
        '🎀', '🎀', '🎗️', '🎗️', '🦴', '🦴',
        '🎮', '🎮', '🎲', '🎲', '🎯', '🎯',
    ]
    cambiarNivel(valores, 4)
});

function iniciarJuego(valores) {
    console.log("Iniciandoel juego");

    valores.sort(function () {
        return Math.random() - 0.5;
    });

    valores.forEach(function (valor) {
        puntajetxt.textContent = puntaje + "/" + valores.length / 2;

        const tarjeta = document.createElement('div');
        tarjeta.classList.add('tarjeta');
        tarjeta.dataset.valor = valor;

        tarjeta.addEventListener("click", function () {
            if (tarjeta.classList.contains("revelado")) {
                return;
            }
            tarjeta.classList.add("revelado");
            tarjeta.textContent = valor;

            if (!primeratarjetaseleccionada) {
                primeratarjetaseleccionada = tarjeta;
            } else {
                //comparar
                if (primeratarjetaseleccionada.dataset.valor === tarjeta.dataset.valor) {
                    primeratarjetaseleccionada = null;

                    //puntaje = puntaje + 1
                    puntaje++;

                    puntajetxt.textContent = puntaje + "/" + valores.length / 2;
                } else {
                    const tarjetaTemporal = primeratarjetaseleccionada;
                    setTimeout(function () {
                        tarjetaTemporal.classList.remove("revelado");
                        tarjeta.classList.remove("revelado");
                        primeratarjetaseleccionada = null;
                    }, 700);
                }
            }

            if (puntaje == 8) {
                alert("Ganaste!");
            }
        });

        juego.appendChild(tarjeta);
    });
}

const valores = [
    '😝', '😝', '😍', '😍',
    '😁', '😁', '😎', '😎',
    '🥳', '🥳', '😃', '😃',
    '🤩', '🤩', '😉', '😉'
]

iniciarJuego(valores);

botonNuevo.addEventListener("click", function () {
    cambiarNivel(valores, 4)
});

function cambiarNivel(valores, columnas) {
    juego.innerHTML = "";
    juego.style.gridTemplateColumns = `repeat(${columnas}, 70px)`;
    puntaje = 0;
    primeratarjetaseleccionada = null;

    iniciarJuego(valores);
}
