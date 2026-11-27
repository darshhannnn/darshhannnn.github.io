import { Server, Brain, Cloud, Database, Zap, Cpu, Shield } from 'lucide-react';
import { useScrollReveal } from '../hooks/use-scroll-reveal';

const sections = [
  {
    title: 'Languages',
    icon: Cpu,
    gradient: 'from-indigo-500 to-purple-500',
    skills: ['Python', 'TypeScript', 'JavaScript', 'Kotlin', 'SQL', 'Java', 'C++'],
  },
  {
    title: 'AI / ML & LLM Systems',
    icon: Brain,
    gradient: 'from-purple-500 to-pink-500',
    skills: ['PyTorch', 'TensorFlow / Keras', 'scikit-learn', 'Gemini API', 'Ollama', 'Sentence-Transformers', 'FAISS', 'ChromaDB', 'SARIMA / LSTM', 'OpenCV'],
  },
  {
    title: 'Frontend & Mobile',
    icon: Server,
    gradient: 'from-indigo-500 to-purple-500',
    skills: ['React', 'Next.js', 'React Native / Expo', 'Jetpack Compose', 'Tailwind CSS', 'Material 3'],
  },
  {
    title: 'Backend & Databases',
    icon: Database,
    gradient: 'from-emerald-500 to-teal-500',
    skills: ['FastAPI', 'Node.js / Express', 'NestJS', 'Flask', 'Django REST', 'PostgreSQL', 'MongoDB', 'SQLite', 'Prisma', 'Drizzle ORM'],
  },
  {
    title: 'Cloud & DevOps',
    icon: Cloud,
    gradient: 'from-sky-500 to-blue-500',
    skills: ['AWS (Lambda, EC2, Step Functions, DynamoDB, API Gateway, S3, Cognito)', 'GCP (Cloud Functions, BigQuery, Vertex AI)', 'Docker', 'GitHub Actions'],
  },
  {
    title: 'Cybersecurity & Systems',
    icon: Shield,
    gradient: 'from-amber-500 to-orange-500',
    skills: ['IEC 62443 (OT / ICS)', 'Modbus/TCP', 'Passive IDS', 'Android BLE / GATT', 'Async Job Queues', 'Auth.js / JWT', 'Stripe Webhooks'],
  },
];

export default function Skills() {
  const header = useScrollReveal();

  return (
    <section id="skills" className="section">
      <div className="container-custom">
        {/* Header */}
        <div ref={header.ref} className={`section-header reveal ${header.isVisible ? 'active' : ''}`}>
          <div className="section-badge">
            <Zap className="w-4 h-4 text-amber-400" />
            Skills
          </div>
          <h2 className="section-title">
            Tech <span className="text-gradient">Stack</span>
          </h2>
          <p className="section-subtitle">
            Core technologies across AI/ML, full-stack, cloud, and cybersecurity
          </p>
        </div>

        {/* Compact 2-column grid of 6 focused skill groups */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {sections.map((section, i) => {
            const { ref, isVisible } = useScrollReveal({ threshold: 0.2 });
            return (
              <div
                key={i}
                ref={ref}
                className={`card p-6 reveal ${isVisible ? 'active' : ''}`}
                style={{ transitionDelay: `${(i % 3) * 0.08}s` }}
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className={`w-10 h-10 rounded-lg bg-gradient-to-br ${section.gradient} flex items-center justify-center flex-shrink-0`}>
                    <section.icon className="w-5 h-5 text-white" />
                  </div>
                  <h3 className="font-semibold text-white">{section.title}</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {section.skills.map((skill, j) => (
                    <span key={j} className="skill-tag text-xs py-1.5 px-3">{skill}</span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
