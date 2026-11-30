type Ambient = {
  context: AudioContext;
  master: GainNode;
  stop: () => void;
};

let ambient: Ambient | null = null;

/** Original low drone. Off until someone asks for it. */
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
  const master = context.createGain();
  master.gain.value = 0;
  master.connect(context.destination);
  const filter = context.createBiquadFilter();
  filter.type = "lowpass";
  filter.frequency.value = 220;
  filter.connect(master);
  const notes = [55, 82.4, 110];
  const gains = [0.45, 0.22, 0.08];
  const nodes = notes.map((freq, index) => {
    const osc = context.createOscillator();
    osc.type = index === 2 ? "triangle" : "sine";
    osc.frequency.value = freq;
    const gain = context.createGain();
    gain.gain.value = gains[index];
    osc.connect(gain).connect(filter);
    osc.start();
    return osc;
  });
  master.gain.linearRampToValueAtTime(0.04, context.currentTime + 1.6);
  ambient = {
    context,
    master,
    stop: () => {
      master.gain.cancelScheduledValues(context.currentTime);
      master.gain.linearRampToValueAtTime(0, context.currentTime + 0.4);
      window.setTimeout(() => {
        nodes.forEach((node) => node.stop());
        void context.close();
      }, 500);
    },
  };
  if (context.state === "suspended") void context.resume();
  return true;
}
