import { useEffect, useState } from 'react';
import { ArrowRight, Download, Mail, Github, Linkedin, ChevronDown } from 'lucide-react';
import ScrollReveal from './ScrollReveal';

// Helper: inline fade-in style driven by mounted state
const fadeIn = (mounted: boolean, delay = 0) => ({
  opacity: mounted ? 1 : 0,
  transform: mounted ? 'translateY(0)' : 'translateY(32px)',
  transition: `opacity 0.8s cubic-bezier(0.4,0,0.2,1) ${delay}s, transform 0.8s cubic-bezier(0.4,0,0.2,1) ${delay}s`,
});

export default function Hero() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [scrollY, setScrollY] = useState(0);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    // Small timeout so the initial paint happens at opacity:0, then fades in
    const t = setTimeout(() => setMounted(true), 50);

    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth - 0.5) * 20,
        y: (e.clientY / window.innerHeight - 0.5) * 20,
      });
    };

    const handleScroll = () => setScrollY(window.scrollY);

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      clearTimeout(t);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Dynamic background */}
      <div className="absolute inset-0 hero-bg" />

      {/* Animated grid */}
      <div
        className="absolute inset-0 hero-grid opacity-50"
        style={{ transform: `translateY(${scrollY * 0.1}px)` }}
      />

      {/* Floating orbs with parallax */}
      <div
        className="absolute top-1/4 left-1/4 w-[600px] h-[600px] rounded-full blur-[120px] animate-float"
        style={{
          background: 'radial-gradient(circle, rgba(99, 102, 241, 0.12), transparent 70%)',
          transform: `translate(${mousePosition.x * 0.5}px, ${mousePosition.y * 0.5}px)`,
        }}
      />
      <div
        className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] rounded-full blur-[100px] animate-float-delayed"
        style={{
          background: 'radial-gradient(circle, rgba(139, 92, 246, 0.1), transparent 70%)',
          transform: `translate(${mousePosition.x * -0.3}px, ${mousePosition.y * -0.3}px)`,
        }}
      />
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] rounded-full blur-[80px]"
        style={{
          background: 'radial-gradient(circle, rgba(6, 182, 212, 0.08), transparent 70%)',
          animation: 'pulse-glow 6s ease-in-out infinite',
        }}
      />

      {/* Content */}
      <div
        className="relative z-10 container-custom text-center"
        style={{ transform: `translateY(${scrollY * -0.2}px)` }}
      >
        {/* Status badge */}
        <div
          className="inline-flex items-center gap-3 px-5 py-2.5 rounded-full glass-strong mb-8"
          style={fadeIn(mounted, 0.1)}
        >
          <span className="relative flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500" />
          </span>
          <span className="text-sm font-medium text-emerald-400">Available for opportunities</span>
        </div>

        {/* Name — ScrollReveal word-by-word */}
        <div
          className="mb-6"
          style={{
            ...fadeIn(mounted, 0.2),
            transform: `translate(${mousePosition.x * 0.02}px, ${mousePosition.y * 0.02}px)`,
          }}
        >
          <ScrollReveal
            baseOpacity={0.05}
            enableBlur={true}
            baseRotation={3}
            blurStrength={6}
            rotationEnd="bottom 80%"
            wordAnimationEnd="bottom 60%"
            containerClassName=""
            textClassName="hero-text text-white/90"
          >
            Borimalla Darshan Kumar
          </ScrollReveal>
        </div>

        {/* Title */}
        <div
          className="flex flex-wrap items-center justify-center gap-3 mb-8"
          style={fadeIn(mounted, 0.35)}
        >
          {['AI/ML Engineer', 'Full-Stack Developer', 'ICS Security Researcher'].map((title, i) => (
            <span key={i} className="flex items-center gap-3">
              <span className="text-xl sm:text-2xl font-medium text-white/60">{title}</span>
              {i < 2 && <span className="text-indigo-500/50">·</span>}
            </span>
          ))}
        </div>

        {/* Description */}
        <p
          className="text-lg sm:text-xl text-white/40 max-w-3xl mx-auto mb-12 leading-relaxed"
          style={fadeIn(mounted, 0.5)}
        >
          Building at the intersection of{' '}
          <span className="text-cyan-400 font-medium">applied AI &amp; LLM systems</span>,{' '}
          <span className="text-purple-400 font-medium">ICS/OT cybersecurity</span>, and{' '}
          <span className="text-indigo-400 font-medium">full-stack &amp; cloud applications</span>.
        </p>

        {/* Buttons */}
        <div
          className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12"
          style={fadeIn(mounted, 0.65)}
        >
          <button onClick={() => scrollTo('projects')} className="btn btn-primary">
            View Work
            <ArrowRight className="w-4 h-4" />
          </button>
          <a href="/resume.pdf" download="Darshan_Borimalla_Resume.pdf" className="btn btn-ghost">
            <Download className="w-4 h-4" />
            Resume
          </a>
          <button onClick={() => scrollTo('contact')} className="btn btn-ghost">
            <Mail className="w-4 h-4" />
            Contact
          </button>
        </div>

        {/* Social */}
        <div className="flex justify-center gap-3" style={fadeIn(mounted, 0.8)}>
          {[
            { icon: Linkedin, href: 'https://linkedin.com/in/darshan-borimalla', label: 'LinkedIn' },
            { icon: Github, href: 'https://github.com/darshhannnn', label: 'GitHub' },
            { icon: Mail, href: 'mailto:darshanborimalla@gmail.com', label: 'Email' },
          ].map((social, i) => (
            <a
              key={i}
              href={social.href}
              target={social.href.startsWith('http') ? '_blank' : undefined}
              rel={social.href.startsWith('http') ? 'noopener noreferrer' : undefined}
              className="w-11 h-11 rounded-xl glass flex items-center justify-center text-white/40 hover:text-white hover:border-indigo-500/30 transition-all duration-300 hover-lift"
              aria-label={social.label}
            >
              <social.icon className="w-5 h-5" />
            </a>
          ))}
        </div>

        {/* Scroll indicator */}
        <button
          onClick={() => scrollTo('about')}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/20 hover:text-white/40 transition-colors"
          style={fadeIn(mounted, 1.0)}
        >
          <span className="text-xs tracking-widest uppercase">Scroll</span>
          <ChevronDown className="w-5 h-5 animate-bounce" />
        </button>
      </div>
    </section>
  );
}
