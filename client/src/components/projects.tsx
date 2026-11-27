import { useState } from 'react';
import { ExternalLink, Github, ArrowRight, Star } from 'lucide-react';
import { useScrollReveal } from '../hooks/use-scroll-reveal';
import BorderGlow from './ui/BorderGlow';
import ProjectDetailPanel from './ProjectDetailPanel';

const projects = [
  {
    id: 1,
    title: 'Parsely AI',
    subtitle: 'Gemini-Powered Document Processing Platform',
    description:
      'Six-stage document intelligence pipeline using FastAPI, Gemini, FAISS, clause-aware semantic chunking, MiniLM reranking, and Reciprocal Rank Fusion to evaluate insurance claims against policy documents. Achieved 36/37 (97.3%) retrieval-context evidence hits vs 33/37 (89.2%) fixed-window baseline across 4 insurance documents.',
    highlights: [
      'Built a FastAPI/Gemini document-QA service (/hackrx/run) supporting PDF, DOCX, and EML extraction with structured JSON evidence, reasoning, and confidence scores.',
      'Improved policy-clause retrieval with clause-aware chunking, TF-IDF, optional MiniLM reranking, and Reciprocal Rank Fusion (36/37 evidence hits vs 33/37 baseline).',
      'Committed Docker/Railway deployment configuration and GitHub Actions CI for linting, Bandit security checks, and pytest coverage.',
    ],
    image: 'https://images.unsplash.com/photo-1677442135703-1787eea5ce01?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400',
    tags: ['FastAPI', 'Gemini 1.5', 'FAISS', 'Sentence-Transformers', 'RRF', 'Docker'],
    live: 'https://parsely-ai-production-f2ad.up.railway.app/hackrx/run',
    github: 'https://github.com/darshhannnn/Parsely-AI',
    badge: 'HackRx 6.0 • 97.3% Retrieval Hits',
    gradient: 'from-cyan-500 to-blue-500',
    featured: true,
  },
  {
    id: 2,
    title: 'ICS Malware Detection',
    subtitle: 'Hybrid SARIMA–LSTM Sensor Anomaly Pipeline',
    description:
      'Auditable ICS sensor-anomaly detection pipeline applying StandardScaler/PCA (4 components), downsampled SARIMA seasonal residual scoring, and a 64-unit LSTM autoencoder over 30-step windows with OR fusion, replay simulation, SHAP attribution, and TensorFlow Lite export.',
    highlights: [
      'Combined seasonal SARIMA (2,1,2)x(1,0,1,24) forecasting with a 64-unit LSTM autoencoder over 30-timestep windows to detect nonlinear sensor deviations on SWaT/HAI datasets.',
      'Persisted preprocessing and mean+3σ threshold artifacts and emitted per-timestep detection/alert CSVs for two-phase sliding-buffer stream replay.',
      'Extended workflow with fusion ablations, duration filtering, SHAP sensor attribution, optional Streamlit monitoring, and TensorFlow Lite edge export.',
    ],
    image: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400',
    tags: ['Python', 'SARIMA', 'LSTM Autoencoder', 'PCA', 'SHAP', 'TFLite'],
    github: 'https://github.com/darshhannnn/Industrial-Control-System-Malware-Detection-via-Sensor-Data-Anomalies',
    badge: 'ICS Security • Research',
    gradient: 'from-indigo-500 to-purple-500',
    featured: true,
  },
  {
    id: 3,
    title: 'ICS/OT Security Testbed',
    subtitle: 'IEC 62443-Aligned Modbus/TCP Lab',
    description:
      'Containerized OT/ICS security testbed built around GRFICSv3 for Modbus/TCP monitoring, IEC 62443-style zone-and-conduit modeling, passive IDS alerting, segmentation validation, and repeatable evidence capture.',
    highlights: [
      'Built a containerized IEC 62443-style OT security lab using GRFICSv3, Modbus/TCP, Docker, Python, Flask, and SQLite.',
      'Designed zone-and-conduit documentation and passive IDS rules to detect unauthorized Modbus writes, zone-boundary violations, and industrial request-rate spikes.',
      'Created controlled validation scenarios and a Flask alert dashboard for comparing baseline traffic, IDS alerts, and segmentation enforcement.',
    ],
    image: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400',
    tags: ['Docker', 'GRFICSv3', 'Modbus/TCP', 'IEC 62443', 'Python', 'Flask', 'SQLite'],
    github: 'https://github.com/darshhannnn/icsot-security-testbed',
    badge: 'OT / IEC 62443',
    gradient: 'from-blue-500 to-indigo-500',
    featured: true,
  },
  {
    id: 4,
    title: 'OT SSA/DLO Control Room',
    subtitle: 'Site Security Assessment & License-to-Operate Dashboard',
    description:
      'Database-backed OT cybersecurity governance dashboard translating manufacturing OT security evidence into a defensible Site Security Assessment (SSA) and Digital License to Operate (DLO) decision across IEC 62443 control domains.',
    highlights: [
      'Built a typed full-stack control-room dashboard using React, TypeScript, Tailwind CSS, Express, tRPC, Drizzle ORM, and MySQL/TiDB.',
      'Mapped IEC 62443 control domains to readiness scores, evidence coverage, open findings, owners, due dates, and automated Approved/Conditional/Blocked DLO decisions.',
      'Implemented site portfolio, control library, remediation queue, evidence register, and new-finding intake views backed by 5 passing Vitest unit tests.',
    ],
    image: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400',
    tags: ['React', 'TypeScript', 'tRPC', 'Drizzle ORM', 'MySQL/TiDB', 'IEC 62443', 'Vitest'],
    badge: 'OT Governance',
    gradient: 'from-emerald-500 to-teal-500',
    featured: true,
  },
  {
    id: 5,
    title: 'CRM',
    subtitle: 'Lightweight Contact Management System',
    description:
      'Docker-ready Next.js 14 CRM backed by Prisma/SQLite with contact, tag, and interaction CRUD, search, color-coded tag filtering, paginated REST APIs, activity timelines, Zod input validation, security headers, and 61/61 passing Vitest tests.',
    highlights: [
      'Built a Next.js 14/React 18 CRM with Prisma/SQLite Contact, Tag, and Interaction models, activity timelines (notes, calls, meetings, WhatsApp), and CSV export UI.',
      'Hardened API routes with Zod runtime validation, indexed relational models, Clerk-aware middleware, HTTP security headers, and a /api/health database probe.',
      'Verified with 61/61 passing Vitest tests (587 ms), production build, and Docker Compose SQLite persistence with healthchecks.',
    ],
    image: 'https://images.unsplash.com/photo-1432888622747-4eb9a8efeb07?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400',
    tags: ['Next.js 14', 'TypeScript', 'Prisma', 'SQLite', 'Zod', 'Vitest', 'Docker'],
    github: 'https://github.com/darshhannnn/CRM',
    badge: '61/61 Tests Passing',
    gradient: 'from-teal-500 to-cyan-500',
    featured: true,
  },
  {
    id: 6,
    title: 'BitDrop / DeadDrop',
    subtitle: 'Offline BLE Peer-to-Peer Messaging',
    description:
      'Anonymous offline Android messaging prototype that propagates messages phone-to-phone over Bluetooth Low Energy using versioned 11-byte BLE beacon payloads, read-only GATT transfer, Room persistence, TTL/hop propagation, and 14 JUnit protocol/filter tests.',
    highlights: [
      'Designed a compact 11-byte BLE advertisement wire protocol carrying version, 8-byte drop ID, TTL, and hop count alongside read-only GATT full-message retrieval.',
      'Orchestrated filtered low-power scanning, 8-second carrier advertisement rotation, deduplicated pickup, and expiry pruning in a foreground service with Room persistence.',
      'Implemented profanity/spam/control-character filtering, a 5-drops-per-hour creation guard, hide/stop-carry moderation controls, and 14 committed JUnit test methods.',
    ],
    image: 'https://images.unsplash.com/photo-1558346490-a72e53ae2d4f?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400',
    tags: ['Kotlin', 'Jetpack Compose', 'Android BLE', 'GATT', 'Room', 'JUnit'],
    github: 'https://github.com/darshhannnn/BitDrop',
    badge: 'Systems • BLE P2P',
    gradient: 'from-blue-500 to-indigo-500',
    featured: true,
  },
  {
    id: 7,
    title: 'payFrame',
    subtitle: 'SaaS Subscription & Billing Foundation',
    description:
      'Next.js 16 App Router and TypeScript SaaS billing foundation integrating Auth.js v5 database sessions, Google OAuth and email magic links, Prisma persistence, Stripe Checkout, customer portal, signed webhook sync, and environment guardrails.',
    highlights: [
      'Integrated Auth.js v5 database sessions, Google OAuth/Nodemailer magic links, Prisma schema, Stripe Checkout, customer portal, and signed webhook synchronization.',
      'Hardened billing routes with Zod plan validation, same-origin/auth checks, production secret/HTTPS validation, security headers, and role-gated admin views.',
      'Verified compilation and build-time wiring with passing pnpm typecheck, pnpm lint, and production build checks.',
    ],
    image: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400',
    tags: ['Next.js 16', 'TypeScript', 'Auth.js v5', 'Stripe', 'Prisma', 'PostgreSQL'],
    github: 'https://github.com/darshhannnn/payFrame',
    badge: 'SaaS Infrastructure',
    gradient: 'from-violet-500 to-purple-500',
  },
  {
    id: 8,
    title: 'FLAM / queuectl',
    subtitle: 'SQLite-Backed Job Queue CLI',
    description:
      'Background job-queue CLI in Python and Click with SQLite persistence, detached multi-worker processes, atomic BEGIN IMMEDIATE job claiming, configurable exponential backoff retries, signal-aware graceful shutdown, and dead-letter queue recovery.',
    highlights: [
      'Built a durable SQLite job lifecycle (pending → processing → completed/failed → dead-letter queue) using atomic BEGIN IMMEDIATE transaction locking to prevent duplicate worker claims.',
      'Implemented CLI controls for enqueueing, listing, worker management, retry configuration, and DLQ inspection alongside Bash and PowerShell smoke tests.',
      'Verified multi-attempt retry and dead-letter transition behavior in smoke testing.',
    ],
    image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400',
    tags: ['Python', 'Click', 'SQLite', 'Concurrency', 'CLI', 'Systems'],
    github: 'https://github.com/darshhannnn/FLAM',
    badge: 'Developer Tooling',
    gradient: 'from-amber-500 to-orange-500',
  },
  {
    id: 9,
    title: 'Digital-Twin',
    subtitle: 'Local-First AI Job Search & Application Agent',
    description:
      'Local-first Python agent combining multi-source job discovery, Ollama/Gemini JD parsing and fit scoring, ChromaDB vector context, fpdf2 resume/cover-letter generation, SQLite status tracking, Flask analytics dashboard, and Playwright browser automation.',
    highlights: [
      'Built a Python 3.11+ agent integrating discovery across job boards, JD caching/deduplication, Ollama qwen3:4b fit scoring, and fpdf2 tailored PDF generation.',
      'Implemented platform-aware Playwright orchestration for Lever, Greenhouse, and generic forms with manual Workday handoff and Telegram/Discord alerts.',
      'Added a Flask dashboard for application tracking, analytics, and human-in-the-loop review.',
    ],
    image: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400',
    tags: ['Python', 'Playwright', 'Ollama / Gemini', 'ChromaDB', 'SQLite', 'Flask'],
    github: 'https://github.com/darshhannnn/Digital-Twin',
    badge: 'Agentic AI',
    gradient: 'from-violet-500 to-purple-500',
  },
  {
    id: 10,
    title: 'Redrob Candidate Ranker',
    subtitle: 'Hybrid Semantic & Local-LLM Ranking Pipeline',
    description:
      'Four-stage hybrid candidate-ranking pipeline combining Stage 0 honeypot/integrity checks, SentenceTransformers (all-mpnet-base-v2) ChromaDB retrieval, deterministic production-signal scoring, and optional local Ollama reranking with rationale output.',
    highlights: [
      'Engineered a staged ranking architecture separating rule-based integrity filtering and ChromaDB vector recall (top-80) from weighted feature scoring and local LLM reranking (top-20).',
      'Computed deterministic experience, language, production-verb, education, and behavioral features using precomputed mpnet embeddings.',
      'Emitted explainable top-100 candidate CSV outputs with strengths and gaps rationale fields for offline CPU execution.',
    ],
    image: 'https://images.unsplash.com/photo-1551434678-e076c223a692?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400',
    tags: ['Python', 'Sentence-Transformers', 'ChromaDB', 'Ollama', 'Semantic Search'],
    github: 'https://github.com/darshhannnn/redrob-candidate-ranker',
    badge: 'Redrob Hackathon',
    gradient: 'from-pink-500 to-rose-500',
  },
  {
    id: 11,
    title: 'Smart Leave & Absence Engine',
    subtitle: 'F13 Technologies AWS Serverless Workflow',
    description:
      'End-to-end AWS serverless leave management architecture using Cognito, S3 static portal, API Gateway, Lambda (Python), DynamoDB, Step Functions task-token approvals, SNS/SES notifications, and EventBridge scheduled carry-forward processing.',
    highlights: [
      'Designing an AWS serverless leave engine validating available balances, configurable rules, and overlapping dates before persisting PENDING_MANAGER requests in DynamoDB.',
      'Orchestrating Step Functions approval flows with task-token manager callbacks, conditional HR approval for leaves > 5 days, and 48-hour manager-inactivity escalation.',
      'Modeling idempotent, transactional DynamoDB balance deductions and AWS SAM infrastructure-as-code definitions.',
    ],
    image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400',
    tags: ['AWS Lambda', 'Step Functions', 'DynamoDB', 'API Gateway', 'Cognito', 'SNS/SES', 'AWS SAM'],
    badge: 'AWS Serverless • F13',
    gradient: 'from-cyan-500 to-blue-500',
  },
  {
    id: 12,
    title: 'Smart Employee Onboarding Service',
    subtitle: 'F13 Technologies AWS Identity & Day 1 Workflow',
    description:
      'AWS serverless onboarding and identity architecture designed to coordinate UUID employee profile creation in DynamoDB, Cognito temporary credential provisioning, encrypted S3 document collection, and a 4-stage Step Functions checklist.',
    highlights: [
      'Specified automated DynamoDB profile creation and Cognito user provisioning with SES welcome links on offer acceptance.',
      'Designed a four-stage Step Functions onboarding pipeline (Document Collection → IT Provisioning → Policy Sign-off → Manager Intro) with 24-hour SES reminder logic.',
      'Planned S3 server-side encrypted document uploads (ID proof, degree certificate, signed offer letter) with Lambda file validation, SNS HR notifications, and a dual-view S3 portal.',
    ],
    image: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400',
    tags: ['AWS Lambda', 'Step Functions', 'Cognito', 'DynamoDB', 'S3 Encryption', 'API Gateway'],
    badge: 'AWS Identity • F13',
    gradient: 'from-indigo-500 to-purple-500',
  },
  {
    id: 13,
    title: '1Fi Marketplace',
    subtitle: 'Expo / React Native No-Cost EMI Prototype',
    description:
      'Mobile-first marketplace prototype built with Expo SDK 51, React Native, and TypeScript featuring product discovery, variant selection, reducing-balance EMI plan comparison, credit-limit and dues views, and purchase confirmation.',
    highlights: [
      'Built a 5-tab mobile experience (Home, Shop, EMI Dues, Limit, Profile) with stack transitions for Product Detail and EMI Confirmation flows.',
      'Implemented 10% annual reducing-balance EMI ladder calculations, localized en-IN currency formatting, and simulated async catalog/account data access.',
      'Added reusable TypeScript UI primitives including cached tab mounting, skeleton shimmer placeholders, selection pulses, haptic feedback, and Expo Web support.',
    ],
    image: 'https://images.unsplash.com/photo-1563013544-824ae1b704d3?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400',
    tags: ['React Native', 'Expo SDK 51', 'TypeScript', 'Expo Haptics', 'Mobile UI'],
    github: 'https://github.com/darshhannnn/1fi-marketplace',
    badge: 'FinTech Mobile',
    gradient: 'from-violet-500 to-purple-500',
  },
  {
    id: 14,
    title: 'Forest Monitoring System',
    subtitle: 'Cloud Environmental Analytics & Fire Ingestion',
    description:
      'Cloud-oriented environmental monitoring backend using Google Cloud Functions, NASA FIRMS VIIRS fire CSV ingestion, rule-based deforestation/fire risk indicators, BigQuery persistence, optional Vertex AI analysis, and Leaflet/Chart.js dashboards.',
    highlights: [
      'Built Python Google Cloud Functions-style HTTP handlers that ingest NASA FIRMS VIIRS fire CSV data, parse confidence/location records, and compute rule-based risk metrics.',
      'Integrated interactive Leaflet geospatial maps and Chart.js trend dashboards with BigQuery query/insert paths and optional Vertex AI summarization.',
    ],
    image: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400',
    tags: ['Python', 'GCP Cloud Functions', 'BigQuery', 'Vertex AI', 'NASA FIRMS', 'Leaflet.js'],
    github: 'https://github.com/darshhannnn/forest-monitoring-system',
    badge: 'Cloud Analytics',
    gradient: 'from-emerald-500 to-teal-500',
  },
  {
    id: 15,
    title: 'StudentDev',
    subtitle: 'Android Student Productivity App',
    description:
      'Kotlin and Jetpack Compose student productivity application built on MVVM, Navigation Compose, Room/KSP (7 entities), DataStore, and StateFlow consolidating notes with PdfRenderer, attendance calculators, habit streaks, todos, and budgets.',
    highlights: [
      'Wired 5 bottom-navigation domains (Notes/PDFs, Attendance, Habits/Todos, Budget/Subscriptions/Wishlist, Settings) to 7 persisted Room entities with KSP.',
      'Implemented native PDF viewing via PdfRenderer, attendance target calculations, daily habit streak resets, and Material 3 dark/light theming.',
    ],
    image: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400',
    tags: ['Kotlin', 'Jetpack Compose', 'Room / KSP', 'MVVM', 'DataStore', 'Material 3'],
    github: 'https://github.com/darshhannnn/Studentdev',
    badge: 'Android Native',
    gradient: 'from-teal-500 to-cyan-500',
  },
  {
    id: 16,
    title: 'SimPay',
    subtitle: 'Mobile Payment Dashboard & NestJS API',
    description:
      'React Native/Expo payment dashboard and NestJS/TypeORM/PostgreSQL backend supporting bcrypt/JWT authentication, DTO validation, transaction CRUD, status/date filters, aggregate statistics, 7-day trend charts, role guards, and CSV export.',
    highlights: [
      'Implemented an Expo mobile client with SecureStore JWT persistence, transaction filtering/pagination, and 7-day revenue trend charts.',
      'Built a NestJS, TypeORM, and PostgreSQL REST API with class-validator DTOs, Swagger docs, role-based guards, aggregate queries, and CSV export.',
    ],
    image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400',
    tags: ['React Native', 'NestJS', 'PostgreSQL', 'TypeORM', 'TypeScript', 'JWT'],
    github: 'https://github.com/darshhannnn/simpay',
    badge: 'Full-Stack Mobile',
    gradient: 'from-blue-500 to-indigo-500',
  },
  {
    id: 17,
    title: 'StumpScore',
    subtitle: 'Cricket Hub, Scorekeeper & Subscription Platform',
    description:
      'React 18 and Express 5/Mongoose cricket application featuring live match views, local/cloud scorekeeper with 50-move undo, server-side CricAPI proxy with 60s TTL caching and deterministic mock fallback, JWT/Firebase auth, and Razorpay subscription routes.',
    highlights: [
      'Built a React 18 frontend and Express 5/MongoDB backend with JWT/bcrypt auth, server-side CricAPI caching, deterministic fallback data, and a 50-move undo scorekeeper.',
      'Implemented comment/notification routes, rate limiting, and scaffolded Razorpay order/subscription lifecycle endpoints.',
    ],
    image: 'https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400',
    tags: ['React 18', 'Express 5', 'MongoDB', 'JWT', 'Razorpay', 'Tailwind CSS'],
    github: 'https://github.com/darshhannnn/stump-score',
    badge: 'Sports Analytics',
    gradient: 'from-amber-500 to-orange-500',
  },
  {
    id: 18,
    title: 'Ocular Disease Recognition',
    subtitle: 'ODIR-5K Retinal Fundus Transfer Learning',
    description:
      'Eight-class retinal fundus image classification pipeline on the ODIR-5K dataset using ImageNet-pretrained MobileNetV2 transfer learning, 224×224 augmentation, balanced class weighting, two-phase freeze/fine-tune schedule, and confusion-matrix diagnostics.',
    highlights: [
      'Built an ODIR-5K preprocessing and training pipeline mapping left/right eye metadata across 8 ocular disease categories with 224×224 image augmentation.',
      'Applied balanced class weights, staged MobileNetV2 fine-tuning, early stopping, checkpointing, and adaptive learning-rate reduction.',
    ],
    image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400',
    tags: ['TensorFlow / Keras', 'MobileNetV2', 'OpenCV', 'scikit-learn', 'Transfer Learning'],
    github: 'https://github.com/darshhannnn/Ocular-Disease-Recognition',
    badge: 'Medical CV Research',
    gradient: 'from-rose-500 to-pink-500',
  },
  {
    id: 19,
    title: 'MindfulAI',
    subtitle: 'AI Emotional-Wellness Journaling Prototype',
    description:
      'Full-stack emotional-wellness journaling prototype combining React, Node/Express, MongoDB, JWT auth, Hugging Face sentiment inference, Chart.js mood-trend visualization, browser speech input, Socket.IO per-user chat rooms, and 7-day report aggregation.',
    highlights: [
      'Connected authenticated journaling flows with Hugging Face sentiment analysis, Chart.js mood dashboards, and 7-day summary aggregation.',
      'Implemented JWT-authenticated Socket.IO chat rooms with OpenAI API integration, browser speech-to-text input, and keyword-triggered crisis support resource alerts.',
    ],
    image: 'https://images.unsplash.com/photo-1559757175-5700dde675bc?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400',
    tags: ['React', 'Node.js / Express', 'MongoDB', 'Hugging Face', 'Socket.io', 'OpenAI API'],
    live: 'https://mindfulai-demo.netlify.app',
    github: 'https://github.com/darshhannnn/mindfulai',
    badge: 'Wellness AI Prototype',
    gradient: 'from-pink-500 to-rose-500',
  },
  {
    id: 20,
    title: 'Capital-View',
    subtitle: 'Investment & IPO Portfolio Dashboard',
    description:
      'React 19 investment-dashboard frontend with lazy protected routes, auth/error/notification providers, Alpha Vantage market adapters, reconnecting WebSocket hook, Recharts portfolio analytics, IPO calendar filtering, and watchlist alerts.',
    highlights: [
      'Structured client services and context providers for authentication, Alpha Vantage stock/quote/news adapters, and WebSocket notifications.',
      'Built Recharts portfolio/sector views, IPO calendar filtering, and client-side gain calculations using spec-driven feature definitions.',
    ],
    image: 'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400',
    tags: ['React 19', 'Tailwind CSS', 'Recharts', 'Alpha Vantage', 'WebSockets'],
    github: 'https://github.com/darshhannnn/Capital-View',
    badge: 'FinTech UI',
    gradient: 'from-emerald-500 to-teal-500',
  },
  {
    id: 21,
    title: 'Poonawalla Fincorp Credit Risk Dashboard',
    subtitle: 'Gradient Boosting Lender Decision Support',
    description:
      'Hackathon credit-risk assessment dashboard for lenders using synthetic borrower data generation, a gradient-boosting classifier, Python, and FastAPI to serve interactive risk scoring and decision support.',
    highlights: [
      'Built an interactive lender credit-risk evaluation pipeline combining synthetic borrower profile generation, gradient-boosting classification, and FastAPI endpoints.',
    ],
    image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400',
    tags: ['Python', 'FastAPI', 'Gradient Boosting', 'scikit-learn', 'FinTech ML'],
    badge: 'FinTech Hackathon',
    gradient: 'from-amber-500 to-orange-500',
  },
  {
    id: 22,
    title: 'ValetDesk Mobile App',
    subtitle: 'React Native / Expo & Flask Task Assignment',
    description:
      'End-to-end technical screening assignment pairing an Expo SDK 54 / React Native 0.81 TypeScript client (typed React Navigation stack, list/detail/create screens, pull-to-refresh) with a validated Flask 3.0 REST API.',
    highlights: [
      'Implemented typed List, Detail, and Create mobile screens with loading/error/empty states and platform-aware Android emulator (10.0.2.2) vs iOS/web API routing.',
      'Built a Flask 3.0 REST backend with input validation, incremental IDs, timestamps, and verified 200/201/400/404 responses.',
    ],
    image: 'https://images.unsplash.com/photo-1526498460520-4c246339dccb?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400',
    tags: ['React Native', 'Expo SDK 54', 'TypeScript', 'Flask 3.0', 'REST API'],
    github: 'https://github.com/darshhannnn/mobile-app',
    badge: 'Mobile + Flask',
    gradient: 'from-cyan-500 to-blue-500',
  },
  {
    id: 23,
    title: 'OpenHands & Evidently Contributions',
    subtitle: 'Open-Source Agent Runtime & ML Observability Forks',
    description:
      'Hardened OpenHands Windows CLI startup in commit 8f4d8f5 (environment-gated PowerShell/.NET loading with graceful fallback, /api/options/config route, SPA build-path detection, and opt-in PostHog analytics) and studied Evidently ML/LLM drift evaluation.',
    highlights: [
      'Authored a 5-file compatibility change set (commit 8f4d8f5) in OpenHands hardening Windows CLI startup and FastAPI/SPA configuration.',
      'Analyzed Evidently Dataset, Report, data-drift presets, LLM descriptors, and Litestar/Uvicorn monitoring service architecture.',
    ],
    image: 'https://images.unsplash.com/photo-1618401471353-b98afee0b2eb?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400',
    tags: ['Python', 'FastAPI', 'Docker', 'OpenHands', 'Evidently', 'ML Observability'],
    github: 'https://github.com/darshhannnn/OpenHands',
    badge: 'Open Source / Forks',
    gradient: 'from-indigo-500 to-purple-500',
  },
];

