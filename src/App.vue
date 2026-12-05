<script setup lang="ts">
import { ref, computed, onMounted, onBeforeUnmount } from 'vue';
import { analyse } from './rhythm';
const taps = ref<number[]>([]);
const analysis = computed(() => analyse(taps.value));
const playing = ref('');
const error = ref('');
let ctx: AudioContext | null = null;
let timer: ReturnType<typeof setTimeout>;
function tap() {
  const now = performance.now();
  if (taps.value.length < 12 && !playing.value) taps.value.push(now);
}
function key(e: KeyboardEvent) {
  if (
    e.code === 'Space' &&
    !e.repeat &&
    (e.target === document.body || e.target === document.documentElement)
  ) {
    e.preventDefault();
    tap();
  }
}
function stop() {
  clearTimeout(timer);
  if (ctx) void ctx.close();
  ctx = null;
  playing.value = '';
}
async function play(which: 'offsets' | 'grid') {
  if (!analysis.value) return;
  stop();
  error.value = '';
  try {
    const audio = new AudioContext();
    ctx = audio;
    await audio.resume();
    playing.value = which;
    const times = analysis.value[which];
    const playbackStart = audio.currentTime;
    for (const ms of times) {
      const osc = audio.createOscillator();
      const gain = audio.createGain();
      const start = playbackStart + ms / 1000;
      osc.frequency.value = 740;
      gain.gain.setValueAtTime(0.15, start);
      gain.gain.exponentialRampToValueAtTime(0.001, start + 0.07);
      osc.connect(gain).connect(audio.destination);
      osc.start(start);
      osc.stop(start + 0.07);
    }
    timer = setTimeout(stop, times[times.length - 1] + 120);
  } catch {
    stop();
    error.value = 'Audio playback is unavailable.';
  }
}
onMounted(() => window.addEventListener('keydown', key));
onBeforeUnmount(() => {
  window.removeEventListener('keydown', key);
  stop();
});
</script>
<template>
  <main>
    <header>
      <small>Rhythm room</small>
      <h1>Tape Measure Orchestra</h1>
      <p>Tap a short phrase and hear how tightly it fits the beat.</p>
    </header>
    <section class="stage">
      <h2>Pulse ruler</h2>
      <div class="ruler">
        <i v-for="(_, i) in taps" :key="i">{{ i + 1 }}</i>
      </div>
      <p>{{ taps.length }} / 12 taps</p>
      <div class="row">
        <button :disabled="taps.length >= 12 || !!playing" @click="tap">Tap beat</button>
        <button
          @click="
            stop();
            taps = [];
          "
        >
          Clear take
        </button>
      </div>
      <p>Tap the button or press Space on the page.</p>
    </section>
    <section class="panel">
      <h2>Timing notes</h2>
      <template v-if="analysis">
        <p>Typical beat: {{ Math.round(analysis.beat) }} ms</p>
        <ul>
          <li v-for="(offset, i) in analysis.errors" :key="i">
            Beat {{ i + 1 }} ·
            {{
              offset === 0
                ? 'on grid'
                : Math.abs(offset) + ' ms ' + (offset < 0 ? 'early' : 'late')
            }}
          </li>
        </ul>
        <div class="row">
          <button :disabled="!!playing" @click="play('offsets')">Hear original</button>
          <button :disabled="!!playing" @click="play('grid')">Hear aligned</button>
          <button v-if="playing" @click="stop">Stop playback</button>
        </div>
      </template>
      <p v-else>Record at least two beats to compare your timing.</p>
      <p v-if="error" role="alert">{{ error }}</p>
    </section>
  </main>
</template>
<style scoped>
.ruler {
  min-height: 75px;
  border-bottom: 12px solid var(--accent);
  background: repeating-linear-gradient(90deg, transparent 0 17px, #8d9877 17px 18px);
  display: flex;
  flex-wrap: wrap;
  align-items: end;
  gap: 4px;
  padding: 8px;
}
.ruler i {
  background: var(--accent);
  color: var(--ink);
  padding: 3px 6px;
  font: 700 1rem monospace;
}
</style>
