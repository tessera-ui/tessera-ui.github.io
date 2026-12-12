<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from "vue";
import type { BenchmarksCopy } from "./copy";

defineProps<{ copy: BenchmarksCopy }>();

const REPO = "https://github.com/tessera-ui/tessera-benchmark";

interface FrameEntry {
  framework: string;
  version: string;
  median: number;
  p95: number;
  allocs: number;
  allocKib: number;
  liveKib: number;
}

interface HeapEntry {
  framework: string;
  version: string;
  liveKib: number;
}

type Scenario =
  | {
      id: string;
      kind: "frame";
      max: number;
      entries: FrameEntry[];
    }
  | {
      id: string;
      kind: "heap";
      max: number;
      entries: HeapEntry[];
    };

const SCENARIOS: Scenario[] = [
  {
    id: "scroll_list",
    kind: "frame",
    max: 121.5,
    entries: [
      {
        framework: "tessera",
        version: "4.0.0@main",
        median: 7.16,
        p95: 7.89,
        allocs: 10.4,
        allocKib: 3.8,
        liveKib: 1000.9,
      },
      {
        framework: "cranpose",
        version: "0.32.0",
        median: 10.34,
        p95: 11.13,
        allocs: 9.9,
        allocKib: 2.33,
        liveKib: 392.7,
      },
      {
        framework: "nsh",
        version: "0.4.0",
        median: 11.59,
        p95: 12.16,
        allocs: 4.0,
        allocKib: 0.91,
        liveKib: 3664.5,
      },
      {
        framework: "xilem",
        version: "0.5.0",
        median: 19.93,
        p95: 22.8,
        allocs: 53.5,
        allocKib: 132.1,
        liveKib: 854.9,
      },
      {
        framework: "iced",
        version: "0.14.2",
        median: 21.24,
        p95: 24.06,
        allocs: 465.0,
        allocKib: 25.95,
        liveKib: 41.8,
      },
      {
        framework: "egui",
        version: "0.37.0",
        median: 30.18,
        p95: 31.23,
        allocs: 109.3,
        allocKib: 96.85,
        liveKib: 360.4,
      },
      {
        framework: "gpui-fast",
        version: "0.1.13",
        median: 49.7,
        p95: 53.38,
        allocs: 110.3,
        allocKib: 66.7,
        liveKib: 4866.7,
      },
      {
        framework: "zgui",
        version: "0.1.0",
        median: 97.73,
        p95: 106.55,
        allocs: 859.4,
        allocKib: 56.87,
        liveKib: 3315.1,
      },
      {
        framework: "gpui",
        version: "0.3.11",
        median: 116.79,
        p95: 121.5,
        allocs: 300.6,
        allocKib: 154.3,
        liveKib: 2521.3,
      },
    ],
  },
  {
    id: "partial_update",
    kind: "frame",
    max: 1224.67,
    entries: [
      {
        framework: "cranpose",
        version: "0.32.0",
        median: 67.68,
        p95: 83.19,
        allocs: 10.9,
        allocKib: 1.91,
        liveKib: 3513.0,
      },
      {
        framework: "nsh",
        version: "0.4.0",
        median: 83.52,
        p95: 108.45,
        allocs: 482.6,
        allocKib: 134.69,
        liveKib: 17663.8,
      },
      {
        framework: "tessera",
        version: "4.0.0@main",
        median: 86.95,
        p95: 94.38,
        allocs: 5.0,
        allocKib: 18.17,
        liveKib: 8720.8,
      },
      {
        framework: "iced",
        version: "0.14.2",
        median: 214.4,
        p95: 226.4,
        allocs: 3566.0,
        allocKib: 188.41,
        liveKib: 1012.2,
      },
      {
        framework: "gpui-fast",
        version: "0.1.13",
        median: 269.82,
        p95: 276.73,
        allocs: 499.9,
        allocKib: 333.04,
        liveKib: 9972.8,
      },
      {
        framework: "zgui",
        version: "0.1.0",
        median: 568.51,
        p95: 636.82,
        allocs: 2298.7,
        allocKib: 203.1,
        liveKib: 95077.8,
      },
      {
        framework: "gpui",
        version: "0.3.11",
        median: 596.61,
        p95: 620.73,
        allocs: 507.0,
        allocKib: 462.15,
        liveKib: 10040.5,
      },
      {
        framework: "xilem",
        version: "0.5.0",
        median: 770.02,
        p95: 812.57,
        allocs: 668.3,
        allocKib: 2149.36,
        liveKib: 17247.8,
      },
      {
        framework: "egui",
        version: "0.37.0",
        median: 1139.53,
        p95: 1224.67,
        allocs: 2167.0,
        allocKib: 4125.08,
        liveKib: 1765.0,
      },
    ],
  },
  {
    id: "full_update",
    kind: "frame",
    max: 2200,
    entries: [
      {
        framework: "iced",
        version: "0.14.2",
        median: 245.96,
        p95: 248.84,
        allocs: 5318.0,
        allocKib: 318.96,
        liveKib: 632.7,
      },
      {
        framework: "egui",
        version: "0.37.0",
        median: 311.09,
        p95: 347.97,
        allocs: 115.0,
        allocKib: 1356.97,
        liveKib: 1121.0,
      },
      {
        framework: "tessera",
        version: "4.0.0@main",
        median: 1014.59,
        p95: 1049.16,
        allocs: 4.0,
        allocKib: 11.52,
        liveKib: 4527.7,
      },
      {
        framework: "cranpose",
        version: "0.32.0",
        median: 1256.6,
        p95: 1601.78,
        allocs: 89.0,
        allocKib: 196.55,
        liveKib: 2425.2,
      },
      {
        framework: "gpui-fast",
        version: "0.1.13",
        median: 1258.85,
        p95: 1300.29,
        allocs: 2114.0,
        allocKib: 2838.77,
        liveKib: 7528.0,
      },
      {
        framework: "gpui",
        version: "0.3.11",
        median: 1404.14,
        p95: 1456.49,
        allocs: 1549.0,
        allocKib: 1708.91,
        liveKib: 8336.0,
      },
      {
        framework: "nsh",
        version: "0.4.0",
        median: 1514.15,
        p95: 1701.6,
        allocs: 7995.9,
        allocKib: 4075.51,
        liveKib: 12926.2,
      },
      {
        framework: "xilem",
        version: "0.5.0",
        median: 1626.27,
        p95: 1979.49,
        allocs: 8351.1,
        allocKib: 3605.77,
        liveKib: 10888.2,
      },
      {
        framework: "zgui",
        version: "0.1.0",
        median: 17161.71,
        p95: 18902.8,
        allocs: 109986.4,
        allocKib: 6276.56,
        liveKib: 36371.7,
      },
    ],
  },
  {
    id: "idle",
    kind: "heap",
    max: 2577.1,
    entries: [
      { framework: "iced", version: "0.14.2", liveKib: 1.6 },
      { framework: "xilem", version: "0.5.0", liveKib: 112.0 },
      { framework: "tessera", version: "4.0.0@main", liveKib: 185.3 },
      { framework: "cranpose", version: "0.32.0", liveKib: 197.6 },
      { framework: "egui", version: "0.37.0", liveKib: 286.8 },
      { framework: "nsh", version: "0.4.0", liveKib: 654.7 },
      { framework: "zgui", version: "0.1.0", liveKib: 664.6 },
      { framework: "gpui", version: "0.3.11", liveKib: 2196.5 },
      { framework: "gpui-fast", version: "0.1.13", liveKib: 2577.1 },
    ],
  },
];

