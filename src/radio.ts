import { log } from "./log.ts";
// Original procedural arrangements. All timing uses audio seconds, never game speed.
export const styles = ["Pop", "Rock", "Caz"] as const;
type Style = (typeof styles)[number];
const charts = {
  Pop: {
    bpm: 108,
    roots: [38, 41, 36, 43, 38, 45, 43, 36],
    minor: [0, 4, 5],
    rhythm: [0, 3, 4, 6],
  },
  Rock: {
    bpm: 132,
    roots: [40, 40, 43, 38, 45, 43, 38, 35],
    minor: [0, 1, 4, 7],
    rhythm: [0, 1, 3, 4, 6, 7],
  },
  Caz: {
    bpm: 96,
    roots: [38, 43, 36, 41, 35, 40, 45, 45],
    minor: [0, 4, 6, 7],
    rhythm: [0, 3, 5],
  },
};
export function radio(onFailure?: () => void) {
  let ctx: AudioContext | undefined,
    master: GainNode | undefined,
    noise: AudioBuffer | undefined;
  let style: Style | undefined,
    volume = 0.38,
    timer: number | undefined,
    revision = 0;
  function stop() {
    revision++;
    style = undefined;
    if (timer !== undefined) window.clearInterval(timer);
    timer = undefined;
    const old = master;
    if (old && ctx) {
      const disconnect = () => {
        try {
          old.disconnect();
        } catch (error) {
          log("warn", "Ses bağlantısı kapatılamadı", error);
        }
      };
      try {
        old.gain.setTargetAtTime(0, ctx.currentTime, 0.012);
        window.setTimeout(disconnect, 90);
      } catch (error) {
        log("warn", "Ses kısılamadı", error);
        disconnect();
      }
    }
    master = undefined;
  }
  function setVolume(value: number) {
    volume = Math.max(0, Math.min(1, value));
    if (master && ctx)
      master.gain.setTargetAtTime(volume, ctx.currentTime, 0.015);
  }
  async function play(next: Style) {
    stop();
    const request = revision;
    const ac = (ctx ??= new AudioContext());
    try {
      await ac.resume();
    } catch (error) {
      if (request === revision) throw error;
      return;
    }
    if (request !== revision) return;
    const mix = (master = ac.createGain());
    mix.gain.value = volume;
    mix.connect(ac.destination);
    if (!noise) {
      noise = ac.createBuffer(
        1,
        Math.ceil(ac.sampleRate * 0.22),
        ac.sampleRate,
      );
      const samples = noise.getChannelData(0);
      for (let i = 0; i < samples.length; i++)
        samples[i] = Math.random() * 2 - 1;
    }
    style = next;
    const chart = charts[next],
      rock = next === "Rock",
      jazz = next === "Caz",
      unit = 30 / chart.bpm;
    function envelope(t: number, length: number, amp: number) {
      const g = ac.createGain();
      g.gain.setValueAtTime(0, t);
      g.gain.linearRampToValueAtTime(amp, t + 0.008);
      g.gain.exponentialRampToValueAtTime(0.0001, t + length);
      g.connect(mix);
      return g;
    }
    function tone(
      note: number,
      t: number,
      duration: number,
      amp: number,
      wave: OscillatorType = "triangle",
    ) {
      const osc = ac.createOscillator();
      osc.type = wave;
      osc.frequency.value = 440 * 2 ** ((note - 69) / 12);
      if (note === 0) {
        osc.frequency.setValueAtTime(136, t);
        osc.frequency.exponentialRampToValueAtTime(47, t + 0.08);
      }
      const env = envelope(t, duration, amp);
      if (wave === "sawtooth") {
        const filter = ac.createBiquadFilter();
        filter.frequency.value = 1450;
        osc.connect(filter).connect(env);
      } else osc.connect(env);
      osc.start(t);
      osc.stop(t + duration);
    }
    function drum(t: number, snare: boolean) {
      const src = ac.createBufferSource(),
        filter = ac.createBiquadFilter();
      src.buffer = noise!;
      filter.type = snare ? "bandpass" : "highpass";
      filter.frequency.value = snare ? 1800 : 6400;
      src
        .connect(filter)
        .connect(envelope(t, snare ? 0.17 : 0.065, snare ? 0.18 : 0.055));
      src.start(t);
      src.stop(t + 0.2);
    }
    let index = 0,
      when = ac.currentTime + 0.04;
    function schedule() {
      if (request !== revision) return;
      if (when < ac.currentTime) when = ac.currentTime + 0.02;
      while (when < ac.currentTime + 0.32) {
        const beat = index % 8,
          bar = Math.floor(index / 8) % 8,
          root = chart.roots[bar];
        const t = when + (jazz && beat % 2 ? unit / 3 : 0),
          third = chart.minor.includes(bar) ? 3 : 4;
        const voicing = rock
          ? [0, 7, 12]
          : jazz
            ? [third, 7, third === 3 ? 10 : 11, 14]
            : [0, third, 7];
        if (chart.rhythm.includes(beat)) {
          voicing.forEach((offset, i) =>
            tone(
              root + (rock ? 0 : 12) + offset,
              t + i * 0.009,
              unit * (rock ? 1.55 : 3),
              rock ? 0.07 : 0.064,
              rock ? "sawtooth" : "triangle",
            ),
          );
        }
        if (beat % 2 === 0 || (rock && beat === 7))
          tone(
            root + (jazz ? [0, third, 7, 5][beat / 2] : beat === 6 ? 7 : 0),
            t,
            unit * 1.96,
            0.22,
            "sine",
          );
        if (beat === 0 || (beat === 4 && !jazz) || (rock && beat === 3))
          tone(0, t, 0.24, 0.32, "sine");
        if (beat === 2 || beat === 6) drum(t, true);
        if (!jazz || beat % 2 === 0 || beat === 7) drum(t, false);
        // Short answering phrases with a new voicing every two bars.
        if ((bar % 2 ? [1, 2, 5] : [0, 3, 6, 7]).includes(beat)) {
          const degree = voicing[Math.floor(Math.random() * voicing.length)];
          tone(root + 24 + degree, t, 0.46, 0.089, jazz ? "sine" : "triangle");
        }
        when += unit;
        index++;
      }
    }
    schedule();
    timer = window.setInterval(() => {
      try {
        schedule();
      } catch (error) {
        stop();
        log("warn", "Müzik akışı durdu", error);
        onFailure?.();
      }
    }, 65);
  }
  return {
    play,
    stop,
    setVolume,
    get volume() {
      return volume;
    },
    get style() {
      return style;
    },
  };
}
