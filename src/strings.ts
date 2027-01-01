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

// An original little practice figure, not a recording or a known tune.
// At high game speeds skip audio events rather than stacking notes.
const exercise=[60,64,67,71,69,65,62,67,60,62,65,69,67,64,59,62];
const vinyl=[57,60,64,67,62,65,69,72,55,59,62,65,60,64,67,69];
let lastKeys=-Infinity;
export function keyTone(t:number,dt:number,kind:string) {
  const c=audio;
  if(!c||c.state!=="running")return;
  const beat=kind==="piano-practice"?3:2.5;
  const n=Math.floor(t*beat);
  if(Math.floor((t-dt)*beat)===n&&t>dt+.0001)return;
  if(c.currentTime-lastKeys<.085)return;
  lastKeys=c.currentTime;
  const record=kind.startsWith("vinyl-"), notes=record?vinyl:exercise;
  const note=notes[n%notes.length];
  const envelope=c.createGain();
  const at=c.currentTime;
  envelope.gain.setValueAtTime(.0001,at);
  envelope.gain.exponentialRampToValueAtTime(record?.029:.05,at+.012);
  envelope.gain.exponentialRampToValueAtTime(.0001,at+.56);
  envelope.connect(c.destination);
  const voices=kind==="piano-duet"||record?[note,n%2===0?note-12:note-5]:[note];
  let remaining=voices.length;
  for(const midi of voices){
    const osc=c.createOscillator();
    osc.type=record?"triangle":"sine";osc.frequency.value=440*2**((midi-69)/12);
    osc.connect(envelope);osc.start(at);osc.stop(at+.57);
    osc.onended=()=>{osc.disconnect();if(--remaining===0)envelope.disconnect();};
  }
}
