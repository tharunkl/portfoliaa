import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  ArrowRight,
  BadgeCheck,
  BriefcaseBusiness,
  Code2,
  Cpu,
  Database,
  Download,
  Globe2,
  GraduationCap,
  Mail,
  Moon,
  MonitorSmartphone,
  Palette,
  PenTool,
  ShieldCheck,
  Sparkles,
  Sun,
} from 'lucide-react'
import profilePhoto from './assets/hero.png'
import './App.css'

const roles = ['Full-Stack Developer', 'AI Enthusiast', 'UI/UX Designer']

const skills = [
  { name: 'Python', icon: Cpu },
  { name: 'Java', icon: Code2 },
  { name: 'HTML', icon: MonitorSmartphone },
  { name: 'CSS', icon: Palette },
  { name: 'JavaScript', icon: Code2 },
  { name: 'React', icon: Sparkles },
  { name: 'FastAPI', icon: ShieldCheck },
  { name: 'SQL', icon: Database },
  { name: 'Git & GitHub', icon: Globe2 },
  { name: 'UI/UX Design', icon: PenTool },
]

const projects = [
  {
    title: 'AI Resume Screening System',
    description:
      'An intelligent platform for analyzing resumes with AI-driven keyword matching and scoring.',
    technologies: ['Python', 'FastAPI', 'React'],
    github: 'https://github.com/yourname/ai-resume-screening',
    demo: 'https://example.com',
    accent: 'from-cyan-500 to-blue-600',
    icon: Sparkles,
  },
  {
    title: 'Encryption & Decryption using RSA',
    description:
      'A secure implementation of RSA for encrypting sensitive messages and validating integrity.',
    technologies: ['Java', 'Cryptography', 'Swing'],
    github: 'https://github.com/yourname/rsa-encryption',
    demo: 'https://example.com',
    accent: 'from-violet-500 to-fuchsia-600',
    icon: ShieldCheck,
  },
  {
    title: 'Responsive Landing Page',
    description:
      'A premium landing experience crafted with smooth interactions and polished animations.',
    technologies: ['HTML', 'CSS', 'JavaScript'],
    github: 'https://github.com/yourname/landing-page',
    demo: 'https://example.com',
    accent: 'from-emerald-500 to-cyan-600',
    icon: MonitorSmartphone,
  },
  {
    title: 'Temperature Converter',
    description:
      'A minimal utility for switching between Celsius, Fahrenheit, and Kelvin in real time.',
    technologies: ['React', 'JavaScript', 'CSS'],
    github: 'https://github.com/yourname/temp-converter',
    demo: 'https://example.com',
    accent: 'from-amber-500 to-orange-600',
    icon: Cpu,
  },
  {
    title: 'Stopwatch Web App',
    description:
      'A sleek stopwatch interface with lap tracking, precision timing, and modern UI.',
    technologies: ['React', 'JavaScript', 'Tailwind'],
    github: 'https://github.com/yourname/stopwatch',
    demo: 'https://example.com',
    accent: 'from-rose-500 to-pink-600',
    icon: Code2,
  },
  {
    title: 'Coding Interview Platform',
    description:
      'A collaborative platform for practicing coding problems, tracking progress, and preparing for interviews.',
    technologies: ['React', 'FastAPI', 'SQL'],
    github: 'https://github.com/yourname/interview-platform',
    demo: 'https://example.com',
    accent: 'from-sky-500 to-indigo-600',
    icon: BadgeCheck,
  },
]

const experience = [
  {
    title: 'Internships',
    items: ['SuprMentr Technologies', 'Oasis Infobyte'],
  },
  {
    title: 'NSS Activities',
    items: ['Community service participation', 'Leadership initiatives'],
  },
  {
    title: 'Workshops & Events',
    items: ['AI & Web Development workshops', 'Design thinking sessions'],
  },
]

const achievements = [
  'Technical certifications in Python, Java, and web development',
  'NSS participation and community outreach experience',
  'Hands-on workshops in AI, UI/UX, and software engineering',
]

