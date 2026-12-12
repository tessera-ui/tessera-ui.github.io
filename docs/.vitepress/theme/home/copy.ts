interface Link {
  text: string;
  link: string;
}

export interface DemoCopy {
  title: string;
  frameTitle: string;
  run: (size: string) => string;
  loading: string;
  unsupported: string;
  failed: string;
  failedHint: string;
  note: string;
  source: string;
}

export interface BenchmarksCopy {
  title: string;
  median: string;
  lowerIsBetter: string;
  unitFrame: string;
  unitHeap: string;
  notes: string[];
  repo: string;
}

export interface HomeCopy {
  homeLink: string;
  nav: {
    label: string;
    items: Link[];
    language: string;
    theme: string;
    menu: string;
  };
  copy: { label: string; done: string };
  hero: {
    title: string;
    lead: string;
    primary: Link;
  };
  chapter: { lead: string; rest: string };
  demo: DemoCopy;
  benchmarks: BenchmarksCopy;
  showcase: {
    noteTitle: string;
    note: string;
    startTitle: string;
    start: string[];
  };
  features: { title: string; body: string; link?: string }[];
  footer: {
    license: string;
    links: Link[];
  };
}

export const GITHUB = "https://github.com/tessera-ui/tessera";
const API_DOCS = "https://tessera-ui.github.io/tessera/tessera_ui/";

const START = [
  "cargo install cargo-tessera",
  "cargo tessera new my-app",
  "cd my-app && cargo tessera dev",
];

const en: HomeCopy = {
  homeLink: "/",
  nav: {
    label: "Primary",
    items: [
      { text: "Docs", link: "/guide/" },
      { text: "API", link: API_DOCS },
      { text: "Blog", link: "/blog/" },
    ],
    language: "Language",
    theme: "Toggle color theme",
    menu: "Menu",
  },
  copy: { label: "Copy command", done: "Copied" },
  hero: {
    title: "Tessera",
    lead: "A fast, GPU-first Rust UI framework that is declarative and reactive.",
    primary: { text: "Get started", link: "/guide/getting-started" },
  },
  chapter: {
    lead: "Write a function.",
    rest: "Tessera draws the rest.",
  },
  demo: {
    title: "Live demo",
    frameTitle: "Tessera demo running on WebGPU",
    run: (size) => `Run the demo · ${size}`,
    loading: "Loading WebAssembly…",
    unsupported:
      "This browser doesn't expose WebGPU. Try a recent Chrome, Edge or Safari.",
    failed: "Try again",
    failedHint:
      "The demo failed to start. The browser console has the details.",
    note: "* A chat client built with Tessera, compiled to WebAssembly and drawn with WebGPU. The replies are scripted.",
    source: "Demo source",
  },
  benchmarks: {
    title: "Benchmarks",
    median: "Median",
    lowerIsBetter: "Lower is better",
    unitFrame: "µs / frame",
    unitHeap: "Live heap · KiB",
    notes: [
      "* Tested on AMD Ryzen 9 7940HX (Windows x86_64, rustc 1.100.1), 1280×800 pure-CPU headless (no GPU, text-free), 60 × 60 frames.",
      "* scroll_list: 6,000-row virtualized list (32 px rows, 3 sub-elements/row) scrolling at 96 px/s.",
      "* partial_update: 512 nested rounded cards (32×16, ~2,600 nodes), 1 row (16 cards) updated per frame.",
      "* full_update: 1,280 boxes (32×40), 100% dirty per frame (zgui bar capped at 2,200 µs/f to keep the remaining 8 frameworks readable).",
      "* idle: empty-app steady-state Rust heap baseline (Live Heap KiB only).",
    ],
    repo: "Benchmark repo",
  },
  showcase: {
    noteTitle: "How it works",
    note: "The UI is a Rust function of state. Tessera runs these functions as needed to build each frame, then draws it on the GPU using Vulkan, Metal, DirectX 12 or WebGPU. No HTML, no CSS, no WebView.",
    startTitle: "Start a project",
    start: START,
  },
  features: [
    {
      title: "Cross-platform",
      body: "Runs on Windows, macOS, Linux, Android, iOS and the web.",
      link: "/guide/platforms",
    },
    {
      title: "Platform plugins",
      body: "Write a platform plugin to call APIs only one platform has.",
      link: "/guide/plugins",
    },
    {
      title: "Reactive",
      body: "No state notifications to keep in sync by hand.",
      link: "/guide/state",
    },
    {
      title: "Bring your own shader",
      body: "Every effect is a pluggable shader, the built-in component library included.",
      link: "/guide/drawing",
    },
    {
      title: "Modern scaffolding",
      body: "cargo-tessera is all you need, for everything.",
      link: "/guide/cli",
    },
    {
      title: "Pure Rust",
      body: "Plain Rust syntax, 0% RSX.",
      link: "/guide/thinking-in-tessera",
    },
  ],
  footer: {
    license: "Tessera · MIT or Apache-2.0",
    links: [
      { text: "Docs", link: "/guide/" },
      { text: "API", link: API_DOCS },
      { text: "Blog", link: "/blog/" },
      { text: "GitHub", link: GITHUB },
      { text: "Hat tiling", link: "/licenses/hatviz.txt" },
    ],
  },
};

