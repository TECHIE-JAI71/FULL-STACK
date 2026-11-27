import { useEffect, useRef, useState } from 'react';

const PROFILE = {
  name: 'JAI SINGH',
  brand: 'JaiSingh.dev',
  email: 'your.email@example.com',
};

const TYPING_ROLES = [
  'HTML Developer',
  'CSS Designer',
  'JavaScript Programmer',
  'B.Sc. Mathematics (UG)',
];

const SKILL_CATEGORIES = ['All', 'Web Technology'];

const SKILLS = [
  {
    category: 'Web Technology',
    icon: 'HTML',
    accent: 'cyan',
    title: 'HTML',
    level: '85%',
    summary: 'Creating semantic and well-structured web page layouts.',
    tags: ['Semantic HTML', 'Forms', 'Tables', 'Media', 'Accessibility'],
  },
  {
    category: 'Web Technology',
    icon: 'CSS',
    accent: 'amber',
    title: 'CSS',
    level: '80%',
    summary: 'Designing responsive layouts and attractive interface styles.',
    tags: ['Selectors', 'Flexbox', 'Grid', 'Animations', 'Responsive Design'],
  },
  {
    category: 'Web Technology',
    icon: 'JS',
    accent: 'emerald',
    title: 'JavaScript',
    level: '75%',
    summary: 'Adding interactive features and dynamic behavior to web pages.',
    tags: ['Variables', 'Functions', 'DOM', 'Events', 'Arrays'],
  },
];

const PROJECTS = [
  {
    id: '01',
    title: 'Personal Portfolio Website',
    category: 'HTML & CSS',
    accent: 'cyan',
    description:
      'A responsive personal portfolio website built with semantic HTML and modern CSS.',
    highlights: [
      'Clean, semantic page structure',
      'Responsive desktop and mobile layout',
      'Reusable CSS styling',
    ],
    stack: ['HTML', 'CSS'],
    demoUrl: '#projects',
  },
  {
    id: '02',
    title: 'Responsive Landing Page',
    category: 'HTML, CSS & JavaScript',
    accent: 'amber',
    description:
      'A modern landing page with responsive sections and simple JavaScript interactions.',
    highlights: [
      'Mobile-friendly navigation',
      'Interactive buttons and menu',
      'Organized responsive sections',
    ],
    stack: ['HTML', 'CSS', 'JavaScript'],
    demoUrl: '#projects',
  },
  {
    id: '03',
    title: 'JavaScript Mini Projects',
    category: 'JavaScript',
    accent: 'emerald',
    description:
      'Small browser projects using JavaScript functions, DOM events, and form validation.',
    highlights: [
      'Interactive form validation',
      'Dynamic DOM content',
      'Basic JavaScript logic',
    ],
    stack: ['HTML', 'CSS', 'JavaScript'],
    demoUrl: '#projects',
  },
];

function useTypewriter(words, speed = 70, pause = 1500) {
  const [wordIndex, setWordIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = words[wordIndex];
    let timeout;

    if (!deleting && charIndex < current.length) {
      timeout = setTimeout(() => setCharIndex((c) => c + 1), speed);
    } else if (!deleting && charIndex === current.length) {
      timeout = setTimeout(() => setDeleting(true), pause);
    } else if (deleting && charIndex > 0) {
      timeout = setTimeout(() => setCharIndex((c) => c - 1), speed / 2);
    } else if (deleting && charIndex === 0) {
      setDeleting(false);
      setWordIndex((i) => (i + 1) % words.length);
    }

    return () => clearTimeout(timeout);
  }, [charIndex, deleting, wordIndex, words, speed, pause]);

  return words[wordIndex].slice(0, charIndex);
}

