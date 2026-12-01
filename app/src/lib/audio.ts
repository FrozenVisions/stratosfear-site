type Ambient = {
  context: AudioContext;
  master: GainNode;
  stop: () => void;
};

let ambient: Ambient | null = null;

const CHORD = [220, 261.63, 329.63, 392, 493.88, 659.25];

/** Original midrange pad. Off until the Ambient button is tapped. */
export function toggleAmbient(): boolean {
  if (ambient) {
    ambient.stop();
    ambient = null;
    return false;
  }
  const Ctx =
    window.AudioContext ||
    (window as Window & { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!Ctx) return false;
  const context = new Ctx();
  void context.resume();
  const now = context.currentTime;
  const master = context.createGain();
  master.gain.setValueAtTime(0, now);
  master.gain.linearRampToValueAtTime(0.2, now + 1.3);
  master.connect(context.destination);

  const colour = context.createBiquadFilter();
  colour.type = "lowpass";
  colour.frequency.setValueAtTime(1400, now);
  colour.Q.value = 0.5;
  const sweep = context.createOscillator();
  const sweepGain = context.createGain();
  sweep.frequency.value = 0.07;
  sweepGain.gain.value = 350;
  sweep.connect(sweepGain).connect(colour.frequency);
  sweep.start();

  const delay = context.createDelay();
  delay.delayTime.value = 0.42;
  const feedback = context.createGain();
  feedback.gain.value = 0.32;
  const delayTone = context.createBiquadFilter();
  delayTone.type = "lowpass";
  delayTone.frequency.value = 1600;
  delay.connect(feedback).connect(delayTone).connect(delay);
  const wet = context.createGain();
  wet.gain.value = 0.4;
  delay.connect(wet).connect(master);
  colour.connect(delay);
  const dry = context.createGain();
  dry.gain.value = 0.8;
  colour.connect(dry).connect(master);

  const voices = CHORD.map((freq, index) => {
    const osc = context.createOscillator();
    osc.type = index > 3 ? "triangle" : "sine";
    osc.frequency.value = freq;
    osc.detune.value = index % 2 === 0 ? 6 : -6;
    const gain = context.createGain();
    gain.gain.value = index > 3 ? 0.045 : 0.09;
    const tremolo = context.createOscillator();
    const tremoloGain = context.createGain();
    tremolo.frequency.value = 0.08 + index * 0.015;
    tremoloGain.gain.value = 0.02;
    tremolo.connect(tremoloGain).connect(gain.gain);
    tremolo.start();
    osc.connect(gain).connect(colour);
    osc.start();
    return { osc, tremolo };
  });

  const shimmer = context.createOscillator();
  shimmer.type = "sine";
  shimmer.frequency.value = 988;
  const shimmerGain = context.createGain();
  shimmerGain.gain.value = 0.03;
  const shimmerLfo = context.createOscillator();
  const shimmerDepth = context.createGain();
  shimmerLfo.frequency.value = 0.12;
  shimmerDepth.gain.value = 0.015;
  shimmerLfo.connect(shimmerDepth).connect(shimmerGain.gain);
  shimmer.connect(shimmerGain).connect(colour);
  shimmer.start();
  shimmerLfo.start();

  ambient = {
    context,
    master,
    stop: () => {
      const time = context.currentTime;
      master.gain.cancelScheduledValues(time);
      master.gain.setValueAtTime(master.gain.value, time);
      master.gain.linearRampToValueAtTime(0, time + 0.8);
      window.setTimeout(() => {
        voices.forEach(({ osc, tremolo }) => {
          osc.stop();
          tremolo.stop();
        });
        shimmer.stop();
        shimmerLfo.stop();
        sweep.stop();
        void context.close();
      }, 900);
    },
  };
  return true;
}
