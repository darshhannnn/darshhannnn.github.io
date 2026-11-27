import { Briefcase, Calendar, Cloud, Code2 } from 'lucide-react';
import { useScrollReveal } from '../hooks/use-scroll-reveal';

const experiences = [
  {
    company: 'FXIII Enhance Private Limited (F13 Technologies)',
    role: 'AWS Cloud Intern',
    period: 'Sep 2026 – Present',
    badge: 'Current',
    icon: Cloud,
    gradient: 'from-cyan-500 to-blue-500',
    summary:
      'Three-month internship focused on AWS cloud technologies, serverless workflow architecture, and compute services (EC2 and Lambda).',
    bullets: [
      'Designing and implementing an AWS serverless Smart Leave & Absence Management Engine using API Gateway, Lambda (Python), DynamoDB, Step Functions, SNS, SES, EventBridge, and Cognito.',
      'Modeling leave requests, balances, and configurable rules in DynamoDB with a Step Functions approval state machine (HR approval for leaves > 5 days, 48-hour manager-inactivity escalation, and transactional balance deduction).',
      'Designing an AWS serverless Smart Employee Onboarding & Identity Service coordinating Cognito provisioning, encrypted S3 document collection, and a four-stage Step Functions Day 1 readiness checklist.',
    ],
    tags: ['AWS Lambda', 'API Gateway', 'DynamoDB', 'Step Functions', 'Cognito', 'S3', 'SNS / SES', 'EventBridge', 'AWS SAM'],
  },
  {
    company: 'Bluestock Fintech',
    role: 'Intern (Software Development Group Program)',
    period: 'Apr 2025 – May 2025',
    badge: 'Internship • ID: BEENSD59484',
    icon: Code2,
    gradient: 'from-indigo-500 to-purple-500',
    summary:
      'Collaborated as a Developer in a 10-person engineering team (department BF-SOFT-DEV) on the IPO Web Application & REST API Development project.',
    bullets: [
      'Contributed within a shared Git/GitHub and Notion workflow to an IPO information web application and REST API serving company profiles, price bands, open/close dates, issue sizes, listing gains, and downloadable RHP/DRHP documents.',
      'Worked across UI components, API integration, and stock/IPO data workflows alongside the team stack (Python 3.12, Django 5, Django REST Framework, PostgreSQL, Bootstrap 5, and Postman).',
    ],
    tags: ['Python', 'Django 5', 'Django REST Framework', 'PostgreSQL', 'REST APIs', 'React / UI', 'Postman', 'Git / GitHub'],
  },
];

export default function Experience() {
  const header = useScrollReveal();

  return (
    <section id="experience" className="section">
      <div className="container-custom">
        {/* Header */}
        <div ref={header.ref} className={`section-header reveal ${header.isVisible ? 'active' : ''}`}>
          <div className="section-badge">
            <Briefcase className="w-4 h-4 text-indigo-400" />
            Experience
          </div>
          <h2 className="section-title">
            Work <span className="text-gradient">Experience</span>
          </h2>
          <p className="section-subtitle">
            Cloud engineering and software development internships
          </p>
        </div>

        {/* Timeline Cards */}
        <div className="max-w-4xl mx-auto space-y-6">
          {experiences.map((exp, i) => {
            const { ref, isVisible } = useScrollReveal({ threshold: 0.15 });
            return (
              <div
                key={i}
                ref={ref}
                className={`card p-8 reveal ${isVisible ? 'active' : ''}`}
                style={{ transitionDelay: `${i * 0.1}s` }}
              >
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 mb-5">
                  <div className="flex items-start gap-4">
                    <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${exp.gradient} flex items-center justify-center flex-shrink-0 mt-0.5`}>
                      <exp.icon className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <div className="flex flex-wrap items-center gap-2.5 mb-1">
                        <h3 className="text-xl font-bold text-white">{exp.role}</h3>
                        <span className={`px-2.5 py-0.5 rounded-full text-xs font-semibold text-white bg-gradient-to-r ${exp.gradient}`}>
                          {exp.badge}
                        </span>
                      </div>
                      <p className="text-sm font-medium text-indigo-400">{exp.company}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 text-xs font-mono text-white/40 sm:mt-1">
                    <Calendar className="w-3.5 h-3.5 text-indigo-400" />
                    {exp.period}
                  </div>
                </div>

                <p className="text-sm text-white/60 mb-4 leading-relaxed">{exp.summary}</p>

                <ul className="space-y-2.5 mb-6">
                  {exp.bullets.map((bullet, j) => (
                    <li key={j} className="text-sm text-white/45 leading-relaxed flex items-start gap-2.5">
                      <span className="text-indigo-400 mt-1.5 text-xs">▸</span>
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-2 pt-4 border-t border-white/5">
                  {exp.tags.map((tag, j) => (
                    <span key={j} className="skill-tag text-xs py-1 px-2.5">
                      {tag}
                    </span>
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
