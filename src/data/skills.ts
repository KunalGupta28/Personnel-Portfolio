export type SkillProject = {
  id: string;
  name: string;
  role: string;
};

export type DomainTile = {
  id: string;
  label: string;
  pinColor: "copper" | "burgundy" | "ivory";
  projects: string[];
  /** Foundational CS vs project-proven domains */
  tier: "applied" | "foundational";
};

export type SkillTile = {
  id: string;
  label: string;
  domain: string;
  pinColor: "copper" | "burgundy" | "ivory";
  projects: string[];
  tier: "applied" | "foundational";
};

export const proofProjects: SkillProject[] = [
  { id: "rdt", name: "Repository Digital Twin", role: "Graph + Vector Code Intelligence" },
  { id: "maris", name: "MARIS", role: "Multi-Agent Research Intelligence" },
  { id: "vectube", name: "VecTube", role: "RAG YouTube Summarizer & Q&A" },
  { id: "eeg", name: "EEG Assistive BCI", role: "Motor-Imagery ALS Capstone" },
  { id: "finintel", name: "Financial Intelligence", role: "Financial Analytics & KPIs" },
  { id: "mutualfund", name: "Mutual Fund Analytics", role: "Risk & Monte Carlo Platform" },
  { id: "anpr", name: "Number Plate OCR", role: "Real-Time YOLOv8 + Tesseract" },
  { id: "reid", name: "Person Re-ID & Seg", role: "U-Net & EfficientNet-B0 Vision" },
];

export const domainTiles: DomainTile[] = [
  {
    id: "agentic",
    label: "Agentic AI",
    pinColor: "copper",
    projects: ["maris", "rdt"],
    tier: "applied",
  },
  {
    id: "llm-rag",
    label: "LLMs & RAG",
    pinColor: "ivory",
    projects: ["maris", "vectube", "rdt"],
    tier: "applied",
  },
  {
    id: "ml",
    label: "Machine Learning",
    pinColor: "burgundy",
    projects: ["eeg", "finintel", "mutualfund"],
    tier: "applied",
  },
  {
    id: "dl-cv",
    label: "Deep Learning & CV",
    pinColor: "copper",
    projects: ["eeg", "anpr", "reid"],
    tier: "applied",
  },
  {
    id: "speech-ocr",
    label: "Speech & OCR",
    pinColor: "ivory",
    projects: ["vectube", "anpr"],
    tier: "applied",
  },
  {
    id: "analytics",
    label: "Data & BI Analytics",
    pinColor: "burgundy",
    projects: ["finintel", "mutualfund"],
    tier: "applied",
  },
  {
    id: "backend",
    label: "Backend & Web",
    pinColor: "copper",
    projects: ["rdt", "vectube", "maris", "finintel"],
    tier: "applied",
  },
  {
    id: "data-mlops",
    label: "Data & MLOps",
    pinColor: "ivory",
    projects: ["rdt", "vectube", "eeg", "finintel", "mutualfund"],
    tier: "applied",
  },
];

