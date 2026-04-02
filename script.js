
// === ADIVINA EL NÚMERO - Versión DOM ===
// --- Seleccionar elementos del HTML ---
const inputIntento = document.getElementById('inputIntento');
const btnAdivinar = document.getElementById('btnAdivinar');
const mensaje = document.getElementById('mensaje');
const contador = document.getElementById('contador');
const historial = document.getElementById('historial');
const btnReiniciar = document.getElementById('btnReiniciar');
const tarjeta = document.getElementById('game-card');



// --- Generar número aleatorio e inicializar variables ---
let numeroSecreto = Math.floor(Math.random() * 100) + 1;
let intentos = 0;
let historialIntentos = [];

// FUNCION PARA MOSTRAR MENSAJE
function mostrarMensaje(texto, color) {
  mensaje.textContent = texto;
  mensaje.style.color = color;
}

// Prueba la función
mostrarMensaje('¡Bienvenido al juego!', '#e94560');

// --- FUNCION PARA VERIFICAR INTENTO   ---
function verificarIntento() {
    let valor = Number(inputIntento.value);
   
    //validar entrada
    if (isNaN(valor) || valor < 1 || valor > 100) {
        mostrarMensaje('Por favor, ingresa un número entre 1 y 100.', '#f3722c');
        return;
    }
    //incrementando intentos
    intentos++;
    contador.textContent = 'Intentos: ' + intentos;

    //Agregar al historial
    historialIntentos.push(valor);
    historial.textContent = 'Historial: ' + historialIntentos.join(', ');

    //Comparar con el número secreto    
    if (valor === numeroSecreto) {
        mostrarMensaje('¡Felicidades! Has adivinado el número.', '#4caf50');
        btnAdivinar.disabled = true;
        btnReiniciar.style.display = 'inline-block';
        //Celebración visual:
        tarjeta.style.borderColor = '#00ff88';
        tarjeta.style.boxShadow = '0 0 40px rgba(0, 255, 136, 0.3)';
    } else if (valor > numeroSecreto) {
    let pista = obtenerPista(valor, numeroSecreto);
        mostrarMensaje('📈 Muy alto. ' + pista, '#ff6b6b');
    } else {
        let pista = obtenerPista(valor, numeroSecreto);
        mostrarMensaje('📉 Muy bajo. ' + pista, '#4ecdc4');
    }

    // Limpiar input y enfocar
    inputIntento.value = '';
    inputIntento.focus();
}

// Conectar el botón al evento
btnAdivinar.addEventListener('click', verificarIntento);
btnAdivinar.addEventListener('click', verificarLimiteIntentos);

// --- Enter también funciona ---
inputIntento.addEventListener('keypress', function(evento) {
  if (evento.key === 'Enter') {
    verificarIntento();
    verificarLimiteIntentos();
  }
});

// --- Función para reiniciar el juego ---
function reiniciarJuego() {
  numeroSecreto = Math.floor(Math.random() * 100) + 1;
  intentos = 0;
  historialIntentos = [];

  contador.textContent = 'Intentos: 0';
  historial.textContent = 'Historial: ';
  mostrarMensaje('¡Nuevo juego! Adivina el número...', '#e94560');

  btnAdivinar.disabled = false;
  btnReiniciar.style.display = 'none';
  inputIntento.value = '';
  inputIntento.focus();

  // Resetear celebración visual
  tarjeta.style.borderColor = 'rgba(233, 69, 96, 0.3)';
  tarjeta.style.boxShadow = '0 8px 32px rgba(0, 0, 0, 0.4)';

  console.log('(DEBUG) Nuevo número secreto:', numeroSecreto);
}

// --- Conectar botón reiniciar ---
btnReiniciar.addEventListener('click', reiniciarJuego);

// --- Pista de cercanía ---
function obtenerPista(intento, secreto) {
  let diferencia = Math.abs(intento - secreto);

  if (diferencia <= 5) {
    return '🔥 ¡Muy cerca!';
  } else if (diferencia <= 15) {
    return '♨️ Caliente';
  } else if (diferencia <= 30) {
    return '🌤️ Tibio';
  } else {
    return '❄️ Frío';
  }
}

//FUNCION DE LIMITE DE INTENTOS
function verificarLimiteIntentos() {
  if (intentos >= 10) { 
    mostrarMensaje(`GAME OVER\nEl número secreto era: ${numeroSecreto}`, '#d71f1f');
    btnReiniciar.style.display = 'inline-block';

  }
}

//console.log('Elementos conectados:', inputIntento, btnAdivinar, mensaje);
//console.log('(DEBUG) Número secreto:', numeroSecreto);
  