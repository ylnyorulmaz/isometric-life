import { log } from "./log.ts";
// Unlock on tap. Schedule only the current strum, never a wall-clock loop.
let audio: AudioContext | undefined;
export function unlockStrings() {
  try {
    if (typeof AudioContext === "undefined") return;
    audio ??= new AudioContext();
    if (audio.state === "suspended")
      void audio.resume().catch((e) => log("warn", "Gitar sesi açılamadı", e));
  } catch (e) {
    log("warn", "Gitar sesi açılamadı", e);
  }
}
const chords = [
  [45, 52, 59, 60, 64],
  [41, 48, 57, 60, 67],
  [50, 57, 60, 65, 69],
  [43, 50, 57, 59, 62],
];
export function strum(t: number, dt: number) {
  if (!audio || audio.state !== "running") return;
  const n = Math.floor(t * 2);
  if (Math.floor((t - dt) * 2) === n && t > dt + 0.0001) return;
  const c = audio;
  const notes = chords[Math.floor(n / 4) % 4];
  for (let i = 0; i < notes.length; i++) {
    const start = c.currentTime + i * 0.013,
      note = notes[n % 2 ? 4 - i : i];
    const envelope = c.createGain();
    envelope.gain.setValueAtTime(0.0001, start);
    envelope.gain.exponentialRampToValueAtTime(
      n % 2 ? 0.021 : 0.036,
      start + 0.006,
    );
    envelope.gain.exponentialRampToValueAtTime(0.0001, start + 0.74);
    envelope.connect(c.destination);
    const string = c.createOscillator();
    string.type = "triangle";
    string.frequency.value = 440 * 2 ** ((note - 69) / 12);
    string.connect(envelope);
    string.start(start);
    string.stop(start + 0.75);
  }
}