const pct = (value: number, max: number) =>
  `${Math.min(100, (value / max) * 100).toFixed(2)}%`;

const frameTooltip = (e: FrameEntry) =>
  `${e.framework} (${e.version}) — median ${e.median.toFixed(2)} µs/f, p95 ${e.p95.toFixed(2)} µs/f, ${e.allocs.toFixed(1)} allocs/f, ${e.allocKib.toFixed(2)} KiB/f, ${e.liveKib.toFixed(1)} KiB live heap`;

const heapTooltip = (e: HeapEntry) =>
  `${e.framework} (${e.version}) — ${e.liveKib.toFixed(1)} KiB live heap`;

const root = ref<HTMLElement>();
const waiting = ref(false);
let observer: IntersectionObserver | undefined;

onMounted(() => {
  if (
    !root.value ||
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  )
    return;
  waiting.value = true;
  observer = new IntersectionObserver(
    ([entry]) => {
      if (!entry.isIntersecting) return;
      waiting.value = false;
      observer?.disconnect();
    },
    { threshold: 0.12 },
  );
  observer.observe(root.value);
});

onBeforeUnmount(() => {
  observer?.disconnect();
});
</script>

<template>
  <section ref="root" class="bench" :class="{ 'is-waiting': waiting }">
    <div class="bench__head">
      <p class="label">{{ copy.title }}</p>
      <div class="bench__legend label" aria-hidden="true">
        <span class="bench__key">
          <span class="bench__swatch bench__swatch--med" />
          {{ copy.median }}
        </span>
        <span class="bench__key">
          <span class="bench__swatch bench__swatch--p95" />
          p95
        </span>
        <span class="bench__sep">·</span>
        <span>{{ copy.lowerIsBetter }}</span>
      </div>
    </div>

    <div class="bench__grid">
      <article
        v-for="scenario in SCENARIOS"
        :key="scenario.id"
        class="bench__cell"
      >
        <div class="bench__cell-head">
          <h3 class="bench__name">{{ scenario.id }}</h3>
          <span class="bench__unit label">
            {{ scenario.kind === "heap" ? copy.unitHeap : copy.unitFrame }}
          </span>
        </div>

        <ul v-if="scenario.kind === 'frame'" class="bench__rows">
          <li
            v-for="(entry, index) in scenario.entries"
            :key="entry.framework"
            class="bench__row"
            :class="{
              'is-first': index === 0,
              'is-tessera': entry.framework === 'tessera',
            }"
            :style="{ '--i': index }"
            :title="frameTooltip(entry)"
          >
            <span class="bench__fw">{{ entry.framework }}</span>
            <span class="bench__track" aria-hidden="true">
              <span
                class="bench__bar bench__bar--p95"
                :style="{ width: pct(entry.p95, scenario.max) }"
              />
              <span
                class="bench__bar bench__bar--med"
                :style="{ width: pct(entry.median, scenario.max) }"
              />
            </span>
            <span class="bench__val">
              <span class="bench__num">{{ entry.median.toFixed(2) }}</span>
              <span class="bench__sub">/ {{ entry.p95.toFixed(2) }}</span>
            </span>
          </li>
        </ul>

        <ul v-else class="bench__rows">
          <li
            v-for="(entry, index) in scenario.entries"
            :key="entry.framework"
            class="bench__row"
            :class="{
              'is-first': index === 0,
              'is-tessera': entry.framework === 'tessera',
            }"
            :style="{ '--i': index }"
            :title="heapTooltip(entry)"
          >
            <span class="bench__fw">{{ entry.framework }}</span>
            <span class="bench__track" aria-hidden="true">
              <span
                class="bench__bar bench__bar--med"
                :style="{ width: pct(entry.liveKib, scenario.max) }"
              />
            </span>
            <span class="bench__val bench__val--single">
              <span class="bench__num">{{ entry.liveKib.toFixed(1) }}</span>
              <span class="bench__sub">KiB</span>
            </span>
          </li>
        </ul>
      </article>
    </div>

    <div class="bench__foot">
      <div class="bench__notes">
        <p v-for="note in copy.notes" :key="note">{{ note }}</p>
      </div>
      <a class="bench__source" :href="REPO" target="_blank" rel="noopener">
        {{ copy.repo }} ↗
      </a>
    </div>
  </section>
</template>
