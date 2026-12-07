import type { Project } from '../types';

/**
 * Projects data synchronized with public repositories on github.com/yupx20.
 */
export const projects: Project[] = [
  {
    id: 1,
    name: 'fmcg-sales-forecasting',
    description:
      'Interactive demand forecasting pipeline and Streamlit executive dashboard integrated with an authenticated FastAPI REST service and read-only Model Context Protocol (MCP) layer built on 190,757 Kaggle FMCG daily transactions.',
    primary_language: 'Python',
    language_color: '#3572A5',
    topics: ['fastapi', 'streamlit', 'prophet', 'mcp', 'plotly', 'docker'],
    stars: 0,
    forks: 0,
    last_commit: '2026-12-06T02:00:36Z',
    demo_url: 'https://fmcg-sales-forecasting-yupx20.streamlit.app',
    github_url: 'https://github.com/yupx20/fmcg-sales-forecasting',
    project_url: 'https://fmcg-sales-forecasting-yupx20.streamlit.app',
    is_featured: true,
    readme_html: `<h3>FMCG Multi-Branch Sales Forecasting &amp; LLM Protocol Layer</h3>
<p>End-to-end demand forecasting pipeline, authenticated FastAPI REST service, interactive Streamlit executive dashboard, and read-only Model Context Protocol (MCP) layer built on public Kaggle retail/FMCG distribution data.</p>
<h4>Pipeline &amp; Architecture</h4>
<ul>
<li>Ingests 190,757 daily transactions across 3 regional branches, 14 brands, and 30 SKUs into compressed Parquet storage</li>
<li>Unifies SKUs into 7 canonical product families using Disjoint-Set Union-Find with zero alias collisions</li>
<li>Runs 3-fold rolling-origin backtesting across Naive, SES, Holt (Damped Trend), and Prophet evaluated by WAPE</li>
<li>Exposes HTTP Basic Auth FastAPI endpoints, interactive Plotly visualizations, and read-only MCP tools with 19 pytest unit tests</li>
</ul>
<h4>Tech Stack</h4>
<p>Python, FastAPI, Streamlit, Prophet, Plotly, Pandas, PyArrow, MCP, Docker, PyTest</p>`,
  },
  {
    id: 2,
    name: 'finselor',
    description:
      'Web-based smart personal finance management application with cashflow tracking, savings goals, AI-powered investment allocation via Google Gemini, and Excel/CSV exports, built with Next.js, FastAPI, and PostgreSQL (Neon).',
    primary_language: 'TypeScript',
    language_color: '#3178C6',
    topics: ['nextjs', 'fastapi', 'postgresql', 'gemini-ai', 'docker', 'vercel'],
    stars: 0,
    forks: 0,
    last_commit: '2026-11-28T06:59:43Z',
    demo_url: 'https://finselor.vercel.app',
    github_url: 'https://github.com/yupx20/finselor',
    project_url: 'https://finselor.vercel.app',
    is_featured: true,
    readme_html: `<h3>Finselor — Smart Personal Finance Manager</h3>
<p>Fullstack personal finance suite deployed on Vercel (Next.js frontend + Python Serverless FastAPI backend) backed by Neon PostgreSQL.</p>
<h4>Key Features</h4>
<ul>
<li>Cashflow dashboard with monthly KPI cards, 6-month trends, and category breakdowns</li>
<li>Transactions manager and savings goals with progress tracking and quick deposit presets</li>
<li>AI Investment Advisor generating risk-profile-matched allocations via Google Gemini with anonymized prompts</li>
<li>Styled Excel (.xlsx) and CSV data export plus automatic browser localStorage Demo Mode fallback</li>
</ul>
<h4>Tech Stack</h4>
<p>Next.js, TypeScript, FastAPI, PostgreSQL (AsyncPG / Neon), Google Gemini API, Docker</p>`,
  },
  {
    id: 3,
    name: 'sfia_skillmapping_project',
    description:
      'NLP thesis project and interactive Flask web application for extracting IT technical skills from 1,391 LinkedIn and JobStreet postings and mapping them into the SFIA 9 competency taxonomy across Levels 1-7.',
    primary_language: 'Python',
    language_color: '#3572A5',
    topics: ['nlp', 'flask', 'keybert', 'skillner', 'sfia-9', 'docker'],
    stars: 0,
    forks: 0,
    last_commit: '2026-11-10T06:09:22Z',
    github_url: 'https://github.com/yupx20/sfia_skillmapping_project',
    project_url: 'https://github.com/yupx20/sfia_skillmapping_project',
    is_featured: true,
    readme_html: `<h3>SFIA Skill Mapping &amp; Competency Intelligence</h3>
<p>End-to-end NLP framework and Flask web application mapping unstructured job descriptions into 147 SFIA 9 skills and 672 level statements.</p>
<h4>Methodology &amp; Results</h4>
<ul>
<li>5-stage NLP pipeline: cleaning, multilingual Indonesian translation, SkillNER + WordNet Query Expansion + KeyBERT extraction, TF-IDF cosine similarity mapping, and hierarchical level expansion</li>
<li>Achieved 79.58% F1-score (94.94% recall) on the Computer Science benchmark cluster</li>
<li>Interactive Flask web UI supporting live LinkedIn/JobStreet scraping, model switching, threshold tuning, SFIA radar charts, and JSON export</li>
</ul>
<h4>Tech Stack</h4>
<p>Python, Flask, SkillNER, KeyBERT (all-MiniLM-L6-v2), WordNet, TF-IDF, JavaScript, Docker</p>`,
  },
  {
    id: 4,
    name: 'resume-rag-chatbot',
    description:
      'Retrieval-Augmented Generation (RAG) chatbot answering questions about background, skills, and experience directly from resume PDF using Python vector ingestion, ChromaDB, Sentence Transformers, and Groq API streaming.',
    primary_language: 'JavaScript',
    language_color: '#F1E05A',
    topics: ['nextjs', 'react', 'rag', 'groq', 'chromadb', 'sentence-transformers'],
    stars: 0,
    forks: 0,
    last_commit: '2026-10-16T01:26:54Z',
    demo_url: 'https://resume-rag-chatbot.vercel.app',
    github_url: 'https://github.com/yupx20/resume-rag-chatbot',
    project_url: 'https://resume-rag-chatbot.vercel.app',
    is_featured: true,
    readme_html: `<h3>Resume Chatbot (Retrieval Augmented Generation)</h3>
<p>Interactive conversational interface grounded on personal resume documentation using semantic search and RAG, deployed on Vercel.</p>
<h4>System Architecture</h4>
<ul>
<li>Python ingestion script parses resume PDF, chunks text, and computes dense embeddings with ChromaDB and Sentence Transformers (all-MiniLM-L6-v2)</li>
<li>Exports precomputed embeddings into JSON for low-latency serverless retrieval</li>
<li>Next.js App Router API matches relevant sections and streams responses via Groq API</li>
</ul>
<h4>Tech Stack</h4>
<p>Next.js 15, React 19, JavaScript, Python, ChromaDB, Sentence Transformers, Groq API</p>`,
  },
  {
    id: 5,
    name: 'job-recommendation-chatbot',
    description:
      'AI career assistant built with Streamlit, PyMuPDF, LangChain, LangGraph, and Google Gemini API. Analyzes uploaded PDF CVs to recommend top job roles, highlight skill gaps, optimize ATS keywords, and answer career inquiries.',
    primary_language: 'Python',
    language_color: '#3572A5',
    topics: ['streamlit', 'langchain', 'langgraph', 'gemini-api', 'pymupdf', 'ats'],
    stars: 0,
    forks: 0,
    last_commit: '2026-06-20T16:07:23Z',
    demo_url: 'https://job-recommendation-chatbot-yupx20.streamlit.app',
    github_url: 'https://github.com/yupx20/job-recommendation-chatbot',
    project_url: 'https://job-recommendation-chatbot-yupx20.streamlit.app',
    is_featured: true,
    readme_html: `<h3>AI Job Recommender &amp; Chatbot</h3>
<p>AI-powered career assistant providing personalized job recommendations, ATS keyword analysis, and interactive career consultation.</p>
<h4>Core Capabilities</h4>
<ul>
<li>Extracts and parses uploaded PDF CV content using PyMuPDF</li>
<li>Recommends top 3 suited job roles with structured reasoning and skill gap analysis</li>
<li>Suggests ATS optimization keywords and runs a LangGraph ReAct agent for follow-up Q&amp;A</li>
<li>Supports configurable Gemini 2.5 / 2.0 Flash models, temperature, and token limits</li>
</ul>
<h4>Tech Stack</h4>
<p>Python, Streamlit, PyMuPDF, LangChain, LangGraph, Google Gemini API</p>`,
  },
  {
    id: 6,
    name: 'what-to-buy',
    description:
      'E-commerce storefront and admin POS platform for a boutique beverage shop built with Laravel 13, PHP 8.3+, Blade templates, Tailwind CSS 4, and Vite 8. Features drink customization, session cart, live order tracking, and KPI monitoring.',
    primary_language: 'PHP',
    language_color: '#4F5D95',
    topics: ['laravel', 'php', 'blade', 'tailwindcss', 'vite', 'pos-system'],
    stars: 0,
    forks: 0,
    last_commit: '2026-08-15T13:02:14Z',
    github_url: 'https://github.com/yupx20/what-to-buy',
    project_url: 'https://github.com/yupx20/what-to-buy',
    is_featured: true,
    readme_html: `<h3>What to Buy — E-Commerce Storefront &amp; Admin POS</h3>
<p>Fullstack commercial platform combining a customer storefront with back-office point-of-sale and inventory workflows.</p>
<h4>Features</h4>
<ul>
<li>Product discovery with category tabs, promotional badges, and modal-based drink customization</li>
<li>Session-based cart with real-time tax calculation, two-step checkout, and live 15-second polling order tracking</li>
<li>Admin dashboard for cached KPI metrics, order operations queue, low-stock alerts, and community review moderation</li>
</ul>
<h4>Tech Stack</h4>
<p>PHP 8.3+, Laravel 13, Blade, Tailwind CSS 4, Vite 8, MySQL</p>`,
  },
  {
    id: 7,
    name: 'growth_dashboard',
    description:
      'Web-based monitoring dashboard developed with a Django backend and JavaScript/React frontend to streamline contract tracking, data integration, and operational reporting.',
    primary_language: 'JavaScript',
    language_color: '#F1E05A',
    topics: ['django', 'python', 'javascript', 'react', 'dashboard', 'sql'],
    stars: 0,
    forks: 0,
    last_commit: '2025-02-27T08:08:20Z',
    github_url: 'https://github.com/yupx20/growth_dashboard',
    project_url: 'https://github.com/yupx20/growth_dashboard',
    is_featured: false,
    readme_html: `<h3>Growth Dashboard</h3>
<p>Fullstack monitoring dashboard integrating a Django backend (<code>djangobackend/</code>) with a modern JavaScript frontend (<code>frontend/</code>).</p>
<h4>Highlights</h4>
<ul>
<li>Django backend services managing relational database queries and API endpoints</li>
<li>Frontend interface built for contract tracking and operational performance visibility</li>
<li>Optimized dataflow across frontend, server, and database layers</li>
</ul>
<h4>Tech Stack</h4>
<p>JavaScript, Python, Django, HTML, CSS</p>`,
  },
  {
    id: 8,
    name: 'kmean_image_segmentation',
    description:
      'Computer vision project implementing image segmentation using the K-Means clustering algorithm in OpenCV with LAB color space conversion, NumPy reshaping, and Matplotlib visualization.',
    primary_language: 'Python',
    language_color: '#3572A5',
    topics: ['python', 'opencv', 'k-means', 'computer-vision', 'numpy', 'matplotlib'],
    stars: 0,
    forks: 0,
    last_commit: '2025-02-27T03:59:43Z',
    github_url: 'https://github.com/yupx20/kmean_image_segmentation',
    project_url: 'https://github.com/yupx20/kmean_image_segmentation',
    is_featured: false,
    readme_html: `<h3>Image Segmentation using K-Means Clustering</h3>
<p>Image segmentation pipeline applying unsupervised K-Means clustering for color-based region partitioning.</p>
<h4>Implementation Details</h4>
<ul>
<li>Converts BGR images to LAB color space via OpenCV for perceptual color differentiation</li>
<li>Reshapes image tensors into float32 pixel arrays using NumPy and executes OpenCV K-Means clustering</li>
<li>Visualizes segmented output alongside original imagery with Matplotlib</li>
</ul>
<h4>Tech Stack</h4>
<p>Python, OpenCV, NumPy, Matplotlib</p>`,
  },
//   {
//     id: 9,
//     name: 'porto',
//     description:
//       'Persona-themed developer portfolio and project showcase featuring high-contrast JRPG UI, interactive skill radar, confidant dossier, secret terminal, and automated GitHub Pages deployment.',
//     primary_language: 'TypeScript',
//     language_color: '#3178C6',
//     topics: ['react', 'typescript', 'tailwindcss', 'vite', 'motion', 'github-pages'],
//     stars: 0,
//     forks: 0,
//     last_commit: '2026-12-03T05:12:51Z',
//     demo_url: 'https://yupx20.github.io/porto',
//     github_url: 'https://github.com/yupx20/porto',
//     project_url: 'https://yupx20.github.io/porto',
//     is_featured: false,
//     readme_html: `<h3>Persona Developer Portfolio</h3>
// <p>Developer portfolio combining personal resume dossier with an interactive project grimoire, styled with a Persona-inspired design system.</p>
// <h4>Features</h4>
// <ul>
// <li>High-contrast angular layout, halftone textures, and tactile Web Audio API sound effects</li>
// <li>Interactive skill proficiency radar chart and categorized status screen</li>
// <li>Filterable project grimoire with README previews and global CLI terminal overlay</li>
// <li>Automated static build and deployment via GitHub Actions to GitHub Pages</li>
// </ul>
// <h4>Tech Stack</h4>
// <p>React 19, TypeScript, Tailwind CSS 4, Motion, Vite 8</p>`,
//   },
];

/** Get unique languages from all projects */
export const projectLanguages = [...new Set(projects.map((p) => p.primary_language))];

/** Get unique topics from all projects */
export const projectTopics = [...new Set(projects.flatMap((p) => p.topics))];
