// sonido.ts — bips chiptune generados con Web Audio API.
// Cero archivos de audio: cada sonido son ondas cuadradas (el timbre
// clásico de Nintendo) con una envolvente rápida de volumen.
//
// Conceptos:
//  · OscillatorNode = generador de una frecuencia (un "tono puro").
//  · GainNode       = el volumen; aquí hace de envolvente (ataque + caída).
//  · El navegador BLOQUEA el audio hasta que el usuario hace clic,
//    por eso init() se llama desde el botón PULSA START.

let ctx: AudioContext | null = null;
let silenciado = false;

const leerPreferencia = () => localStorage.getItem('cx-silencio') === '1';

function crear() {
  const AC = window.AudioContext ?? (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
  ctx = new AC();
}

// Un tono: frecuencia (Hz), retraso y duración (s), volumen, forma de onda.
function tono(freq: number, retraso: number, dur: number, vol = 0.07, tipo: OscillatorType = 'square') {
  if (!ctx || silenciado) return;
  const t0 = ctx.currentTime + retraso;
  const osc = ctx.createOscillator();
  const g = ctx.createGain();
  osc.type = tipo;
  osc.frequency.setValueAtTime(freq, t0);
  // envolvente: silencio → pico rápido → caída exponencial (sonido "pío")
  g.gain.setValueAtTime(0.0001, t0);
  g.gain.linearRampToValueAtTime(vol, t0 + 0.008);
  g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  osc.connect(g);
  g.connect(ctx.destination);
  osc.start(t0);
  osc.stop(t0 + dur + 0.02);
}

// Barrido de frecuencia (subida o bajada tipo "wiuuu").
function barrido(f1: number, f2: number, dur: number, vol = 0.06, tipo: OscillatorType = 'square') {
  if (!ctx || silenciado) return;
  const t0 = ctx.currentTime;
  const osc = ctx.createOscillator();
  const g = ctx.createGain();
  osc.type = tipo;
  osc.frequency.setValueAtTime(f1, t0);
  osc.frequency.exponentialRampToValueAtTime(f2, t0 + dur);
  g.gain.setValueAtTime(vol, t0);
  g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  osc.connect(g);
  g.connect(ctx.destination);
  osc.start(t0);
  osc.stop(t0 + dur + 0.02);
}

export const sonido = {
  init() {
    if (!ctx) crear();
    if (ctx && ctx.state === 'suspended') ctx.resume();
    silenciado = leerPreferencia();
  },

  estaSilenciado() {
    return silenciado;
  },

  alternar() {
    silenciado = !silenciado;
    localStorage.setItem('cx-silencio', silenciado ? '1' : '0');
    return silenciado;
  },

  // --- efectos del juego ---
  start() {
    // clásico "ta-chán" de encendido
    tono(523, 0, 0.1);
    tono(1046, 0.09, 0.22, 0.08);
  },
  elegir() {
    tono(1320, 0, 0.05, 0.05);
  },
  deseleccionar() {
    tono(660, 0, 0.05, 0.05);
  },
  atacar() {
    barrido(220, 880, 0.18);
  },
  choque() {
    // traqueteo metálico: cuatro notas rápidas que bajan
    tono(220, 0, 0.05, 0.08, 'sawtooth');
    tono(180, 0.06, 0.05, 0.08, 'sawtooth');
    tono(150, 0.12, 0.05, 0.08, 'sawtooth');
    tono(120, 0.18, 0.08, 0.08, 'sawtooth');
  },
  ganar() {
    // arpegio ascendente de victoria
    tono(660, 0, 0.09);
    tono(880, 0.1, 0.09);
    tono(1100, 0.2, 0.16);
  },
  perder() {
    // caída triste
    tono(440, 0, 0.1);
    tono(330, 0.11, 0.1);
    tono(220, 0.22, 0.2);
  },
  cpu() {
    // doble pitido grave de "turno enemigo"
    tono(165, 0, 0.08, 0.06);
    tono(165, 0.12, 0.08, 0.06);
  },
  fanfarria() {
    // melodía de victoria final (notas de una escala pentatónica)
    const notas = [523, 660, 784, 1046, 784, 1046, 1320];
    notas.forEach((f, i) => tono(f, i * 0.13, 0.18, 0.08));
  },
  gameover() {
    // marcha fúnebre pixelada
    const notas = [392, 392, 330, 262, 196];
    notas.forEach((f, i) => tono(f, i * 0.22, 0.3, 0.07, 'triangle'));
  },
};
