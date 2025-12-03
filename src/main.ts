const dorsoCarta = 0;
const asDeCopas = 1;
const dosDeCopas = 2;
const tresDeCopas = 3;
const cuatroDeCopas = 4;
const cincoDeCopas = 5;
const seisDeCopas = 6;
const sieteDeCopas = 7;
const sotaDeCopas = 10;
const caballoDeCopas = 11;
const reyDeCopas = 12;
const sonidoCarta: HTMLAudioElement = new Audio('sounds/flipcard-91468.mp3');
const sonidoBarajar: HTMLAudioElement = new Audio('sounds/shuffle-cards-46455.mp3');

var puntuacionJugador = 0;

const obtenerBoton = (id: string): HTMLButtonElement | null => {
  const elemento = document.getElementById(id);
  return elemento instanceof HTMLButtonElement ? elemento : null;
};

const obtenerImagen = (id: string): HTMLImageElement | null =>{
  const elemento = document.getElementById(id);
  return elemento instanceof HTMLImageElement ? elemento : null;
};

const obtenerParrafo = (id: string): HTMLParagraphElement | null =>{
  const elemento = document.getElementById(id);
  return elemento instanceof HTMLParagraphElement ? elemento : null;
};

const botonPedirCarta = obtenerBoton("pedir-carta");
const botonMePlanto = obtenerBoton("me-planto");
const botonNuevaPartida = obtenerBoton("nueva-partida");
const imagenCarta = obtenerImagen("carta");
const parrafoPuntuacion = obtenerParrafo("puntuacion");
const botonQueHabriaPasado= obtenerBoton("que-habria-pasado");

const muestraPuntuacion = () => {
  if (parrafoPuntuacion) parrafoPuntuacion.textContent = `Puntuación: ${puntuacionJugador}`;
};

const dameNumeroAleatorio = () => Math.floor(Math.random() * 10) + 1;

const dameCarta = (numero: number) => {
  if (numero > 7) numero += 2;
  return numero;
};

const valorCarta = (carta: number): number => {
  if (carta >= 10) {
    return 0.5;
  }
  return carta;
};

const sumarPuntuacion = (puntos: number): number => {
  return puntuacionJugador + puntos;
};

const actualizarPuntuacionJugador = (nuevosPuntos: number) => {
  puntuacionJugador = nuevosPuntos;
};

const mostrarCarta = (url: string) => {
  if (imagenCarta) {
    imagenCarta.src = url;
  }
};

const pedirCarta = () => {
  const numeroAleatorio = dameNumeroAleatorio();
  const carta = dameCarta(numeroAleatorio);
  const urlCarta = dameUrlCarta(carta);
  mostrarCarta(urlCarta);
  const puntosCarta = valorCarta(carta);
  const puntosSumados = sumarPuntuacion(puntosCarta);
  actualizarPuntuacionJugador(puntosSumados);
  muestraPuntuacion();
  gestionarPartida();
  sonidoCarta.currentTime = 0;
  sonidoCarta.play();
};

const gestionarPartida = () => {
  if (puntuacionJugador === 7.5 ) {
    alert ('He ganado la partida');
  } else if (puntuacionJugador > 7.5) {
    alert ('He perdido la partida');

    if (botonPedirCarta) {
      botonPedirCarta.disabled = true;
    }

    if (botonMePlanto) {
      botonMePlanto.disabled = true;
    }
  }
};

const dameUrlCarta = (carta: number): string => {
  let url = "";
  switch (carta) {
    case asDeCopas:
      url = "https://raw.githubusercontent.com/Lemoncode/fotos-ejemplos/main/cartas/copas/1_as-copas.jpg";
      break;
    case dosDeCopas:
      url = "https://raw.githubusercontent.com/Lemoncode/fotos-ejemplos/main/cartas/copas/2_dos-copas.jpg";
      break;
    case tresDeCopas:
      url = "https://raw.githubusercontent.com/Lemoncode/fotos-ejemplos/main/cartas/copas/3_tres-copas.jpg";
      break;
    case cuatroDeCopas:
      url = "https://raw.githubusercontent.com/Lemoncode/fotos-ejemplos/main/cartas/copas/4_cuatro-copas.jpg";
      break;
    case cincoDeCopas:
      url = "https://raw.githubusercontent.com/Lemoncode/fotos-ejemplos/main/cartas/copas/5_cinco-copas.jpg";
      break;
    case seisDeCopas:
      url = "https://raw.githubusercontent.com/Lemoncode/fotos-ejemplos/main/cartas/copas/6_seis-copas.jpg";
      break;
    case sieteDeCopas:
      url = "https://raw.githubusercontent.com/Lemoncode/fotos-ejemplos/main/cartas/copas/7_siete-copas.jpg";
      break;
    case sotaDeCopas:
      url = "https://raw.githubusercontent.com/Lemoncode/fotos-ejemplos/main/cartas/copas/10_sota-copas.jpg";
      break;
    case caballoDeCopas:
      url = "https://raw.githubusercontent.com/Lemoncode/fotos-ejemplos/main/cartas/copas/11_caballo-copas.jpg";
      break;
    case reyDeCopas:
      url = "https://raw.githubusercontent.com/Lemoncode/fotos-ejemplos/main/cartas/copas/12_rey-copas.jpg";
      break;
    default:
      url = "https://raw.githubusercontent.com/Lemoncode/fotos-ejemplos/main/cartas/back.jpg";
  }
  return url
};

const mensajePlantarse = () => {
if (puntuacionJugador < 4) {
    return  "Has sido muy conservador.";
  } else if (puntuacionJugador === 5) {
    return "Te ha entrado el canguelo eh?";
  } else if (puntuacionJugador === 6 || puntuacionJugador === 7) {
    return "Casi casi...";
  } else if (puntuacionJugador === 7.5) {
    return "¡Lo has clavado! ¡Enhorabuena!";
  }
  return "Yo de ti, volvería a probar"
};

const plantarse = () => {
  if (botonMePlanto) {
  botonMePlanto.disabled = true;
}
if (botonQueHabriaPasado) {
  botonQueHabriaPasado.disabled = false;
}
   if (botonPedirCarta) {
   botonPedirCarta.disabled = true;
   }
  const mensaje = mensajePlantarse ();
  alert(mensaje);
};


const nuevaPartida = () => {
  actualizarPuntuacionJugador(0);
  muestraPuntuacion();
  sonidoBarajar.currentTime = 0;
  sonidoBarajar.play();
  mostrarCarta("https://raw.githubusercontent.com/Lemoncode/fotos-ejemplos/main/cartas/back.jpg")
  if (botonMePlanto) botonMePlanto.disabled = false;
  if (botonPedirCarta) botonPedirCarta.disabled = false;
  if (botonQueHabriaPasado) botonQueHabriaPasado.disabled = true;
};


if (botonQueHabriaPasado){
  botonQueHabriaPasado.disabled= true;
};

if (botonQueHabriaPasado) {
  botonQueHabriaPasado.addEventListener("click", pedirCarta)
};
if (botonPedirCarta) {
  botonPedirCarta.addEventListener("click", pedirCarta);
};
if (botonMePlanto) {
  botonMePlanto.addEventListener("click", plantarse);
};
if (botonNuevaPartida) {
  botonNuevaPartida.addEventListener("click", nuevaPartida);
};

