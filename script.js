let pinesVisitados = new Set();

let gndActivo = false;

let digitalEncendido = false;

let experimentoRealizado = false;


// =====================================================
// NAVEGACIÓN
// =====================================================

function irA(id, progreso) {

  document
    .querySelectorAll(".pantalla")
    .forEach((pantalla) => {

      pantalla.classList.remove("activa");

    });


  const destino = document.getElementById(id);

  destino.classList.add("activa");


  document
    .getElementById("barraProgreso")
    .style.width = progreso + "%";


  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });

}


// =====================================================
// DATOS DE LOS PINES
// =====================================================

const datosPines = {

  P0: {

    titulo: "P0",

    texto:
      "P0 puede utilizarse como entrada o salida. También puede detectar contacto humano.",

    detalle:
      "En esta experiencia lo vamos a utilizar principalmente como una entrada táctil."

  },


  P1: {

    titulo: "P1",

    texto:
      "P1 también puede recibir o enviar información y puede utilizarse como pin táctil.",

    detalle:
      "Podemos programarlo para que produzca una respuesta diferente a P0."

  },


  P2: {

    titulo: "P2",

    texto:
      "P2 es otro de los pines principales de entrada y salida de la micro:bit.",

    detalle:
      "P0, P1 y P2 nos permiten disponer de tres zonas táctiles diferentes."

  },


  "3V": {

    titulo: "3V",

    texto:
      "3V es un pin de alimentación eléctrica.",

    detalle:
      "No es un pin táctil. No debemos conectar directamente 3V con GND."

  },


  GND: {

    titulo: "GND",

    texto:
      "GND funciona como referencia eléctrica.",

    detalle:
      "En nuestro experimento lo vamos a utilizar para completar el circuito a través del cuerpo."

  }

};


// =====================================================
// EXPLORACIÓN DE PINES
// =====================================================

function mostrarPin(pin, boton) {

  const informacion = datosPines[pin];


  document.getElementById("infoPin").innerHTML = `

    <h3>${informacion.titulo}</h3>

    <p>
      ${informacion.texto}
    </p>

    <p class="detalle">
      ${informacion.detalle}
    </p>

  `;


  pinesVisitados.add(pin);


  if (boton) {

    boton.classList.add("visitado");

  }


  if (pinesVisitados.size === 5) {

    document
      .getElementById("misionPines")
      .classList.remove("oculto");

  }

}


// =====================================================
// MISIÓN DE CUADERNO 1
// =====================================================

function completarMisionPines() {

  document
    .getElementById("comprobarPines")
    .classList.remove("oculto");


  document
    .getElementById("continuarExplorar")
    .classList.remove("oculto");

}


// =====================================================
// PREDICCIÓN
// =====================================================

function habilitarExperimento() {

  document
    .getElementById("irExperimento")
    .classList.remove("oculto");

}


// =====================================================
// EXPERIENCIA TÁCTIL
// =====================================================

function activarGND() {

  gndActivo = true;


  document
    .getElementById("gndVirtual")
    .classList.add("activo");


  document.getElementById("mensajeContacto").innerHTML = `

    <strong>GND está activo.</strong>
    <br><br>

    Ahora probá tocar P0, P1 o P2.

  `;

}


// =====================================================
// TOCAR P0 / P1 / P2
// =====================================================

function tocarPinVirtual(pin) {

  const salida =
    document.getElementById("salidaVirtual");


  const mensaje =
    document.getElementById("mensajeContacto");


  // ---------------------------------------------------
  // ERROR: SE TOCA UN PIN SIN GND
  // ---------------------------------------------------

  if (!gndActivo) {

    salida.innerHTML = "?";


    if (pin === "P0") {

      mensaje.innerHTML = `

        <strong>P0 puede detectar contacto,
        pero falta una parte del recorrido.</strong>
        <br><br>

        Probá activar primero <strong>GND</strong>
        y después volver a tocar P0.

      `;

    }


    if (pin === "P1") {

      mensaje.innerHTML = `

        <strong>P1 también puede funcionar como entrada táctil.</strong>
        <br><br>

        Sin embargo, en esta experiencia todavía falta
        la referencia eléctrica.
        Probá con <strong>GND</strong>.

      `;

    }


    if (pin === "P2") {

      mensaje.innerHTML = `

        <strong>P2 es otro pin táctil,
        pero todavía no completamos el circuito.</strong>
        <br><br>

        Buscá el pin <strong>GND</strong>
        antes de volver a intentarlo.

      `;

    }


    return;

  }


  // ---------------------------------------------------
  // P0
  // ---------------------------------------------------

  if (pin === "P0") {

    salida.innerHTML = "♥";


    mensaje.innerHTML = `

      <strong>P0 detectó el contacto.</strong>
      <br><br>

      El cuerpo ayudó a completar el circuito entre
      GND y P0.

      <br><br>

      La micro:bit recibió una entrada
      y produjo una respuesta.

    `;

  }


  // ---------------------------------------------------
  // P1
  // ---------------------------------------------------

  if (pin === "P1") {

    salida.innerHTML = "☺";


    mensaje.innerHTML = `

      <strong>P1 detectó el contacto.</strong>
      <br><br>

      Podemos programar diferentes pines
      para producir respuestas diferentes.

    `;

  }


  // ---------------------------------------------------
  // P2
  // ---------------------------------------------------

  if (pin === "P2") {

    salida.innerHTML = "★";


    mensaje.innerHTML = `

      <strong>P2 también detectó el contacto.</strong>
      <br><br>

      P0, P1 y P2 pueden funcionar
      como diferentes entradas táctiles.

    `;

  }


  experimentoRealizado = true;


  document
    .getElementById("misionRevision")
    .classList.remove("oculto");

}