export type Project = (typeof projects)[number];

export default function Projects() {
  const header = useScrollReveal();
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  return (
    <>
      <section id="projects" className="section">
        <div className="container-custom">
          {/* Header */}
          <div ref={header.ref} className={`section-header reveal ${header.isVisible ? 'active' : ''}`}>
            <div className="section-badge">
              <Star className="w-4 h-4 text-amber-400" />
              {projects.length} Documented Projects
            </div>
            <h2 className="section-title">
              Featured <span className="text-gradient">Work</span>
            </h2>
            <p className="section-subtitle">
              Source-verified AI/ML pipelines, ICS/OT cybersecurity labs, AWS serverless workflows, and full-stack systems
            </p>
          </div>

          {/* Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project, i) => {
              const { ref, isVisible } = useScrollReveal({ threshold: 0.1 });
              return (
                <div
                  key={project.id}
                  ref={ref}
                  className={`reveal ${isVisible ? 'active' : ''}`}
                  style={{ transitionDelay: `${(i % 3) * 0.1}s` }}
                >
                  <BorderGlow
                    className="h-full"
                    backgroundColor="#09090b"
                    borderRadius={16}
                    glowRadius={30}
                    glowIntensity={0.8}
                    edgeSensitivity={25}
                    coneSpread={30}
                    colors={['#6366f1', '#8b5cf6', '#06b6d4']}
                  >
                    {/* Clickable card */}
                    <div
                      className="project-card !border-0 !shadow-none cursor-pointer group"
                      onClick={() => setSelectedProject(project)}
                      role="button"
                      tabIndex={0}
                      aria-label={`View details for ${project.title}`}
                      onKeyDown={e => { if (e.key === 'Enter') setSelectedProject(project); }}
                    >
                      {/* Image */}
                      <div className="relative h-48 overflow-hidden">
                        <img
                          src={project.image}
                          alt={project.title}
                          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                        />
                        <div className="overlay">
                          <div className="text-center text-white transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                            <ExternalLink className="w-8 h-8 mx-auto mb-2" />
                            <p className="font-semibold">View Implementation Details</p>
                          </div>
                        </div>
                        <div className={`absolute top-3 left-3 px-3 py-1 rounded-full text-xs font-semibold text-white bg-gradient-to-r ${project.gradient}`}>
                          {project.badge}
                        </div>
                      </div>

                      {/* Content */}
                      <div className="p-5">
                        <div className="mb-2">
                          <h3 className="font-bold text-white group-hover:text-indigo-400 transition-colors">{project.title}</h3>
                          <p className="text-xs text-white/30">{project.subtitle}</p>
                        </div>
                        <p className="text-sm text-white/40 mb-4 line-clamp-3">{project.description}</p>

                        <div className="flex flex-wrap gap-2 mb-4">
                          {project.tags.slice(0, 5).map((tag, j) => (
                            <span key={j} className="skill-tag text-xs py-1 px-2">{tag}</span>
                          ))}
                        </div>

                        <div className="flex items-center justify-between pt-3 border-t border-white/5">
                          {project.live ? (
                            <a
                              href={project.live}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-sm text-indigo-400 hover:text-indigo-300 flex items-center gap-1"
                              onClick={e => e.stopPropagation()}
                            >
                              <ExternalLink className="w-3.5 h-3.5" />
                              Live
                            </a>
                          ) : (
                            <span className="text-xs text-white/25">Click for details</span>
                          )}
                          {project.github && (
                            <a
                              href={project.github}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-sm text-white/40 hover:text-white flex items-center gap-1"
                              onClick={e => e.stopPropagation()}
                            >
                              <Github className="w-3.5 h-3.5" />
                              Code
                            </a>
                          )}
                        </div>
                      </div>
                    </div>
                  </BorderGlow>
                </div>
              );
            })}
          </div>

          {/* View all */}
          <div className="text-center mt-12">
            <a href="https://github.com/darshhannnn" target="_blank" rel="noopener noreferrer">
              <button className="btn btn-ghost">
                View All 34+ Repositories on GitHub
                <ArrowRight className="w-4 h-4" />
              </button>
            </a>
          </div>
        </div>
      </section>

      {/* Project detail panel — rendered outside section for proper z-index stacking */}
      <ProjectDetailPanel
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </>
  );
}
