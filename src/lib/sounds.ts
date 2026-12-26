let context: AudioContext | null = null;

function audio(): AudioContext | null {
  try {
    context ??= new AudioContext();
    if (context.state === "suspended") void context.resume();
    return context;
  } catch {
    return null;
  }
}

function tone(frequency: number, start: number, length: number, volume: number) {
  const ctx = audio();
  if (!ctx) return;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  const at = ctx.currentTime + start;
  osc.type = "triangle";
  osc.frequency.value = frequency;
  gain.gain.setValueAtTime(volume, at);
  gain.gain.exponentialRampToValueAtTime(0.001, at + length);
  osc.connect(gain).connect(ctx.destination);
  osc.start(at);
  osc.stop(at + length);
}

export function playCard(delay = 0) {
  const ctx = audio();
  if (!ctx) return;
  const length = 0.06;
  const buffer = ctx.createBuffer(1, ctx.sampleRate * length, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < data.length; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / data.length);
  const source = ctx.createBufferSource();
  const filter = ctx.createBiquadFilter();
  const gain = ctx.createGain();
  source.buffer = buffer;
  filter.type = "bandpass";
  filter.frequency.value = 2600;
  gain.gain.value = 0.25;
  source.connect(filter).connect(gain).connect(ctx.destination);
  source.start(ctx.currentTime + delay);
}

export function playChip() {
  tone(1900, 0, 0.07, 0.08);
  tone(2500, 0.03, 0.06, 0.06);
}

export function playWin() {
  [523, 659, 784].forEach((note, i) => tone(note, i * 0.09, 0.28, 0.12));
}

export function playFlip() {
  playCard();
  tone(420, 0.02, 0.05, 0.04);
}

export function playBlackjackWin() {
  [523, 659, 784, 1047, 1319].forEach((note, i) => tone(note, i * 0.08, 0.35, 0.12));
}

export function playPush() {
  tone(440, 0, 0.16, 0.08);
  tone(440, 0.14, 0.16, 0.06);
}

export function playLose() {
  tone(330, 0, 0.18, 0.08);
  tone(247, 0.13, 0.26, 0.08);
}
