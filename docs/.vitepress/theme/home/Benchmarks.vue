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
    id: "dense_boxes",
    kind: "frame",
    max: 122.94,
    entries: [
      {
        framework: "tessera",
        version: "4.0.0@main",
        median: 39.35,
        p95: 40.44,
        allocs: 157.4,
        allocKib: 29.36,
        liveKib: 1308.7,
      },
      {
        framework: "gpui-fast",
        version: "0.1.13",
        median: 60.03,
        p95: 62.21,
        allocs: 164.4,
        allocKib: 67.21,
        liveKib: 3686.7,
      },
      {
        framework: "nsh",
        version: "0.4.0",
        median: 61.72,
        p95: 84.81,
        allocs: 406.9,
        allocKib: 103.45,
        liveKib: 6068.8,
      },
      {
        framework: "gpui",
        version: "0.3.11",
        median: 103.76,
        p95: 122.94,
        allocs: 223.0,
        allocKib: 170.68,
        liveKib: 3244.0,
      },
      {
        framework: "egui",
        version: "0.37.0",
        median: 119.17,
        p95: 120.66,
        allocs: 261.0,
        allocKib: 244.51,
        liveKib: 630.7,
      },
    ],
  },
  {
    id: "scroll_list",
    kind: "frame",
    max: 95.52,
    entries: [
      {
        framework: "nsh",
        version: "0.4.0",
        median: 15.29,
        p95: 16.44,
        allocs: 3.0,
        allocKib: 1.31,
        liveKib: 2488.7,
      },
      {
        framework: "tessera",
        version: "4.0.0@main",
        median: 17.92,
        p95: 19.68,
        allocs: 70.5,
        allocKib: 20.6,
        liveKib: 1072.3,
      },
      {
        framework: "egui",
        version: "0.37.0",
        median: 37.66,
        p95: 39.37,
        allocs: 194.2,
        allocKib: 68.19,
        liveKib: 372.2,
      },
      {
        framework: "gpui-fast",
        version: "0.1.13",
        median: 46.03,
        p95: 51.76,
        allocs: 104.2,
        allocKib: 59.25,
        liveKib: 4196.6,
      },
      {
        framework: "gpui",
        version: "0.3.11",
        median: 88.78,
        p95: 95.52,
        allocs: 239.9,
        allocKib: 124.08,
        liveKib: 2465.2,
      },
    ],
  },
  {
    id: "dense_layout",
    kind: "frame",
    max: 417.29,
    entries: [
      {
        framework: "nsh",
        version: "0.4.0",
        median: 73.25,
        p95: 95.65,
        allocs: 374.7,
        allocKib: 92.12,
        liveKib: 8067.9,
      },
      {
        framework: "tessera",
        version: "4.0.0@main",
        median: 77.81,
        p95: 89.08,
        allocs: 157.6,
        allocKib: 42.7,
        liveKib: 2731.1,
      },
      {
        framework: "gpui-fast",
        version: "0.1.13",
        median: 115.62,
        p95: 123.3,
        allocs: 343.7,
        allocKib: 197.94,
        liveKib: 4082.2,
      },
      {
        framework: "gpui",
        version: "0.3.11",
        median: 183.71,
        p95: 201.5,
        allocs: 345.0,
        allocKib: 227.93,
        liveKib: 3497.1,
      },
      {
        framework: "egui",
        version: "0.37.0",
        median: 375.5,
        p95: 417.29,
        allocs: 745.0,
        allocKib: 922.57,
        liveKib: 654.7,
      },
    ],
  },
  {
    id: "idle",
    kind: "heap",
    max: 2577.2,
    entries: [
      { framework: "tessera", version: "4.0.0@main", liveKib: 271.9 },
      { framework: "egui", version: "0.37.0", liveKib: 286.8 },
      { framework: "nsh", version: "0.4.0", liveKib: 654.7 },
      { framework: "gpui", version: "0.3.11", liveKib: 2196.5 },
      { framework: "gpui-fast", version: "0.1.13", liveKib: 2577.2 },
    ],
  },
];

const pct = (value: number, max: number) =>
  `${((value / max) * 100).toFixed(2)}%`;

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