// =====================================================
// REVISIÓN DE HIPÓTESIS
// =====================================================

function completarRevision() {

  if (!experimentoRealizado) {

    return;

  }


  document
    .getElementById("continuarContacto")
    .classList.remove("oculto");

}


// =====================================================
// ENTRADA Y SALIDA
// =====================================================

function respuestaEntrada(respuesta) {

  const caja =
    document.getElementById("feedbackEntrada");


  // ---------------------------------------------------
  // ERROR: LEDS
  // ---------------------------------------------------

  if (respuesta === "leds") {

    caja.className = "feedback error";


    caja.innerHTML = `

      <strong>Los LEDs participan,
      pero aparecen después de recibir la información.</strong>

      <br><br>

      La matriz LED forma parte de la respuesta
      que produce la micro:bit.

      <br><br>

      Volvé a pensar:
      ¿qué acción ocurre primero?

    `;


    return;

  }


  // ---------------------------------------------------
  // ERROR: CORAZÓN
  // ---------------------------------------------------

  if (respuesta === "corazon") {

    caja.className = "feedback error";


    caja.innerHTML = `

      <strong>El corazón no entra en la micro:bit.</strong>

      <br><br>

      El corazón aparece como consecuencia
      de algo que ocurrió antes.

      <br><br>

      Buscá cuál fue la acción
      que la micro:bit detectó.

    `;


    return;

  }


  // ---------------------------------------------------
  // CORRECTO
  // ---------------------------------------------------

  if (respuesta === "p0") {

    caja.className = "feedback correcto";


    caja.innerHTML = `

      <strong>Exacto.</strong>

      <br><br>

      El contacto con P0 es información
      que ingresa al sistema.

      <br><br>

      Por eso P0 está funcionando como
      <strong>entrada</strong>.

      <br><br>

      <button
        class="boton-principal"
        onclick="irA('digital', 72)"
      >
        Continuar →
      </button>

    `;

  }

}


// =====================================================
// DIGITAL
// =====================================================

function cambiarDigital() {

  digitalEncendido = !digitalEncendido;


  document.getElementById("estadoDigital").innerHTML =
    digitalEncendido
      ? "ENCENDIDO · 1"
      : "APAGADO · 0";

}


// =====================================================
// ANALÓGICO
// =====================================================

function cambiarAnalogico() {

  const control =
    document.getElementById("sliderAnalogico");


  const valor =
    Number(control.value);


  document.getElementById("valorAnalogico").innerHTML =
    "Valor: " + valor;


  const porcentaje =
    (valor / 1023) * 100;


  document.getElementById("nivelLuz").style.width =
    porcentaje + "%";

}


// =====================================================
// DESAFÍO DIGITAL / ANALÓGICO
// =====================================================

function respuestaDigital(respuesta) {

  const caja =
    document.getElementById("feedbackDigital");


  // ---------------------------------------------------
  // ERROR DIGITAL
  // ---------------------------------------------------

  if (respuesta === "digital") {

    caja.className = "feedback error";


    caja.innerHTML = `

      <strong>Una señal digital serviría
      si solamente necesitáramos dos estados.</strong>

      <br><br>

      Por ejemplo:

      <br>

      apagado / encendido

      <br>

      0 / 1

      <br><br>

      Pero acá necesitamos representar
      muchos niveles diferentes de luz.

    `;


    return;

  }


  // ---------------------------------------------------
  // ERROR GND
  // ---------------------------------------------------

  if (respuesta === "gnd") {

    caja.className = "feedback error";


    caja.innerHTML = `

      <strong>GND no es un tipo de señal.</strong>

      <br><br>

      GND funciona como referencia eléctrica.

      <br><br>

      La pregunta pide elegir entre
      una señal con dos estados
      y una señal capaz de representar
      muchos valores.

    `;


    return;

  }


  // ---------------------------------------------------
  // CORRECTO
  // ---------------------------------------------------

  if (respuesta === "analogica") {

    caja.className = "feedback correcto";


    caja.innerHTML = `

      <strong>Correcto.</strong>

      <br><br>

      Una señal analógica puede representar
      diferentes valores dentro de un rango.

      <br><br>

      Eso permite representar cambios progresivos,
      como distintos niveles de luz.

      <br><br>

      <button
        class="boton-principal"
        onclick="irA('desafioFinal', 88)"
      >
        Ir al desafío final →
      </button>

    `;

  }

}


