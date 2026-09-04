import { useState } from 'react';
import { ExternalLink, Github, ArrowRight, Star } from 'lucide-react';
import { useScrollReveal } from '../hooks/use-scroll-reveal';
import BorderGlow from './ui/BorderGlow';
import ProjectDetailPanel from './ProjectDetailPanel';

const projects = [
  {
    id: 1,
    title: 'Parsely AI',
    subtitle: 'Document Processing Platform',
    description: 'Six-stage document intelligence pipeline using FastAPI, Gemini, FAISS, and multi-format extraction to evaluate insurance claims against policy documents with structured JSON decisions and confidence scoring.',
    image: 'https://images.unsplash.com/photo-1677442135703-1787eea5ce01?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400',
    tags: ['FastAPI', 'Gemini', 'FAISS', 'Docker', 'Railway'],
    live: 'https://parsely-ai-production-f2ad.up.railway.app/hackrx/run',
    github: 'https://github.com/darshhannnn/Parsely-AI',
    badge: 'HackRx 6.0',
    gradient: 'from-cyan-500 to-blue-500',
    featured: true,
  },
  {
    id: 2,
    title: 'ICS Malware Detection',
    subtitle: 'Hybrid SARIMA-LSTM',
    description: 'Research-oriented anomaly detection pipeline for industrial control systems using hybrid SARIMA-LSTM to detect malicious behavior from process and sensor signals rather than relying only on network traffic.',
    image: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400',
    tags: ['Python', 'SARIMA', 'LSTM', 'TensorFlow', 'PyTorch'],
    github: 'https://github.com/darshhannnn/Industrial-Control-System-Malware-Detection-via-Sensor-Data-Anomalies',
    badge: 'IEEE Published',
    gradient: 'from-indigo-500 to-purple-500',
    featured: true,
  },
  {
    id: 3,
    title: 'Digital-Twin',
    subtitle: 'AI Job Search Agent',
    description: 'Agentic job-search assistant using Playwright, Gemini/Ollama, ChromaDB, and Flask to evaluate job fit, tailor application content, automate browser workflows, and track submissions.',
    image: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400',
    tags: ['Playwright', 'Gemini', 'ChromaDB', 'Flask', 'Agentic AI'],
    github: 'https://github.com/darshhannnn/Digital-Twin',
    badge: 'Agentic AI',
    gradient: 'from-violet-500 to-purple-500',
    featured: true,
  },
  {
    id: 4,
    title: 'Redrob Candidate Ranker',
    subtitle: 'Hybrid Semantic Ranking',
    description: 'Four-stage hybrid candidate-ranking pipeline combining rule-based integrity checks, ChromaDB semantic retrieval, weighted production-signal scoring, and local Ollama reranking for 100K-profile pool.',
    image: 'https://images.unsplash.com/photo-1551434678-e076c223a692?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400',
    tags: ['Sentence-Transformers', 'ChromaDB', 'Ollama', 'Semantic Search'],
    github: 'https://github.com/darshhannnn/redrob-candidate-ranker',
    badge: 'Hackathon',
    gradient: 'from-pink-500 to-rose-500',
    featured: true,
  },
  {
    id: 5,
    title: 'Forest Monitoring System',
    subtitle: 'Cloud Environmental Analytics',
    description: 'Six-layer GCP forest-monitoring pipeline using Cloud Functions, BigQuery, Vertex AI, satellite data, interactive maps, and automated alerts for deforestation and fire monitoring.',
    image: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400',
    tags: ['GCP', 'BigQuery', 'Vertex AI', 'Cloud Functions', 'Earth Engine'],
    github: 'https://github.com/darshhannnn/forest-monitoring-system',
    badge: 'Cloud Native',
    gradient: 'from-emerald-500 to-teal-500',
    featured: true,
  },
  {
    id: 6,
    title: 'payFrame',
    subtitle: 'SaaS Subscription Starter',
    description: 'Production-oriented SaaS foundation with Auth.js v5 database sessions, Google/email authentication, Prisma/Postgres, Stripe Checkout, customer portal, and webhook subscription syncing.',
    image: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400',
    tags: ['Next.js', 'Auth.js', 'Stripe', 'Prisma', 'PostgreSQL'],
    github: 'https://github.com/darshhannnn/payFrame',
    badge: 'SaaS',
    gradient: 'from-violet-500 to-purple-500',
  },
  {
    id: 7,
    title: 'BitDrop',
    subtitle: 'Offline BLE Messaging',
    description: 'Anonymous offline messaging system using BLE advertising and GATT, Room persistence, Jetpack Compose, TTL/hop propagation, deduplication, and client-side moderation controls.',
    image: 'https://images.unsplash.com/photo-1558346490-a72e53ae2d4f?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400',
    tags: ['Kotlin', 'Jetpack Compose', 'BLE', 'Room', 'Android'],
    github: 'https://github.com/darshhannnn/BitDrop',
    badge: 'Systems',
    gradient: 'from-blue-500 to-indigo-500',
  },
  {
    id: 8,
    title: 'FLAM / queuectl',
    subtitle: 'SQLite Job Queue CLI',
    description: 'Minimal production-minded background job queue with SQLite persistence, multi-worker execution, atomic job claiming, exponential retries, graceful shutdown, and dead-letter recovery.',
    image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400',
    tags: ['Python', 'SQLite', 'CLI', 'Concurrency', 'Systems'],
    github: 'https://github.com/darshhannnn/FLAM',
    badge: 'Dev Tools',
    gradient: 'from-amber-500 to-orange-500',
  },
  {
    id: 9,
    title: 'StudentDev',
    subtitle: 'Android Productivity App',
    description: 'Kotlin/Jetpack Compose student productivity app with MVVM, Room, DataStore, and Navigation Compose for notes, attendance, habits, todos, budgets, subscriptions, and settings.',
    image: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400',
    tags: ['Kotlin', 'Jetpack Compose', 'Room', 'MVVM', 'Material 3'],
    github: 'https://github.com/darshhannnn/Studentdev',
    badge: 'Android',
    gradient: 'from-teal-500 to-cyan-500',
  },
  {
    id: 10,
    title: 'SimPay',
    subtitle: 'Mobile Payment Dashboard',
    description: 'React Native/Expo payment dashboard backed by NestJS, PostgreSQL, TypeORM, JWT, and WebSockets for transaction management, real-time updates, and admin controls.',
    image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400',
    tags: ['React Native', 'NestJS', 'PostgreSQL', 'TypeORM', 'WebSockets'],
    github: 'https://github.com/darshhannnn/simpay',
    badge: 'FinTech',
    gradient: 'from-blue-500 to-indigo-500',
  },
  {
    id: 11,
    title: 'CRM',
    subtitle: 'Contact Management System',
    description: 'Docker-ready Next.js CRM with Prisma/SQLite persistence, contact and interaction APIs, Zod validation, security headers, search, tag filtering, activity timelines, and automated tests.',
    image: 'https://images.unsplash.com/photo-1432888622747-4eb9a8efeb07?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400',
    tags: ['Next.js', 'Prisma', 'SQLite', 'Docker', 'Zod'],
    github: 'https://github.com/darshhannnn/CRM',
    badge: 'Full-Stack',
    gradient: 'from-teal-500 to-cyan-500',
  },
  {
    id: 12,
    title: 'Capital-View',
    subtitle: 'Stock Trading Platform',
    description: 'React/Tailwind finance dashboard with market data, portfolio tracking, IPO calendar, watchlists, authentication, notification workflows, and WebSocket integration.',
    image: 'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400',
    tags: ['React', 'Node.js', 'MongoDB', 'JWT', 'WebSockets'],
    github: 'https://github.com/darshhannnn/Capital-View',
    badge: 'FinTech',
    gradient: 'from-emerald-500 to-teal-500',
  },
  {
    id: 13,
    title: 'MindfulAI',
    subtitle: 'AI Mental Health Platform',
    description: 'Full-stack emotional-wellness application with React, Node/Express, MongoDB, sentiment analysis, chatbot support, mood dashboards, weekly summaries, and crisis-pattern flagging.',
    image: 'https://images.unsplash.com/photo-1559757175-5700dde675bc?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400',
    tags: ['React', 'Hugging Face', 'OpenAI', 'MongoDB', 'Socket.io'],
    live: 'https://mindfulai-demo.netlify.app',
    github: 'https://github.com/darshhannnn/mindfulai',
    badge: 'AI / Healthcare',
    gradient: 'from-pink-500 to-rose-500',
  },
  {
    id: 14,
    title: 'Ocular Disease Recognition',
    subtitle: 'Medical Computer Vision',
    description: 'Eight-class ocular-disease recognition model using MobileNetV2 transfer learning, balanced class weighting, fine-tuning, and confusion-matrix evaluation on ODIR-5K fundus images.',
    image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400',
    tags: ['TensorFlow', 'MobileNetV2', 'OpenCV', 'Transfer Learning'],
    github: 'https://github.com/darshhannnn/Ocular-Disease-Recognition',
    badge: 'Medical AI',
    gradient: 'from-rose-500 to-pink-500',
  },
  {
    id: 15,
    title: 'StumpScore',
    subtitle: 'Live Cricket Platform',
    description: 'React/Express cricket platform with live match views, scorecards, player statistics, protected routes, JWT authentication, Firebase Google Sign-In, and premium subscription workflows.',
    image: 'https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400',
    tags: ['React', 'Express', 'MongoDB', 'JWT', 'Razorpay'],
    github: 'https://github.com/darshhannnn/stump-score',
    badge: 'Real-Time',
    gradient: 'from-amber-500 to-orange-500',
  },
];

type Project = (typeof projects)[number];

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
              {projects.length} Projects
            </div>
            <h2 className="section-title">
              Featured <span className="text-gradient">Work</span>
            </h2>
            <p className="section-subtitle">
              Published research, hackathon builds, and full-stack products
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
                            <p className="font-semibold">View Details</p>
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
                        <p className="text-sm text-white/40 mb-4 line-clamp-2">{project.description}</p>

                        <div className="flex flex-wrap gap-2 mb-4">
                          {project.tags.map((tag, j) => (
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
                            <span />
                          )}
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
                View All on GitHub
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