const zh: HomeCopy = {
  homeLink: "/zhHans/",
  nav: {
    label: "主导航",
    items: [
      { text: "文档", link: "/zhHans/guide/" },
      { text: "API", link: API_DOCS },
      { text: "博客", link: "/zhHans/blog/" },
    ],
    language: "语言",
    theme: "切换配色",
    menu: "菜单",
  },
  copy: { label: "复制命令", done: "已复制" },
  hero: {
    title: "Tessera",
    lead: "快速、GPU 优先的 Rust UI 框架，声明式且响应式。",
    primary: { text: "开始使用", link: "/zhHans/guide/getting-started" },
  },
  chapter: {
    lead: "写一个函数，",
    rest: "剩下的交给 Tessera 绘制。",
  },
  demo: {
    title: "在线演示",
    frameTitle: "运行在 WebGPU 上的 Tessera 演示",
    run: (size) => `运行演示 · ${size}`,
    loading: "正在加载 WebAssembly…",
    unsupported:
      "当前浏览器没有提供 WebGPU，请换用较新的 Chrome、Edge 或 Safari。",
    failed: "重试",
    failedHint: "演示启动失败，详情见浏览器控制台。",
    note: "* 用 Tessera 写的聊天客户端，编译为 WebAssembly，通过 WebGPU 绘制。回复内容是预设的。",
    source: "演示源码",
  },
  benchmarks: {
    title: "性能基准",
    median: "中位数",
    lowerIsBetter: "越低越好",
    unitFrame: "µs / 帧",
    unitHeap: "稳态堆内存 · KiB",
    notes: [
      "* 测试环境：AMD Ryzen 9 7940HX（Windows x86_64，rustc 1.100.1），1280×800 纯 CPU 无头模式（无 GPU、无文本），60 × 60 帧。",
      "* scroll_list：6,000 行虚拟化列表（行高 32 px，每行 3 个子元素），以 96 px/s 滚动。",
      "* partial_update：512 个嵌套圆角卡片（32×16，约 2,600 节点），每帧更新 1 行（16 张卡）。",
      "* full_update：1,280 个色块（32×40），每帧全量更新（zgui 进度条截断在 2,200 µs/f 以保证其余 8 个框架可读）。",
      "* idle：空应用稳态 Rust 堆内存基线（仅测 Live Heap KiB）。",
    ],
    repo: "基准仓库",
  },
  showcase: {
    noteTitle: "工作方式",
    note: "界面是关于状态的 Rust 函数。Tessera 按需执行它们来构建每帧，并通过 GPU 在 Vulkan、Metal、DirectX 12 或 WebGPU 上绘制。没有 HTML，没有 CSS，没有 WebView。",
    startTitle: "创建项目",
    start: START,
  },
  features: [
    {
      title: "跨平台支持",
      body: "支持 Windows、macOS、Linux、Android、iOS 和 Web。",
      link: "/zhHans/guide/platforms",
    },
    {
      title: "平台插件",
      body: "编写平台插件，调用平台特有的 API。",
      link: "/zhHans/guide/plugins",
    },
    {
      title: "响应式",
      body: "无需维护复杂的状态通知。",
      link: "/zhHans/guide/state",
    },
    {
      title: "自定义着色器",
      body: "用插件式着色器编写一切效果，内置组件库也不例外。",
      link: "/zhHans/guide/drawing",
    },
    {
      title: "现代的脚手架",
      body: "仅需 cargo-tessera 便可完成一切操作。",
      link: "/zhHans/guide/cli",
    },
    {
      title: "纯粹的 Rust",
      body: "纯粹的 Rust 语法，0% RSX。",
      link: "/zhHans/guide/thinking-in-tessera",
    },
  ],
  footer: {
    license: "Tessera · MIT 或 Apache-2.0",
    links: [
      { text: "文档", link: "/zhHans/guide/" },
      { text: "API", link: API_DOCS },
      { text: "博客", link: "/zhHans/blog/" },
      { text: "GitHub", link: GITHUB },
      { text: "密铺图案", link: "/licenses/hatviz.txt" },
    ],
  },
};

/** Homepage copy by locale code (see docs/.vitepress/locales.ts). */
export const copies: Record<string, HomeCopy> = { en, zh };