// =====================================================
// DESAFÍO FINAL - ENTRADA
// =====================================================

function respuestaFinal1(respuesta) {

  const caja =
    document.getElementById("feedbackFinal1");


  // ---------------------------------------------------
  // ERROR: CARA
  // ---------------------------------------------------

  if (respuesta === "cara") {

    caja.className = "feedback error";


    caja.innerHTML = `

      <strong>La cara feliz aparece después.</strong>

      <br><br>

      Por eso forma parte de la respuesta,
      no de la entrada.

      <br><br>

      Pensá qué acción de la persona
      es detectada primero.

    `;


    return;

  }


  // ---------------------------------------------------
  // ERROR: 3V
  // ---------------------------------------------------

  if (respuesta === "3v") {

    caja.className = "feedback error";


    caja.innerHTML = `

      <strong>3V tiene una función eléctrica.</strong>

      <br><br>

      Sirve para alimentación.

      <br><br>

      En este desafío buscamos detectar
      el contacto de una persona.

    `;


    return;

  }


  // ---------------------------------------------------
  // CORRECTO
  // ---------------------------------------------------

  if (respuesta === "p1") {

    caja.className = "feedback correcto";


    caja.innerHTML = `

      <strong>Correcto.</strong>

      <br><br>

      El contacto con P1 es la información
      que entra al sistema.

    `;


    document
      .getElementById("preguntaFinal2")
      .classList.remove("oculto");

  }

}


// =====================================================
// DESAFÍO FINAL - SALIDA
// =====================================================

function respuestaFinal2(respuesta) {

  const caja =
    document.getElementById("feedbackFinal2");


  // ---------------------------------------------------
  // ERROR: P1
  // ---------------------------------------------------

  if (respuesta === "p1") {

    caja.className = "feedback error";


    caja.innerHTML = `

      <strong>P1 ya está funcionando
      como entrada.</strong>

      <br><br>

      Ahora buscamos lo que la micro:bit
      produce después de detectar P1.

    `;


    return;

  }


  // ---------------------------------------------------
  // ERROR: GND
  // ---------------------------------------------------

  if (respuesta === "gnd") {

    caja.className = "feedback error";


    caja.innerHTML = `

      <strong>GND participa en el circuito,
      pero no es la respuesta del sistema.</strong>

      <br><br>

      Pensá qué debería ver la persona
      después de tocar P1.

    `;


    return;

  }


  // ---------------------------------------------------
  // CORRECTO
  // ---------------------------------------------------

  if (respuesta === "cara") {

    caja.className = "feedback correcto";


    caja.innerHTML = `

      <strong>Exactamente.</strong>

      <br><br>

      <strong>Entrada:</strong>
      contacto con P1.

      <br>

      <strong>Programa:</strong>
      detecta el evento.

      <br>

      <strong>Salida:</strong>
      cara feliz en la matriz LED.

      <br><br>

      <button
        class="boton-principal"
        onclick="irA('final', 100)"
      >
        Ir al cierre →
      </button>

    `;

  }

}


// =====================================================
// REINICIAR
// =====================================================

function reiniciarLaboratorio() {

  pinesVisitados = new Set();

  gndActivo = false;

  digitalEncendido = false;

  experimentoRealizado = false;


  document
    .querySelectorAll(".pin")
    .forEach((pin) => {

      pin.classList.remove("visitado");

    });


  document
    .getElementById("gndVirtual")
    .classList.remove("activo");


  document.getElementById("salidaVirtual").innerHTML = "?";


  document.getElementById("mensajeContacto").innerHTML =
    "Probá primero P0, P1 o P2.";


  document
    .querySelectorAll(".feedback")
    .forEach((feedback) => {

      feedback.className = "feedback";
      feedback.innerHTML = "";

    });


  const elementosOcultables = [

    "misionPines",
    "comprobarPines",
    "continuarExplorar",
    "irExperimento",
    "misionRevision",
    "continuarContacto",
    "preguntaFinal2"

  ];


  elementosOcultables.forEach((id) => {

    const elemento = document.getElementById(id);

    if (elemento) {

      elemento.classList.add("oculto");

    }

  });


  document.getElementById("infoPin").innerHTML = `

    <h3>Explorá la placa</h3>

    <p>
      Seleccioná uno de los cinco pines grandes.
    </p>

    <p class="detalle">
      Cuando hayas explorado los cinco aparecerá
      la primera misión de cuaderno.
    </p>

  `;


  document.getElementById("estadoDigital").innerHTML =
    "APAGADO · 0";


  document.getElementById("sliderAnalogico").value = 300;

  document.getElementById("valorAnalogico").innerHTML =
    "Valor: 300";

  document.getElementById("nivelLuz").style.width =
    "29.3%";


  irA("inicio", 4);

}