function Reveal({ children, variant = 'fade-up', delay = 0, className = '' }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.unobserve(node);
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`reveal reveal-${variant}${visible ? ' is-visible' : ''} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}

function SpotlightCard({ className = '', children }) {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 50, active: false });

  function handleMouseMove(e) {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    const ry = (x - 0.5) * 10;
    const rx = (0.5 - y) * 10;
    setTilt({ rx, ry, gx: x * 100, gy: y * 100, active: true });
  }

  function handleMouseLeave() {
    setTilt({ rx: 0, ry: 0, gx: 50, gy: 50, active: false });
  }

  return (
    <div
      className={`spotlight-card ${className}`}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: `perspective(1100px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) ${
          tilt.active ? 'translateY(-3px)' : ''
        }`,
        '--gx': `${tilt.gx}%`,
        '--gy': `${tilt.gy}%`,
      }}
    >
      {children}
    </div>
  );
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('All');
  const [scrollProgress, setScrollProgress] = useState(0);
  const [scrolled, setScrolled] = useState(false);

  const typedRole = useTypewriter(TYPING_ROLES);

  const filteredSkills =
    activeTab === 'All' ? SKILLS : SKILLS.filter((item) => item.category === activeTab);

  useEffect(() => {
    function onScroll() {
      const top = window.scrollY;
      const height = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(height > 0 ? Math.min(1, top / height) : 0);
      setScrolled(top > 24);
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <div className="site-shell editorial-template">
      <div
        className="scroll-progress"
        style={{ transform: `scaleX(${scrollProgress})` }}
        aria-hidden="true"
      />
      <div className="aurora aurora-1" aria-hidden="true" />
      <div className="aurora aurora-2" aria-hidden="true" />
      <div className="dot-matrix" aria-hidden="true" />

      <header className={`nav-wrap${scrolled ? ' is-scrolled' : ''}`}>
        <div className="container nav-pill">
          <a href="#home" className="brand" onClick={closeMenu}>
            <span className="brand-dot" aria-hidden="true" />
            <span>{PROFILE.brand}</span>
          </a>

          <button
            type="button"
            className={`nav-toggle${menuOpen ? ' is-open' : ''}`}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            <span />
            <span />
            <span />
          </button>

          <nav className={`nav-links${menuOpen ? ' is-open' : ''}`} aria-label="Primary">
            <a href="#home" onClick={closeMenu}>Home</a>
            <a href="#about" onClick={closeMenu}>About</a>
            <a href="#skills" onClick={closeMenu}>Skills</a>
            <a href="#projects" onClick={closeMenu}>Projects</a>
            <a href="#education" onClick={closeMenu}>Education</a>
          </nav>
        </div>
      </header>

      <main>
        {/* HERO SECTION */}
        <section id="home" className="hero container">
          <div className="hero-content">
            <div className="status-chip hero-anim hero-anim-1">
              <span className="pulse-dot" />
              <span>UG: B.Sc. Mathematics · Open to Front-End Roles</span>
            </div>

            <h1 className="hero-anim hero-anim-2">
              <span className="hero-greeting">Hi, I&apos;m {PROFILE.name}</span>
              <span className="typing-line gradient-text">
                <span>{typedRole}</span>
                <span className="typing-cursor" aria-hidden="true">|</span>
              </span>
            </h1>

            <p className="hero-subtitle hero-anim hero-anim-3">
              I create clean, responsive web pages using{' '}
              <strong>HTML</strong>, <strong>CSS</strong>, and <strong>JavaScript</strong>.
            </p>

            <div className="hero-cta hero-anim hero-anim-4">
              <a href="#projects" className="btn btn-primary">
                View Projects <span>→</span>
              </a>
            </div>

            <div className="hero-metrics hero-anim hero-anim-5">
              <div className="metric">
                <strong>B.Sc.</strong>
                <span>UG Completed</span>
              </div>
              <div className="metric-sep" />
              <div className="metric">
                <strong>HTML</strong>
                <span>Structure</span>
              </div>
              <div className="metric-sep" />
              <div className="metric">
                <strong>CSS · JavaScript</strong>
                <span>Design &amp; Interactions</span>
              </div>
            </div>
          </div>

          <div className="hero-visual hero-anim hero-anim-3">
            <SpotlightCard className="hero-3d-card">
              <div className="stage-glow" aria-hidden="true" />
              <div className="terminal-card">
                <div className="terminal-top">
                  <div className="terminal-dots">
                    <span className="dot red" />
                    <span className="dot yellow" />
                    <span className="dot green" />
                  </div>
                  <span className="terminal-title">portfolio.ts</span>
                </div>
                <pre className="terminal-code">
                  <code>
                    <span className="c-kw">export const</span>{' '}
                    <span className="c-var">developer</span> = {'{\n'}
                    {'  '}name: <span className="c-str">&quot;{PROFILE.name}&quot;</span>,{'\n'}
                    {'  '}degree: <span className="c-str">&quot;B.Sc. Mathematics&quot;</span>,{'\n'}
                    {'  '}skills: [<span className="c-str">&quot;HTML&quot;</span>,{' '}
                    <span className="c-str">&quot;CSS&quot;</span>,{' '}
                    <span className="c-str">&quot;JavaScript&quot;</span>],{'\n'}
                    {'  '}focus: <span className="c-str">&quot;Responsive Web&quot;</span>,{'\n'}
                    {'  '}available: <span className="c-bool">true</span>{'\n'}
                    {'};'}
                  </code>
                </pre>
                <div className="terminal-footer">
                  <span className="tf-badge">HTML</span>
                  <span className="tf-badge">CSS</span>
                  <span className="tf-badge">JavaScript</span>
                </div>
              </div>

              <div className="float-pill pill-top">HTML</div>
              <div className="float-pill pill-left">CSS</div>
              <div className="float-pill pill-bottom">JavaScript</div>
            </SpotlightCard>
          </div>
        </section>

        {/* BENTO ABOUT & HIGHLIGHTS */}
        <section id="about" className="section container">
          <Reveal variant="fade-up">
            <div className="section-head">
              <span className="section-kicker">01 · ABOUT ME</span>
              <h2>Engineering clean, modern software.</h2>
            </div>
          </Reveal>

          <div className="bento-grid">
            <Reveal variant="fade-right" delay={60} className="bento-span-2">
              <SpotlightCard className="bento-card about-main">
                <span className="bento-label">OVERVIEW</span>
                <h3>Front-end mindset with strong problem-solving fundamentals.</h3>
                <p>
                  I&apos;m <strong>{PROFILE.name}</strong>, a{' '}
                  <strong>Bachelor of Science in Mathematics (B.Sc.)</strong> graduate focused on
                  building clean, responsive web pages with <strong>HTML</strong>, <strong>CSS</strong>,
                  and <strong>JavaScript</strong>.
                </p>
                <p>
                  I enjoy creating well-structured layouts, modern designs, and useful
                  browser interactions.
                </p>
              </SpotlightCard>
            </Reveal>

            <Reveal variant="fade-left" delay={120}>
              <SpotlightCard className="bento-card bento-mini">
                <span className="bento-icon">⚡</span>
                <h4>HTML &amp; CSS</h4>
                <p>Semantic structure, responsive layouts, Flexbox, and Grid.</p>
              </SpotlightCard>
            </Reveal>

            <Reveal variant="fade-left" delay={200}>
              <SpotlightCard className="bento-card bento-mini">
                <span className="bento-icon">☕</span>
                <h4>JavaScript</h4>
                <p>DOM manipulation, events, arrays, functions, and form validation.</p>
              </SpotlightCard>
            </Reveal>
          </div>
        </section>

        {/* SKILLS SECTION */}
        <section id="skills" className="section container">
          <Reveal variant="fade-up">
            <div className="section-head row-head">
              <div>
                <span className="section-kicker">02 · TECH STACK</span>
                <h2>Skills &amp; Technologies</h2>
              </div>

              <div className="segmented-control" role="tablist" aria-label="Skill categories">
                {SKILL_CATEGORIES.map((category) => (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={activeTab === category}
                    className={`seg-btn${activeTab === category ? ' is-active' : ''}`}
                    onClick={() => setActiveTab(category)}
                  >
                    {category}
                  </button>
                ))}
              </div>
            </div>
          </Reveal>

          <div className="skills-grid">
            {filteredSkills.map((skill, idx) => (
              <Reveal key={skill.title} variant="zoom-in" delay={idx * 90}>
                <SpotlightCard className={`bento-card skill-card accent-${skill.accent}`}>
                  <div className="skill-top">
                    <div className="skill-icon">{skill.icon}</div>
                    <span className="skill-level">{skill.level}</span>
                  </div>
                  <h3>{skill.title}</h3>
                  <p>{skill.summary}</p>
                  <div className="progress-track" aria-hidden="true">
                    <div
                      className="progress-fill"
                      style={{ '--target-width': skill.level }}
                    />
                  </div>
                  <div className="tag-row">
                    {skill.tags.map((tag) => (
                      <span key={tag} className="tech-tag">{tag}</span>
                    ))}
                  </div>
                </SpotlightCard>
              </Reveal>
            ))}
          </div>
        </section>

        {/* PROJECTS SECTION */}
        <section id="projects" className="section container">
          <Reveal variant="fade-up">
            <div className="section-head">
              <span className="section-kicker">03 · SELECTED WORK</span>
              <h2>Featured Projects</h2>
              <p className="section-desc">
                Basic practical projects built with HTML, CSS, and JavaScript.
              </p>
            </div>
          </Reveal>

          <div className="projects-grid">
            {PROJECTS.map((project, idx) => (
              <Reveal key={project.id} variant="fade-up" delay={idx * 110}>
                <SpotlightCard className={`bento-card project-card accent-${project.accent}`}>
                  <div className="project-preview">
                    <div className="preview-bar">
                      <span />
                      <span />
                      <span />
                    </div>
                    <div className="preview-meta">
                      <span className="project-num">{project.id}</span>
                      <span className="project-cat">{project.category}</span>
                    </div>
                  </div>

                  <div className="project-body">
                    <h3>{project.title}</h3>
                    <p>{project.description}</p>
                    <ul className="project-points">
                      {project.highlights.map((point) => (
                        <li key={point}>{point}</li>
                      ))}
                    </ul>
                    <div className="tag-row">
                      {project.stack.map((tech) => (
                        <span key={tech} className="tech-tag">{tech}</span>
                      ))}
                    </div>
                    <div className="project-links">
                      <a href={project.demoUrl} className="btn btn-sm btn-primary">
                        Live Preview
                      </a>
                    </div>
                  </div>
                </SpotlightCard>
              </Reveal>
            ))}
          </div>
        </section>

        {/* EDUCATION SECTION */}
        <section id="education" className="section container">
          <Reveal variant="fade-up">
            <div className="section-head">
              <span className="section-kicker">04 · EDUCATION</span>
              <h2>Academic Background</h2>
            </div>
          </Reveal>

          <Reveal variant="zoom-in" delay={80}>
            <SpotlightCard className="bento-card edu-banner">
              <div className="edu-left">
                <span className="edu-badge">UG DEGREE · COMPLETED</span>
                <h3>Bachelor of Science in Mathematics (B.Sc.)</h3>
                <p>
                  Completed undergraduate degree in Mathematics with a strong foundation
                  in analytical reasoning, problem-solving, algebra, calculus, and statistics.
                </p>
              </div>
              <div className="edu-right">
                <span className="edu-subhead">Core Coursework</span>
                <div className="tag-row">
                  <span className="tech-tag">Algebra</span>
                  <span className="tech-tag">Calculus</span>
                  <span className="tech-tag">Linear Algebra</span>
                  <span className="tech-tag">Probability &amp; Statistics</span>
                  <span className="tech-tag">Differential Equations</span>
                  <span className="tech-tag">Discrete Mathematics</span>
                </div>
              </div>
            </SpotlightCard>
          </Reveal>
        </section>
      </main>

      <footer className="footer">
        <div className="container footer-inner">
          <a href="#home" className="brand">
            <span className="brand-dot" aria-hidden="true" />
            <span>{PROFILE.brand}</span>
          </a>
          <p>
            © {new Date().getFullYear()} {PROFILE.name} · B.Sc. Mathematics · HTML · CSS · JavaScript
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
