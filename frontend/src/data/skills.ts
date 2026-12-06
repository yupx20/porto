import type { Skill, RadarDataPoint } from '../types';

/**
 * Technical skills data organized by category.
 * Derived from public repositories on github.com/yupx20 and professional experience.
 */
export const skills: Skill[] = [
  // ── Frontend ──────────────────────────────────────────────
  { name: 'React.js', level: 90, category: 'Frontend', icon: 'Code2' },
  { name: 'Next.js', level: 88, category: 'Frontend', icon: 'Globe' },
  { name: 'TypeScript / JavaScript', level: 88, category: 'Frontend', icon: 'FileCode' },
  { name: 'Tailwind CSS', level: 92, category: 'Frontend', icon: 'Palette' },
  { name: 'Blade Templates & Vite', level: 85, category: 'Frontend', icon: 'Layers' },
  { name: 'HTML5 / CSS3', level: 94, category: 'Frontend', icon: 'Globe' },

  // ── Backend ───────────────────────────────────────────────
  { name: 'Python (FastAPI, Django, Flask)', level: 93, category: 'Backend', icon: 'Terminal' },
  { name: 'PHP (Laravel)', level: 88, category: 'Backend', icon: 'Server' },
  { name: 'RESTful APIs & Auth (JWT, Basic)', level: 92, category: 'Backend', icon: 'Workflow' },
  { name: 'Model Context Protocol (MCP)', level: 86, category: 'Backend', icon: 'Cpu' },
  { name: 'Service-Layer Architecture', level: 86, category: 'Backend', icon: 'Layers' },

  // ── Database ──────────────────────────────────────────────
  { name: 'PostgreSQL (Neon / AsyncPG)', level: 89, category: 'Database', icon: 'Database' },
  { name: 'MySQL', level: 88, category: 'Database', icon: 'Database' },
  { name: 'Eloquent ORM & SQLAlchemy', level: 86, category: 'Database', icon: 'Zap' },
  { name: 'ChromaDB (Vector Database)', level: 86, category: 'Database', icon: 'Database' },
  { name: 'Parquet & PyArrow Storage', level: 84, category: 'Database', icon: 'Layers' },

  // ── Cloud & DevOps ────────────────────────────────────────
  { name: 'Git & GitHub Actions', level: 90, category: 'Cloud & DevOps', icon: 'GitBranch' },
  { name: 'Docker & Docker Compose', level: 84, category: 'Cloud & DevOps', icon: 'Container' },
  { name: 'Vercel & Streamlit Cloud', level: 88, category: 'Cloud & DevOps', icon: 'Cloud' },
  { name: 'PyTest Automated Testing', level: 84, category: 'Cloud & DevOps', icon: 'Settings' },
  { name: 'Linux & Google Cloud Platform', level: 80, category: 'Cloud & DevOps', icon: 'Terminal' },

  // ── System Architecture ───────────────────────────────────
  { name: 'Relational Database Design', level: 89, category: 'System Architecture', icon: 'LayoutDashboard' },
  { name: 'Data Pipelines & Backtesting', level: 88, category: 'System Architecture', icon: 'Workflow' },
  { name: 'RAG & MCP Integration', level: 89, category: 'System Architecture', icon: 'Network' },
  { name: 'SDLC Principles & Practices', level: 90, category: 'System Architecture', icon: 'Settings' },

  // ── AI ────────────────────────────────────────────────────
  { name: 'NLP (SkillNER, KeyBERT, TF-IDF)', level: 90, category: 'AI', icon: 'FileCode' },
  { name: 'RAG & Sentence Transformers', level: 92, category: 'AI', icon: 'Sparkles' },
  { name: 'LangChain & LangGraph', level: 90, category: 'AI', icon: 'Workflow' },
  { name: 'Groq & Google Gemini API', level: 92, category: 'AI', icon: 'Cpu' },
  { name: 'Time-Series Forecasting (Prophet)', level: 88, category: 'AI', icon: 'Layers' },
  { name: 'OpenCV & K-Means Clustering', level: 82, category: 'AI', icon: 'Smartphone' },
  { name: 'Pandas, NumPy, Plotly & PyMuPDF', level: 90, category: 'AI', icon: 'Layers' },
];

/**
 * Radar chart data — skill proficiency assessment per category.
 * Used by the SkillRadar hexagonal chart component.
 */
export const radarData: RadarDataPoint[] = [
  { category: 'Frontend', value: 89 },
  { category: 'Backend', value: 92 },
  { category: 'Database', value: 87 },
  { category: 'Cloud & DevOps', value: 85 },
  { category: 'System Architecture', value: 89 },
  { category: 'AI', value: 91 },
];