function App() {
  const [theme, setTheme] = useState(() => {
    if (typeof window === 'undefined') return 'dark'
    return window.localStorage.getItem('portfolio-theme') || 'dark'
  })
  const [text, setText] = useState('')
  const [isDeleting, setIsDeleting] = useState(false)
  const [roleIndex, setRoleIndex] = useState(0)
  const [isLoading, setIsLoading] = useState(true)
  const [scrollProgress, setScrollProgress] = useState(0)

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark')
    window.localStorage.setItem('portfolio-theme', theme)
  }, [theme])

  useEffect(() => {
    const timer = window.setTimeout(() => setIsLoading(false), 1200)
    return () => window.clearTimeout(timer)
  }, [])

  useEffect(() => {
    const fullText = roles[roleIndex]
    const timeout = window.setTimeout(() => {
      if (!isDeleting) {
        setText(fullText.slice(0, text.length + 1))
        if (text.length === fullText.length) {
          window.setTimeout(() => setIsDeleting(true), 800)
        }
      } else {
        setText(fullText.slice(0, text.length - 1))
        if (text.length === 0) {
          setIsDeleting(false)
          setRoleIndex((roleIndex + 1) % roles.length)
        }
      }
    }, isDeleting ? 60 : 90)

    return () => window.clearTimeout(timeout)
  }, [text, isDeleting, roleIndex])

  useEffect(() => {
    const updateScrollProgress = () => {
      const scrollTop = window.scrollY
      const height = document.documentElement.scrollHeight - window.innerHeight
      const progress = height > 0 ? (scrollTop / height) * 100 : 0
      setScrollProgress(progress)
    }

    updateScrollProgress()
    window.addEventListener('scroll', updateScrollProgress)
    return () => window.removeEventListener('scroll', updateScrollProgress)
  }, [])

  useEffect(() => {
    document.title = 'Tharun K L | Portfolio'
    const meta = document.querySelector('meta[name="description"]')
    if (meta) {
      meta.setAttribute(
        'content',
        'Premium personal portfolio for Tharun K L, a Computer Science and Design student and aspiring full-stack developer.'
      )
    }
  }, [])

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top_left,rgba(124,131,255,0.16),transparent_32%),linear-gradient(135deg,#07111f_0%,#0f1b2f_100%)] text-slate-100 transition-colors duration-300">
      <div className="fixed inset-x-0 top-0 z-50 h-1.5 bg-slate-900/70">
        <div className="h-full rounded-full bg-gradient-to-r from-cyan-400 via-violet-500 to-fuchsia-500" style={{ width: `${scrollProgress}%` }} />
      </div>

      <AnimatePresence>
        {isLoading ? (
          <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] flex items-center justify-center bg-slate-950/95"
          >
            <div className="text-center">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 1.2, repeat: Infinity, ease: 'linear' }}
                className="mx-auto mb-4 h-14 w-14 rounded-full border-4 border-cyan-400/30 border-t-cyan-400"
              />
              <p className="text-sm uppercase tracking-[0.3em] text-slate-300">Loading portfolio</p>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>

      <header className="mx-auto flex max-w-7xl flex-col px-4 py-4 sm:px-6 lg:px-8">
        <nav className="glass-panel sticky top-3 z-40 flex items-center justify-between rounded-full border border-white/10 px-4 py-3 backdrop-blur-xl">
          <a href="#home" className="text-sm font-semibold tracking-[0.3em] text-cyan-300">TKL</a>
          <div className="hidden items-center gap-6 text-sm text-slate-300 md:flex">
            <a href="#about" className="transition hover:text-cyan-300">About</a>
            <a href="#skills" className="transition hover:text-cyan-300">Skills</a>
            <a href="#projects" className="transition hover:text-cyan-300">Projects</a>
            <a href="#experience" className="transition hover:text-cyan-300">Experience</a>
            <a href="#contact" className="transition hover:text-cyan-300">Contact</a>
          </div>
          <button
            onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
            className="rounded-full border border-cyan-400/30 bg-slate-900/70 p-2 text-cyan-300"
            aria-label="Toggle theme"
          >
            {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
          </button>
        </nav>

        <section id="home" className="relative overflow-hidden px-2 py-16 sm:py-24 lg:px-0 lg:py-28">
          <div className="absolute inset-0 -z-10">
            {[...Array(8)].map((_, index) => (
              <motion.div
                key={index}
                animate={{ y: [0, -20, 0], x: [0, 14, 0], opacity: [0.3, 0.7, 0.3] }}
                transition={{ duration: 8 + index, repeat: Infinity, ease: 'easeInOut' }}
                className={`particle-orb absolute rounded-full blur-3xl ${index % 2 === 0 ? 'bg-cyan-400/20' : 'bg-violet-500/20'}`}
                style={{ top: `${10 + index * 8}%`, left: `${8 + index * 10}%`, width: `${100 + index * 30}px`, height: `${100 + index * 30}px` }}
              />
            ))}
          </div>

          <div className="grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]">
            <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
              <div className="mb-6 inline-flex items-center rounded-full border border-cyan-400/20 bg-cyan-400/10 px-3 py-1 text-sm text-cyan-200">
                <Sparkles size={16} className="mr-2" />
                Building elegant digital experiences
              </div>
              <h1 className="text-4xl font-semibold leading-tight sm:text-5xl lg:text-7xl">
                Hi, I&apos;m <span className="text-gradient">Tharun K L</span>
              </h1>
              <p className="mt-4 text-lg text-slate-300 sm:text-xl">
                Computer Science & Design student and aspiring <span className="font-semibold text-cyan-300">{text}</span>
              </p>
              <p className="mt-6 max-w-2xl text-base text-slate-400 sm:text-lg">
                Passionate about AI, web development, and UI/UX design, I create thoughtful products that blend performance, aesthetics, and user impact.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <a href="/resume.pdf" download className="btn-primary inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-cyan-500 to-violet-500 px-6 py-3 font-semibold text-white shadow-lg shadow-cyan-500/20">
                  <Download size={18} /> Resume
                </a>
                <a href="#projects" className="btn-secondary rounded-full border border-cyan-400/20 bg-cyan-400/10 px-6 py-3 font-semibold text-cyan-200 backdrop-blur">
                  View Projects
                </a>
                <a href="#contact" className="btn-secondary rounded-full border border-white/10 bg-white/5 px-6 py-3 font-semibold text-slate-100 backdrop-blur">
                  Let&apos;s talk
                </a>
              </div>
            </motion.div>

            <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8 }} className="relative mx-auto w-full max-w-md">
              <div className="absolute inset-0 -z-10 rounded-[2.2rem] bg-gradient-to-br from-cyan-500/25 to-violet-500/25 blur-3xl" />
              <div className="glass-panel relative overflow-hidden rounded-[2rem] border border-white/10 p-3 shadow-2xl shadow-cyan-500/10">
                <div className="rounded-[1.6rem] border border-white/10 bg-slate-950/80 p-3">
                  <div className="mb-3 flex items-center justify-between rounded-2xl border border-white/10 bg-slate-900/70 px-3 py-2">
                    <div>
                      <p className="text-[10px] uppercase tracking-[0.3em] text-cyan-300">Dashboard</p>
                      <p className="text-sm font-semibold text-white">Creative Developer</p>
                    </div>
                    <div className="rounded-full bg-emerald-500/20 px-2 py-1 text-[11px] text-emerald-300">Online</div>
                  </div>
                  <img src={profilePhoto} alt="Tharun K L portrait" className="aspect-square w-full rounded-[1.3rem] object-cover" />
                  <div className="mt-3 grid grid-cols-2 gap-2">
                    <div className="rounded-2xl border border-white/10 bg-slate-900/70 p-3">
                      <p className="text-[10px] uppercase tracking-[0.3em] text-slate-400">Focus</p>
                      <p className="mt-1 text-sm font-semibold text-white">Full-Stack</p>
                    </div>
                    <div className="rounded-2xl border border-white/10 bg-slate-900/70 p-3">
                      <p className="text-[10px] uppercase tracking-[0.3em] text-slate-400">Status</p>
                      <p className="mt-1 text-sm font-semibold text-cyan-300">Open to work</p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </section>
      </header>

      <main className="mx-auto flex max-w-7xl flex-col gap-6 px-4 pb-20 sm:px-6 lg:px-8">
        <motion.section id="about" initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} className="glass-panel rounded-[2rem] border border-white/10 p-8 backdrop-blur-xl">
          <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
            <div>
              <p className="text-sm uppercase tracking-[0.35em] text-cyan-300">About Me</p>
              <h2 className="mt-3 text-3xl font-semibold text-white sm:text-4xl">A developer who combines code, design, and curiosity.</h2>
            </div>
            <div className="space-y-4 text-slate-300">
              <p>
                I&apos;m a Computer Science and Design student with a strong passion for AI, modern web development, and intuitive UI/UX design.
              </p>
              <p>
                My goal is to build products that feel seamless, useful, and impactful while continuously growing as a full-stack developer.
              </p>
              <p>
                I aim to contribute to innovative teams at organizations that value creative engineering and user-centered thinking.
              </p>
            </div>
          </div>
        </motion.section>

        <motion.section id="skills" initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} className="glass-panel rounded-[2rem] border border-white/10 p-8 backdrop-blur-xl">
          <div className="mb-8 flex items-end justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.35em] text-cyan-300">Skills</p>
              <h2 className="mt-3 text-3xl font-semibold text-white">Core tools and technologies</h2>
            </div>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {skills.map((skill) => {
              const Icon = skill.icon
              return (
                <motion.div key={skill.name} whileHover={{ y: -4, scale: 1.01 }} className="rounded-2xl border border-white/10 bg-slate-900/70 p-5">
                  <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-500/20 to-violet-500/20 text-cyan-300">
                    <Icon size={18} />
                  </div>
                  <h3 className="font-semibold text-white">{skill.name}</h3>
                </motion.div>
              )
            })}
          </div>
        </motion.section>

        <motion.section id="projects" initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} className="glass-panel rounded-[2rem] border border-white/10 p-8 backdrop-blur-xl">
          <div className="mb-8 flex items-end justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.35em] text-cyan-300">Projects</p>
              <h2 className="mt-3 text-3xl font-semibold text-white">Selected work that reflects my craft</h2>
            </div>
          </div>
          <div className="grid gap-6 lg:grid-cols-2">
            {projects.map((project) => {
              const Icon = project.icon
              return (
                <motion.article key={project.title} whileHover={{ y: -6, scale: 1.01 }} className="overflow-hidden rounded-[1.5rem] border border-white/10 bg-slate-950/70">
                  <div className={`flex h-44 items-center justify-center bg-gradient-to-br ${project.accent}`}>
                    <div className="rounded-2xl border border-white/20 bg-black/20 p-6 text-white backdrop-blur-sm">
                      <Icon size={30} />
                    </div>
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-semibold text-white">{project.title}</h3>
                    <p className="mt-3 text-sm leading-7 text-slate-400">{project.description}</p>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {project.technologies.map((tech) => (
                        <span key={tech} className="rounded-full border border-cyan-400/20 bg-cyan-400/10 px-3 py-1 text-xs text-cyan-200">{tech}</span>
                      ))}
                    </div>
                    <div className="mt-6 flex flex-wrap gap-3">
                      <a href={project.github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-slate-100">
                        <Globe2 size={16} /> GitHub
                      </a>
                      <a href={project.demo} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-cyan-400/20 bg-cyan-400/10 px-4 py-2 text-sm text-cyan-200">
                        <ArrowRight size={16} /> Live Demo
                      </a>
                    </div>
                  </div>
                </motion.article>
              )
            })}
          </div>
        </motion.section>

        <motion.section id="experience" initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} className="glass-panel rounded-[2rem] border border-white/10 p-8 backdrop-blur-xl">
          <div className="mb-8">
            <p className="text-sm uppercase tracking-[0.35em] text-cyan-300">Experience</p>
            <h2 className="mt-3 text-3xl font-semibold text-white">Growth through internships, service, and learning</h2>
          </div>
          <div className="grid gap-6 lg:grid-cols-3">
            {experience.map((item) => (
              <div key={item.title} className="rounded-2xl border border-white/10 bg-slate-900/70 p-6">
                <h3 className="text-lg font-semibold text-white">{item.title}</h3>
                <ul className="mt-4 space-y-2 text-sm text-slate-400">
                  {item.items.map((entry) => (
                    <li key={entry} className="flex items-start gap-2">
                      <BriefcaseBusiness size={16} className="mt-1 text-cyan-300" />
                      <span>{entry}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </motion.section>

        <motion.section initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} className="glass-panel rounded-[2rem] border border-white/10 p-8 backdrop-blur-xl">
          <div className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr]">
            <div>
              <p className="text-sm uppercase tracking-[0.35em] text-cyan-300">Achievements & Certifications</p>
              <h2 className="mt-3 text-3xl font-semibold text-white">Recognitions that reflect dedication</h2>
            </div>
            <div className="space-y-4">
              {achievements.map((item) => (
                <div key={item} className="flex items-start gap-3 rounded-2xl border border-white/10 bg-slate-900/70 p-4 text-slate-300">
                  <GraduationCap size={18} className="mt-1 text-cyan-300" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>
        </motion.section>

        <motion.section id="contact" initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} className="glass-panel rounded-[2rem] border border-white/10 p-8 backdrop-blur-xl">
          <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
            <div>
              <p className="text-sm uppercase tracking-[0.35em] text-cyan-300">Contact</p>
              <h2 className="mt-3 text-3xl font-semibold text-white">Let&apos;s build something meaningful together.</h2>
              <div className="mt-6 space-y-4 text-slate-300">
                <a href="mailto:tharunkltharun4@gmail.com" className="flex items-center gap-3 hover:text-cyan-300"><Mail size={18} /> tharunkltharun4@gmail.com</a>
                <a href="tel:+917483675306" className="flex items-center gap-3 hover:text-cyan-300"><Mail size={18} /> +91 74836 75306</a>
                <a href="https://www.linkedin.com/in/tharun-k-l" target="_blank" rel="noreferrer" className="flex items-center gap-3 hover:text-cyan-300"><Globe2 size={18} /> LinkedIn</a>
                <a href="https://github.com/tharunkl" target="_blank" rel="noreferrer" className="flex items-center gap-3 hover:text-cyan-300"><Globe2 size={18} /> GitHub</a>
              </div>
            </div>
            <form className="space-y-4 rounded-[1.5rem] border border-white/10 bg-slate-900/70 p-6">
              <input className="w-full rounded-xl border border-white/10 bg-slate-950/70 px-4 py-3 text-sm outline-none ring-0" placeholder="Your name" />
              <input className="w-full rounded-xl border border-white/10 bg-slate-950/70 px-4 py-3 text-sm outline-none ring-0" placeholder="Your email" />
              <textarea className="min-h-32 w-full rounded-xl border border-white/10 bg-slate-950/70 px-4 py-3 text-sm outline-none ring-0" placeholder="Tell me about your idea" />
              <button type="submit" className="rounded-full bg-gradient-to-r from-cyan-500 to-violet-500 px-5 py-3 font-semibold text-white">Send Message</button>
            </form>
          </div>
        </motion.section>
      </main>

      <footer className="border-t border-white/10 px-4 py-8 text-center text-sm text-slate-400 sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 sm:flex-row">
          <p>© 2026 Tharun K L. Designed for impact and crafted with care.</p>
          <div className="flex gap-4">
            <a href="https://github.com/tharunkl" target="_blank" rel="noreferrer" className="hover:text-cyan-300"><Globe2 size={18} /></a>
            <a href="https://www.linkedin.com/in/tharun-k-l" target="_blank" rel="noreferrer" className="hover:text-cyan-300"><Globe2 size={18} /></a>
            <a href="mailto:tharunkltharun4@gmail.com" className="hover:text-cyan-300"><Mail size={18} /></a>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App