export const skillTiles: SkillTile[] = [
  { id: "albumentations", label: "Albumentations", domain: "Deep Learning & CV", pinColor: "ivory", projects: ["reid"], tier: "applied" },
  { id: "bm25", label: "BM25 + RRF", domain: "LLMs & RAG", pinColor: "copper", projects: ["maris"], tier: "applied" },
  { id: "chromadb", label: "ChromaDB", domain: "LLMs & RAG", pinColor: "burgundy", projects: ["vectube"], tier: "applied" },
  { id: "docker", label: "Docker", domain: "Data & MLOps", pinColor: "copper", projects: ["rdt", "vectube"], tier: "applied" },
  { id: "efficientnet", label: "EfficientNet-B0", domain: "Deep Learning & CV", pinColor: "ivory", projects: ["reid"], tier: "applied" },
  { id: "etl", label: "ETL Pipelines", domain: "Data & BI Analytics", pinColor: "burgundy", projects: ["finintel", "mutualfund"], tier: "applied" },
  { id: "fastapi", label: "FastAPI", domain: "Backend & Web", pinColor: "copper", projects: ["rdt"], tier: "applied" },
  { id: "whisper", label: "Faster-Whisper", domain: "Speech & OCR", pinColor: "ivory", projects: ["vectube"], tier: "applied" },
  { id: "git", label: "Git & GitHub", domain: "Data & MLOps", pinColor: "burgundy", projects: ["rdt", "maris", "vectube", "eeg"], tier: "applied" },
  { id: "javascript", label: "JavaScript", domain: "Backend & Web", pinColor: "copper", projects: ["vectube", "rdt"], tier: "applied" },
  { id: "langchain", label: "LangChain", domain: "Agentic AI", pinColor: "ivory", projects: ["maris"], tier: "applied" },
  { id: "langgraph", label: "LangGraph", domain: "Agentic AI", pinColor: "burgundy", projects: ["maris"], tier: "applied" },
  { id: "montecarlo", label: "Monte Carlo", domain: "Data & BI Analytics", pinColor: "copper", projects: ["mutualfund"], tier: "applied" },
  { id: "neo4j", label: "Neo4j", domain: "Data & MLOps", pinColor: "ivory", projects: ["rdt"], tier: "applied" },
  { id: "numpy", label: "NumPy & SciPy", domain: "Machine Learning", pinColor: "burgundy", projects: ["eeg", "finintel", "mutualfund"], tier: "applied" },
  { id: "opencv", label: "OpenCV", domain: "Deep Learning & CV", pinColor: "copper", projects: ["anpr", "reid"], tier: "applied" },
  { id: "pandas", label: "Pandas", domain: "Data & BI Analytics", pinColor: "ivory", projects: ["finintel", "mutualfund"], tier: "applied" },
  { id: "plsql", label: "PL/SQL & Triggers", domain: "Data & MLOps", pinColor: "burgundy", projects: ["finintel"], tier: "foundational" },
  { id: "powerbi", label: "Power BI", domain: "Data & BI Analytics", pinColor: "copper", projects: ["finintel", "mutualfund"], tier: "applied" },
  { id: "pydriller", label: "PyDriller", domain: "Data & MLOps", pinColor: "ivory", projects: ["rdt"], tier: "applied" },
  { id: "python", label: "Python", domain: "Machine Learning", pinColor: "burgundy", projects: ["rdt", "maris", "vectube", "eeg", "finintel", "mutualfund", "anpr", "reid"], tier: "applied" },
  { id: "pytorch", label: "PyTorch", domain: "Deep Learning & CV", pinColor: "copper", projects: ["eeg", "reid"], tier: "applied" },
  { id: "qdrant", label: "Qdrant", domain: "LLMs & RAG", pinColor: "ivory", projects: ["rdt", "maris"], tier: "applied" },
  { id: "react", label: "React", domain: "Backend & Web", pinColor: "burgundy", projects: ["rdt"], tier: "applied" },
  { id: "sanic", label: "Sanic", domain: "Backend & Web", pinColor: "copper", projects: ["vectube"], tier: "applied" },
  { id: "sklearn", label: "Scikit-learn", domain: "Machine Learning", pinColor: "ivory", projects: ["eeg", "finintel"], tier: "applied" },
  { id: "sbert", label: "Sentence Transformers", domain: "LLMs & RAG", pinColor: "burgundy", projects: ["rdt", "vectube"], tier: "applied" },
  { id: "sql", label: "SQL & SQLite", domain: "Data & MLOps", pinColor: "copper", projects: ["maris", "vectube", "finintel", "mutualfund"], tier: "applied" },
  { id: "streamlit", label: "Streamlit", domain: "Backend & Web", pinColor: "ivory", projects: ["maris", "finintel"], tier: "applied" },
  { id: "tesseract", label: "Tesseract OCR", domain: "Speech & OCR", pinColor: "burgundy", projects: ["anpr"], tier: "applied" },
  { id: "treesitter", label: "tree-sitter", domain: "LLMs & RAG", pinColor: "copper", projects: ["rdt"], tier: "applied" },
  { id: "unet", label: "U-Net", domain: "Deep Learning & CV", pinColor: "ivory", projects: ["reid"], tier: "applied" },
  { id: "vue", label: "Vue 3 & MV3", domain: "Backend & Web", pinColor: "burgundy", projects: ["vectube"], tier: "applied" },
  { id: "yolov8", label: "YOLOv8", domain: "Deep Learning & CV", pinColor: "copper", projects: ["anpr"], tier: "applied" },
];

export const foundationalTracks = [
  { group: "CS Core", items: ["Data Structures & Algorithms", "OOP", "DBMS & Normalization", "Operating Systems", "Computer Networks"] },
  { group: "Languages & Data", items: ["C / C++", "MATLAB", "Oracle / PostgreSQL", "Statistical & KPI Analysis"] },
  { group: "Evaluation & Ops", items: ["Grounding & Guardrails", "10-Fold Stratified CV", "Experiment Tracking", "Model Quantization"] },
];
