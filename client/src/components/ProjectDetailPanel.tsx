import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { X, Github, ExternalLink, Layers, CheckCircle2, Link2 } from 'lucide-react';
import { GoArrowUpRight } from 'react-icons/go';

interface Project {
  id: number;
  title: string;
  subtitle: string;
  description: string;
  highlights?: string[];
  image: string;
  tags: string[];
  github?: string;
  live?: string;
  badge: string;
  gradient: string;
}

interface ProjectDetailPanelProps {
  project: Project | null;
  onClose: () => void;
}

export default function ProjectDetailPanel({ project, onClose }: ProjectDetailPanelProps) {
  const overlayRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const card1Ref = useRef<HTMLDivElement>(null);
  const card2Ref = useRef<HTMLDivElement>(null);
  const card3Ref = useRef<HTMLDivElement>(null);

  // Lock background scroll while modal is open & animate in
  useEffect(() => {
    if (!project) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const overlay = overlayRef.current;
    const panel = panelRef.current;
    const cards = [card1Ref.current, card2Ref.current, card3Ref.current].filter(Boolean);

    const tl = gsap.timeline();

    // Overlay fade in
    tl.fromTo(overlay, { opacity: 0 }, { opacity: 1, duration: 0.25, ease: 'power2.out' });

    // Panel slides up
    tl.fromTo(
      panel,
      { y: 50, opacity: 0, scale: 0.96 },
      { y: 0, opacity: 1, scale: 1, duration: 0.4, ease: 'power3.out' },
      '-=0.1'
    );

    // Cards stagger in
    tl.fromTo(
      cards,
      { y: 24, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.35, ease: 'power3.out', stagger: 0.08 },
      '-=0.15'
    );

    return () => {
      document.body.style.overflow = prevOverflow;
      tl.kill();
    };
  }, [project]);

  // Animate out on close
  const handleClose = () => {
    const overlay = overlayRef.current;
    const panel = panelRef.current;

    if (!panel || !overlay) {
      onClose();
      return;
    }

    gsap.to(panel, { y: 40, opacity: 0, scale: 0.96, duration: 0.25, ease: 'power2.in' });
    gsap.to(overlay, {
      opacity: 0,
      duration: 0.25,
      ease: 'power2.in',
      delay: 0.04,
      onComplete: onClose,
    });
  };

  // Close on Escape key
  useEffect(() => {
    if (!project) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') handleClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [project]);

  if (!project) return null;

  const gradientMap: Record<string, string> = {
    'from-indigo-500 to-purple-500': 'linear-gradient(135deg,#6366f1,#a855f7)',
    'from-cyan-500 to-blue-500':     'linear-gradient(135deg,#06b6d4,#3b82f6)',
    'from-emerald-500 to-teal-500':  'linear-gradient(135deg,#10b981,#14b8a6)',
    'from-amber-500 to-orange-500':  'linear-gradient(135deg,#f59e0b,#f97316)',
    'from-pink-500 to-rose-500':     'linear-gradient(135deg,#ec4899,#f43f5e)',
    'from-violet-500 to-purple-500': 'linear-gradient(135deg,#8b5cf6,#a855f7)',
    'from-blue-500 to-indigo-500':   'linear-gradient(135deg,#3b82f6,#6366f1)',
    'from-teal-500 to-cyan-500':     'linear-gradient(135deg,#14b8a6,#06b6d4)',
    'from-rose-500 to-pink-500':     'linear-gradient(135deg,#f43f5e,#ec4899)',
  };

  const cardBg = gradientMap[project.gradient] ?? 'linear-gradient(135deg,#6366f1,#a855f7)';

  return (
    /* Overlay */
    <div
      ref={overlayRef}
      className="fixed inset-0 z-[200] flex items-center justify-center p-3 sm:p-6 overflow-y-auto"
      style={{ background: 'rgba(0,0,0,0.8)', backdropFilter: 'blur(14px)' }}
      onClick={(e) => {
        if (e.target === overlayRef.current) handleClose();
      }}
    >
      {/* Panel */}
      <div
        ref={panelRef}
        className="relative w-full max-w-3xl max-h-[90vh] flex flex-col rounded-2xl overflow-hidden my-auto"
        style={{
          background: '#09090b',
          border: '1px solid rgba(255,255,255,0.1)',
          boxShadow: '0 32px 80px rgba(0,0,0,0.7), 0 0 60px rgba(99,102,241,0.15)',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header image strip */}
        <div className="relative h-44 sm:h-52 flex-shrink-0 overflow-hidden">
          <img
            src={project.image}
            alt={project.title}
            className="w-full h-full object-cover"
          />
          <div
            className="absolute inset-0"
            style={{ background: 'linear-gradient(to bottom, rgba(9,9,11,0.15) 0%, rgba(9,9,11,0.95) 100%)' }}
          />

          {/* Close button */}
          <button
            onClick={handleClose}
            className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full flex items-center justify-center text-white/80 hover:text-white bg-black/50 hover:bg-white/20 border border-white/10 transition-all"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Badge & Title overlaid on bottom of header */}
          <div className="absolute bottom-3 left-5 right-5 flex items-end justify-between gap-4">
            <div>
              <span
                className="inline-block px-3 py-1 rounded-full text-xs font-semibold text-white mb-2"
                style={{ background: cardBg }}
              >
                {project.badge}
              </span>
              <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight leading-tight">
                {project.title}
              </h2>
              <p className="text-xs sm:text-sm text-white/50 mt-0.5">{project.subtitle}</p>
            </div>

            <div className="flex gap-2 flex-shrink-0">
              {project.github && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-xl flex items-center justify-center text-white/70 hover:text-white transition-all"
                  style={{ background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.12)' }}
                  aria-label="GitHub"
                >
                  <Github className="w-4 h-4" />
                </a>
              )}
              {project.live && (
                <a
                  href={project.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-xl flex items-center justify-center text-white/70 hover:text-white transition-all"
                  style={{ background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.12)' }}
                  aria-label="Live Demo"
                >
                  <ExternalLink className="w-4 h-4" />
                </a>
              )}
            </div>
          </div>
        </div>

        {/* Scrollable Body */}
        <div className="p-4 sm:p-5 space-y-3 overflow-y-auto">
          {/* Card 1: Full-width Overview & Highlights */}
          <div
            ref={card1Ref}
            className="rounded-xl p-4 sm:p-5"
            style={{ backgroundColor: '#16131d', border: '1px solid rgba(255,255,255,0.06)' }}
          >
            <div className="flex items-center gap-2 text-base font-semibold text-white/90 mb-2.5">
              <CheckCircle2 className="w-4 h-4 text-indigo-400" />
              Overview
            </div>
            <p className="text-sm text-white/75 leading-relaxed">{project.description}</p>

            {project.highlights && project.highlights.length > 0 && (
              <ul className="mt-3.5 pt-3.5 border-t border-white/10 space-y-2">
                {project.highlights.map((bullet, i) => (
                  <li key={i} className="text-xs sm:text-sm text-white/65 leading-relaxed flex items-start gap-2.5">
                    <span className="text-indigo-400 mt-1 flex-shrink-0">▸</span>
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>

          {/* Bottom 2-column row: Tech Stack + Links */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {/* Card 2: Tech Stack (2 cols wide on desktop) */}
            <div
              ref={card2Ref}
              className="sm:col-span-2 rounded-xl p-4 flex flex-col"
              style={{ backgroundColor: '#161b26', border: '1px solid rgba(255,255,255,0.06)' }}
            >
              <div className="flex items-center gap-2 text-base font-semibold text-white/90 mb-3">
                <Layers className="w-4 h-4 text-cyan-400" />
                Tech Stack
              </div>
              <div className="flex flex-wrap gap-2 mt-auto">
                {project.tags.map((tag, i) => (
                  <span
                    key={i}
                    className="px-3 py-1.5 rounded-lg text-xs sm:text-sm font-medium text-white/85"
                    style={{ background: 'rgba(255,255,255,0.07)', border: '1px solid rgba(255,255,255,0.12)' }}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Card 3: Links */}
            <div
              ref={card3Ref}
              className="rounded-xl p-4 flex flex-col justify-between"
              style={{ backgroundColor: '#141d15', border: '1px solid rgba(255,255,255,0.06)' }}
            >
              <div className="flex items-center gap-2 text-base font-semibold text-white/90 mb-3">
                <Link2 className="w-4 h-4 text-emerald-400" />
                Project Links
              </div>
              <div className="flex flex-col gap-2.5 mt-auto">
                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between px-3 py-2 rounded-lg text-white/90 hover:text-white text-sm font-medium transition-all hover:bg-white/10"
                    style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)' }}
                  >
                    <span className="flex items-center gap-2">
                      <Github className="w-4 h-4" />
                      Source Code
                    </span>
                    <GoArrowUpRight className="w-4 h-4 flex-shrink-0" />
                  </a>
                )}
                {project.live && (
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between px-3 py-2 rounded-lg text-emerald-300 hover:text-emerald-200 text-sm font-medium transition-all hover:bg-emerald-500/20"
                    style={{ background: 'rgba(16,185,129,0.12)', border: '1px solid rgba(16,185,129,0.25)' }}
                  >
                    <span className="flex items-center gap-2">
                      <ExternalLink className="w-4 h-4" />
                      Live Demo
                    </span>
                    <GoArrowUpRight className="w-4 h-4 flex-shrink-0" />
                  </a>
                )}
                {!project.github && !project.live && (
                  <span className="text-white/40 text-xs">Internal / architecture scope</span>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
