export type ProjectStep = {
  id: string;
  label: string;
  detail: string;
};

export type KeyResult = {
  metric: string;
  text: string;
};

export type WorkProject = {
  id: "rdt" | "vectube" | "eeg";
  index: string;
  title: string;
  tagline: string;
  meta: string;
  accent: string;
  githubUrl: string;
  steps: ProjectStep[];
  results: KeyResult[];
  stack: string[];
  caseStudy: {
    problem: string;
    architecture: string[];
    evaluation: string;
    limitation: string;
  };
};

export const workProjects: WorkProject[] = [
  {
    id: "rdt",
    index: "01 / 03",
    title: "Repository Digital Twin",
    tagline:
      "A codebase knowledge graph combining tree-sitter AST analysis, git history, and vector embeddings to predict change impact with evidence.",
    meta: "Personal project · Software Intelligence · FastAPI & Neo4j",
    accent: "#B77B58",
    githubUrl: "https://github.com/KunalGupta28/Repository-Digital-Twin",
    steps: [
      {
        id: "01",
        label: "Parses AST & git history",
        detail: "Indexes 76 Python files and 200 commits into File, Class, Function, and Commit nodes.",
      },
      {
        id: "02",
        label: "Hybrid graph + vector retrieval",
        detail: "Fuses multi-hop Neo4j Cypher traversals with Qdrant all-MiniLM-L6-v2 semantic search.",
      },
      {
        id: "03",
        label: "Evidence-backed blast radius",
        detail: "Scores affected callers, ownership ratios, and test targets across 40 ground-truth commits.",
      },
    ],
    results: [
      { metric: "40", text: "real Click commits evaluated in benchmark" },
      { metric: "76", text: "Python files & 200 commits indexed in graph" },
      { metric: "0.50", text: "F1 on direct AST targets (0.17 overall static F1)" },
    ],
    stack: ["tree-sitter", "Neo4j", "Qdrant", "PyDriller", "FastAPI", "React", "Cytoscape.js"],
    caseStudy: {
      problem:
        "Standard keyword search and ungrounded LLMs miss structural callers and historical co-change patterns when predicting what breaks after a code edit.",
      architecture: [
        "Static Analyzer: tree-sitter + .scm queries extract CALLS, IMPORTS, DEFINED_IN, and INHERITS_FROM edges.",
        "Git Miner: PyDriller extracts authorship ownership and CO_CHANGED_WITH coupling across 200 recent commits.",
        "Hybrid Retrieval & UI: FastAPI merges Neo4j graph traversals with Qdrant embeddings into a Cytoscape.js blast-radius dashboard.",
      ],
      evaluation:
        "Benchmarked against 40 historical commits from pallets/click: achieves 0.50 F1 on direct static targets (Command.invoke, Path, Argument, Choice) and 0.1717 average F1 overall.",
      limitation:
        "Dynamic dispatch (getattr, decorators like @click.command) is invisible to static AST extraction and explicitly documented rather than overstated.",
    },
  },
  {
    id: "vectube",
    index: "02 / 03",
    title: "VecTube",
    tagline:
      "A local-first YouTube video summarizer and transcript Q&A assistant powered by 5× multi-query RAG expansion inside Chrome.",
    meta: "Full-Stack AI · Chrome Extension & Nuxt · Sanic & ChromaDB",
    accent: "#E7B08E",
    githubUrl: "https://github.com/KunalGupta28/VecTube",
    steps: [
      {
        id: "01",
        label: "Hooks YouTube SPA & audio",
        detail: "Tracks yt-navigate-finish transitions and transcribes audio locally with Faster-Whisper.",
      },
      {
        id: "02",
        label: "5× multi-query RAG expansion",
        detail: "Generates 5 query variants, runs parallel ChromaDB lookups, and deduplicates via SHA-256.",
      },
      {
        id: "03",
        label: "Side-panel & dashboard Q&A",
        detail: "Delivers grounded summaries and chat answers in Chrome Side Panel and Nuxt 3 web app.",
      },
    ],
    results: [
      { metric: "5×", text: "parallel RAG query expansion with SHA-256 dedup" },
      { metric: "2", text: "synchronized UIs: Chrome MV3 Extension + Nuxt 3" },
      { metric: "100%", text: "local-ready stack (Ollama, Whisper, ChromaDB)" },
    ],
    stack: ["Python", "Sanic", "ChromaDB", "Faster-Whisper", "Vue 3", "Nuxt 3", "Manifest V3"],
    caseStudy: {
      problem:
        "Long technical videos are hard to search, and short user questions often miss phrasing inside spoken transcripts.",
      architecture: [
        "Chrome Extension (Manifest V3): Content script injects a floating FAB on youtube.com watch pages; service worker manages Side Panel lifecycle.",
        "AskTube Sanic Engine: Transcribes audio with Faster-Whisper, embeds chunks via Sentence-Transformers (multilingual-e5-base), and persists vectors in ChromaDB + SQLite.",
        "Multi-Query Retrieval: Expands each prompt into 5 varied queries and deduplicates retrieved transcript chunks by SHA-256 hash.",
      ],
      evaluation:
        "Supports zero-cost local inference via Ollama alongside Gemini, OpenAI, Claude, and Mistral providers across both browser extension and Nuxt dashboard.",
      limitation:
        "Uses REST polling and dense cosine retrieval in v1; SSE token streaming and hybrid BM25 + reranking are scoped for the next release.",
    },
  },
  {
    id: "eeg",
    index: "03 / 03",
    title: "EEG Assistive BCI",
    tagline:
      "Deterministic Graph-Centrality EEG channel selection and 5-decoder motor-imagery ensemble for ALS assistive control.",
    meta: "Capstone Research · CPG 224 · PyTorch & Riemannian BCI",
    accent: "#C95A63",
    githubUrl: "https://github.com/KunalGupta28/Capstone_EEG_Final",
    steps: [
      {
        id: "01",
        label: "4–40 Hz signal & graph model",
        detail: "Filters signals zero-phase and models electrode correlation graphs with C3, Cz, C4 guards.",
      },
      {
        id: "02",
        label: "Leakage-free GC_PageRank",
        detail: "Selects optimal channels strictly inside each training fold, pruning ~44% of electrodes.",
      },
      {
        id: "03",
        label: "5-decoder logit ensemble",
        detail: "Fuses EEGNet, ShallowConvNet, EEGConformer, FBCSP, and FBTS across 21 subjects.",
      },
    ],
    results: [
      { metric: "93.50%", text: "10-fold CV accuracy on BCI_III_IVa (vs 92.43% full)" },
      { metric: "~44%", text: "electrode reduction (118 → 65.9 ch, 59 → 33.0 ch)" },
      { metric: "85.79%", text: "mean accuracy on BCI_IV_1 across 21 total subjects" },
    ],
    stack: ["PyTorch", "EEGNet", "EEGConformer", "FBCSP", "FBTS", "SciPy", "10-Fold CV"],
    caseStudy: {
      problem:
        "High-density EEG headsets (59–118 electrodes) add noise, setup time, and overfitting, while stochastic wrappers risk CV data leakage.",
      architecture: [
        "Preprocessing: 4th-order zero-phase Butterworth (4–40 Hz) epoching across BCI_III_IVa, BCI_IV_1, and BCI-4-2a (21 subjects).",
        "Graph Centrality Selection: Weighted PageRank (alpha = 0.85), Betweenness, and Hybrid centrality fitted strictly inside 9 training folds per split.",
        "Ensemble Decoding: Mean logit fusion of PyTorch GPU models (EEGNet, ShallowConvNet, EEGConformer) with FBCSP and Riemannian FBTS.",
      ],
      evaluation:
        "In leakage-free 10-fold stratified CV, GC_PageRank + Ensemble reached 93.50% on BCI_III_IVa (peaking at 98.9%) and 85.79% on BCI_IV_1 while cutting ~44% of channels.",
      limitation:
        "Small subject counts per benchmark (N = 5 to 9) limit two-sided Wilcoxon statistical power, motivating cross-subject transfer learning next.",
    },
  },
];
