import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState, type FormEvent } from "react";
import {
  ArrowRight,
  ArrowUp,
  Cpu,
  Code2,
  GraduationCap,
  Mail,
  Github,
  Linkedin,
  Phone,
  Sparkles,
  Brain,
  Database,
  Network,
  Rocket,
  Moon,
  Sun,
  Download,
  MessageSquare,
  Briefcase,
  Target,
  Lightbulb,
  Users,
  Layers,
  ChevronDown,
} from "lucide-react";
import karanPhoto from "@/assets/karan.png.asset.json";
import emailjs from "@emailjs/browser";

const EMAILJS_SERVICE_ID = "service_5f1ijrg";
const EMAILJS_TEMPLATE_ID = "template_qmw75il";
const EMAILJS_PUBLIC_KEY = "aLHIFcA8DtUkT1qxV";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Karan Kumar Bhakat — AI/ML Student & Future Software Engineer" },
      { name: "description", content: "Portfolio of Karan Kumar Bhakat, B.Tech CSE (AI & ML) student passionate about programming, AI, and continuous learning." },
      { property: "og:title", content: "Karan Kumar Bhakat — Portfolio" },
      { property: "og:description", content: "B.Tech CSE (AI & ML) student building skills in programming, AI, and software development." },
    ],
  }),
  component: Portfolio,
});

const NAV = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "education", label: "Education" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "roadmap", label: "Roadmap" },
  { id: "contact", label: "Contact" },
];

const TYPED_WORDS = [
  "AI & ML Student",
  "Future Software Engineer",
  "Programming Enthusiast",
  "Lifelong Learner",
];

function useTypewriter(words: string[], speed = 90, pause = 1400) {
  const [text, setText] = useState("");
  const [i, setI] = useState(0);
  const [del, setDel] = useState(false);
  useEffect(() => {
    const word = words[i % words.length];
    const t = setTimeout(
      () => {
        if (!del) {
          setText(word.slice(0, text.length + 1));
          if (text.length + 1 === word.length) setTimeout(() => setDel(true), pause);
        } else {
          setText(word.slice(0, text.length - 1));
          if (text.length - 1 === 0) {
            setDel(false);
            setI((v) => v + 1);
          }
        }
      },
      del ? speed / 2 : speed,
    );
    return () => clearTimeout(t);
  }, [text, del, i, words, speed, pause]);
  return text;
}

function useReveal() {
  const ref = useRef<HTMLDivElement>(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => e.isIntersecting && setSeen(true),
      { threshold: 0.15 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return { ref, seen };
}

function Reveal({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  const { ref, seen } = useReveal();
  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`transition-all duration-700 ease-out ${seen ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}
    >
      {children}
    </div>
  );
}

function Counter({ to, suffix = "" }: { to: number; suffix?: string }) {
  const { ref, seen } = useReveal();
  const [val, setVal] = useState(0);
  useEffect(() => {
    if (!seen) return;
    const start = performance.now();
    const dur = 1400;
    let raf = 0;
    const step = (t: number) => {
      const p = Math.min((t - start) / dur, 1);
      setVal(Math.floor(p * to));
      if (p < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [seen, to]);
  return (
    <span ref={ref as never}>
      {val}
      {suffix}
    </span>
  );
}

function Portfolio() {
  const typed = useTypewriter(TYPED_WORDS);
  const [dark, setDark] = useState(true);
  const [active, setActive] = useState("home");
  const [progress, setProgress] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const [showTop, setShowTop] = useState(false);
  const [sending, setSending] = useState(false);
  const [sendStatus, setSendStatus] = useState<null | "success" | "error">(null);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
  }, [dark]);

  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement;
      const p = (h.scrollTop / (h.scrollHeight - h.clientHeight)) * 100;
      setProgress(p);
      setShowTop(h.scrollTop > 600);
      let current = "home";
      for (const s of NAV) {
        const el = document.getElementById(s.id);
        if (el && el.getBoundingClientRect().top <= 120) current = s.id;
      }
      setActive(current);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const f = new FormData(form);
    setSending(true);
    setSendStatus(null);
    try {
      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        {
          from_name: String(f.get("name") || ""),
          from_email: String(f.get("email") || ""),
          subject: String(f.get("subject") || "Hello Karan"),
          message: String(f.get("message") || ""),
        },
        { publicKey: EMAILJS_PUBLIC_KEY },
      );
      setSendStatus("success");
      form.reset();
    } catch (err) {
      console.error("EmailJS error", err);
      setSendStatus("error");
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-background text-foreground">
      {/* Scroll progress */}
      <div className="fixed left-0 top-0 z-50 h-0.5 w-full bg-transparent">
        <div
          className="h-full bg-gradient-to-r from-neon-purple to-neon-cyan transition-[width] duration-150"
          style={{ width: `${progress}%` }}
        />
      </div>

      {/* Nav */}
      <header className="fixed inset-x-0 top-2 z-40 px-4">
        <nav className="glass-card mx-auto flex max-w-6xl items-center justify-between rounded-2xl px-4 py-3 sm:px-6">
          <a href="#home" className="flex items-center gap-2 font-display font-bold">
            <span className="grid h-8 w-8 place-items-center rounded-lg bg-gradient-to-br from-neon-purple to-neon-cyan text-white">
              K
            </span>
            <span className="hidden sm:inline">Karan.dev</span>
          </a>
          <ul className="hidden items-center gap-1 md:flex">
            {NAV.map((n) => (
              <li key={n.id}>
                <a
                  href={`#${n.id}`}
                  className={`rounded-full px-3 py-1.5 text-sm transition-colors ${active === n.id ? "bg-primary/15 text-primary" : "text-muted-foreground hover:text-foreground"}`}
                >
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="flex items-center gap-2">
            <button
              aria-label="Toggle theme"
              onClick={() => setDark((v) => !v)}
              className="grid h-9 w-9 place-items-center rounded-full border border-border hover:border-primary hover:text-primary"
            >
              {dark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>
            <button
              aria-label="Menu"
              onClick={() => setMenuOpen((v) => !v)}
              className="grid h-9 w-9 place-items-center rounded-full border border-border md:hidden"
            >
              <div className="space-y-1">
                <span className="block h-0.5 w-4 bg-current" />
                <span className="block h-0.5 w-4 bg-current" />
              </div>
            </button>
          </div>
        </nav>
        {menuOpen && (
          <div className="glass-card mx-auto mt-2 max-w-6xl rounded-2xl p-2 md:hidden">
            {NAV.map((n) => (
              <a
                key={n.id}
                href={`#${n.id}`}
                onClick={() => setMenuOpen(false)}
                className="block rounded-xl px-4 py-2 text-sm hover:bg-primary/10"
              >
                {n.label}
              </a>
            ))}
          </div>
        )}
      </header>

      {/* HERO */}
      <section
        id="home"
        className="relative flex min-h-screen items-center justify-center px-4 pt-28"
        style={{ backgroundImage: "var(--gradient-hero)" }}
      >
        {/* Blobs */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="animate-blob absolute -left-20 top-32 h-72 w-72 rounded-full bg-neon-purple/30 blur-3xl" />
          <div className="animate-blob absolute right-0 top-80 h-80 w-80 rounded-full bg-neon-cyan/25 blur-3xl" style={{ animationDelay: "-4s" }} />
          <div className="animate-blob absolute bottom-10 left-1/3 h-64 w-64 rounded-full bg-neon-purple/20 blur-3xl" style={{ animationDelay: "-8s" }} />
        </div>

        <div className="relative mx-auto grid w-full max-w-6xl items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]">
          <Reveal>
            <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-glass-border bg-glass px-3 py-1 text-xs font-medium uppercase tracking-widest text-muted-foreground">
              <span className="h-1.5 w-1.5 rounded-full bg-neon-cyan" /> Hello, world
            </p>
            <h1 className="font-display text-5xl font-bold leading-[0.95] sm:text-6xl lg:text-7xl">
              I'm <span className="text-gradient">Karan Kumar</span>
              <br /> Bhakat
            </h1>
            <p className="mt-5 font-display text-xl text-muted-foreground sm:text-2xl">
              <span className="text-foreground">{typed}</span>
              <span className="animate-caret ml-1 inline-block h-6 w-0.5 translate-y-1 bg-neon-cyan" />
            </p>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground">
              B.Tech CSE student specializing in Artificial Intelligence & Machine Learning at
              RVS College of Engineering and Technology, Jamshedpur. Exploring software
              development, AI/ML, and modern tech — one project at a time.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#contact"
                className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-neon-purple to-neon-cyan px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-neon-purple/30 transition hover:scale-[1.03]"
              >
                <MessageSquare className="h-4 w-4" /> Contact Me
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </a>
              <a
                href="#"
                className="inline-flex items-center gap-2 rounded-full border border-border bg-card/40 px-6 py-3 text-sm font-semibold backdrop-blur hover:border-primary hover:text-primary"
              >
                <Download className="h-4 w-4" /> Download Resume
              </a>
            </div>
          </Reveal>

          <Reveal delay={150}>
            <div className="relative mx-auto aspect-square w-72 sm:w-80 lg:w-96">
              <div className="animate-spin-slow absolute inset-0 rounded-full border-2 border-dashed border-neon-purple/40" />
              <div className="absolute inset-3 rounded-full bg-gradient-to-br from-neon-purple to-neon-cyan p-1 glow-purple">
                <div className="animate-float h-full w-full overflow-hidden rounded-full bg-background">
                  <img
                    src={karanPhoto.url}
                    alt="Karan Kumar Bhakat"
                    width={896}
                    height={1024}
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>
              <div className="glass-card absolute -bottom-2 -left-2 rounded-2xl px-3 py-2 text-xs">
                <div className="flex items-center gap-2">
                  <Brain className="h-4 w-4 text-neon-purple" />
                  <span className="font-semibold">AI & ML</span>
                </div>
              </div>
              <div className="glass-card absolute -right-2 top-6 rounded-2xl px-3 py-2 text-xs">
                <div className="flex items-center gap-2">
                  <Code2 className="h-4 w-4 text-neon-cyan" />
                  <span className="font-semibold">B.Tech CSE</span>
                </div>
              </div>
            </div>
          </Reveal>
        </div>

        <a
          href="#about"
          aria-label="Scroll down"
          className="absolute bottom-6 left-1/2 -translate-x-1/2 text-muted-foreground hover:text-primary"
        >
          <ChevronDown className="h-6 w-6 animate-bounce" />
        </a>
      </section>

      {/* ABOUT */}
      <Section id="about" eyebrow="About" title="The mind behind the code">
        <div className="grid gap-10 lg:grid-cols-[1.2fr_1fr]">
          <Reveal>
            <p className="text-lg leading-relaxed text-muted-foreground">
              I'm a Computer Science engineering student with a deep specialization in
              Artificial Intelligence and Machine Learning. My approach is simple:
              <span className="text-foreground"> stay curious, build constantly, and learn out loud.</span>{" "}
              I enjoy exploring different corners of technology — from low-level programming
              in C/C++ to high-level AI systems — and turning that curiosity into projects
              that solve real-world problems.
            </p>
            <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
              I'm actively seeking internships and collaborative opportunities to grow,
              contribute, and apply what I learn beyond the classroom.
            </p>
            <div className="mt-8 flex flex-wrap gap-2">
              {["Growth mindset", "Builder", "Team player", "Problem solver", "Lifelong learner"].map(
                (t) => (
                  <span
                    key={t}
                    className="rounded-full border border-glass-border bg-glass px-3 py-1 text-xs font-medium"
                  >
                    {t}
                  </span>
                ),
              )}
            </div>
          </Reveal>

          <div className="grid grid-cols-2 gap-4">
            {[
              { icon: Briefcase, label: "Current Internships", value: 1, suffix: "+", color: "text-neon-purple" },
              { icon: Code2, label: "Languages Learning", value: 5, suffix: "+", color: "text-neon-cyan" },
              { icon: Rocket, label: "Future Projects", value: 10, suffix: "+", color: "text-neon-purple" },
              { icon: Layers, label: "Tech to Explore", value: 12, suffix: "+", color: "text-neon-cyan" },
            ].map((s, i) => (
              <Reveal key={s.label} delay={i * 80}>
                <div className="glass-card group h-full rounded-2xl p-5 transition hover:-translate-y-1 hover:glow-purple">
                  <s.icon className={`h-6 w-6 ${s.color}`} />
                  <div className="mt-4 font-display text-3xl font-bold">
                    <Counter to={s.value} suffix={s.suffix} />
                  </div>
                  <div className="mt-1 text-xs uppercase tracking-wider text-muted-foreground">
                    {s.label}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </Section>

      {/* EDUCATION */}
      <Section id="education" eyebrow="Education" title="Academic journey">
        <div className="relative mx-auto max-w-3xl pl-6 sm:pl-10">
          <div className="absolute left-2 top-0 h-full w-px bg-gradient-to-b from-neon-purple via-neon-cyan to-transparent sm:left-4" />
          {[
            {
              title: "Bachelor of Technology — Computer Science Engineering",
              spec: "Specialization in Artificial Intelligence & Machine Learning",
              place: "RVS College of Engineering and Technology, Jamshedpur",
              status: "Currently Pursuing",
              icon: GraduationCap,
            },
          ].map((e, i) => (
            <Reveal key={i} delay={i * 100}>
              <div className="relative pb-12">
                <span className="absolute -left-[18px] top-1 grid h-9 w-9 place-items-center rounded-full bg-gradient-to-br from-neon-purple to-neon-cyan text-white glow-purple sm:-left-[26px]">
                  <e.icon className="h-4 w-4" />
                </span>
                <div className="glass-card rounded-2xl p-6">
                  <span className="inline-flex items-center gap-1 rounded-full bg-neon-cyan/15 px-2 py-0.5 text-xs font-semibold text-neon-cyan">
                    <Sparkles className="h-3 w-3" /> {e.status}
                  </span>
                  <h3 className="mt-3 font-display text-xl font-bold">{e.title}</h3>
                  <p className="mt-1 text-sm text-primary">{e.spec}</p>
                  <p className="mt-2 text-sm text-muted-foreground">{e.place}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* SKILLS */}
      <Section id="skills" eyebrow="Currently Learning" title="Skills in progress">
        <div className="grid gap-8 lg:grid-cols-2">
          <Reveal>
            <h3 className="mb-4 font-display text-lg font-semibold text-muted-foreground">
              Programming Languages
            </h3>
            <div className="space-y-4">
              {[
                { name: "C", pct: 70 },
                { name: "C++", pct: 65 },
                { name: "Java", pct: 55 },
                { name: "Python", pct: 75 },
                { name: "JavaScript", pct: 50 },
              ].map((s, i) => (
                <Reveal key={s.name} delay={i * 60}>
                  <div className="glass-card rounded-xl p-4">
                    <div className="mb-2 flex items-center justify-between text-sm">
                      <span className="font-semibold">{s.name}</span>
                      <span className="text-xs text-muted-foreground">Learning Journey</span>
                    </div>
                    <div className="h-2 overflow-hidden rounded-full bg-muted">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-neon-purple to-neon-cyan transition-all duration-1000"
                        style={{ width: `${s.pct}%` }}
                      />
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </Reveal>

          <Reveal delay={100}>
            <h3 className="mb-4 font-display text-lg font-semibold text-muted-foreground">
              Additional Learning Areas
            </h3>
            <div className="grid grid-cols-2 gap-3">
              {[
                { name: "Artificial Intelligence", icon: Brain },
                { name: "Machine Learning", icon: Cpu },
                { name: "Problem Solving", icon: Target },
                { name: "Data Structures", icon: Database },
                { name: "Software Development", icon: Code2 },
                { name: "Algorithms", icon: Network },
              ].map((s, i) => (
                <Reveal key={s.name} delay={i * 50}>
                  <div className="glass-card group flex h-full flex-col items-start gap-2 rounded-xl p-4 transition hover:-translate-y-1 hover:glow-cyan">
                    <span className="grid h-9 w-9 place-items-center rounded-lg bg-primary/10 text-primary group-hover:bg-gradient-to-br group-hover:from-neon-purple group-hover:to-neon-cyan group-hover:text-white">
                      <s.icon className="h-4 w-4" />
                    </span>
                    <span className="text-sm font-semibold">{s.name}</span>
                  </div>
                </Reveal>
              ))}
            </div>
          </Reveal>
        </div>
      </Section>

      {/* EXPERIENCE */}
      <Section id="experience" eyebrow="Experience" title="Internships & learning">
        <Reveal>
          <div className="glass-card mx-auto max-w-3xl rounded-2xl p-8">
            <div className="flex items-start gap-4">
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-neon-purple to-neon-cyan text-white">
                <Briefcase className="h-5 w-5" />
              </span>
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="font-display text-xl font-bold">Fresher</h3>
                  <span className="rounded-full bg-neon-cyan/15 px-2 py-0.5 text-xs font-semibold text-neon-cyan">
                    Open to opportunities
                  </span>
                </div>
                <p className="mt-2 text-muted-foreground">
                  Currently pursuing internships while gaining practical industry exposure
                  and continuously improving my programming, development, and problem-solving
                  skills. Every line of code, every bug fixed, every concept learned — counts.
                </p>
              </div>
            </div>
          </div>
        </Reveal>
      </Section>

      {/* PROJECTS */}
      <Section
        id="projects"
        eyebrow="Projects"
        title="Coming soon"
        subtitle="No major projects yet — I'll add them here as I build through my learning journey."
      >
        <div className="grid gap-6 md:grid-cols-3">
          {[
            { title: "Upcoming AI Project", icon: Brain, hint: "Machine Learning · Python" },
            { title: "Future Web Project", icon: Code2, hint: "React · Full Stack" },
            { title: "DSA Playground", icon: Network, hint: "C++ · Algorithms" },
          ].map((p, i) => (
            <Reveal key={p.title} delay={i * 100}>
              <div className="glass-card group relative overflow-hidden rounded-2xl p-6 transition hover:-translate-y-2 hover:glow-purple">
                <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-gradient-to-br from-neon-purple/40 to-neon-cyan/40 blur-2xl transition group-hover:scale-150" />
                <span className="relative inline-flex items-center gap-1 rounded-full bg-primary/15 px-2 py-0.5 text-xs font-semibold text-primary">
                  Coming Soon
                </span>
                <p.icon className="relative mt-6 h-10 w-10 text-neon-cyan" />
                <h3 className="relative mt-4 font-display text-lg font-bold">{p.title}</h3>
                <p className="relative mt-1 text-sm text-muted-foreground">{p.hint}</p>
                <div className="relative mt-6 inline-flex items-center gap-1 text-sm text-primary opacity-0 transition group-hover:opacity-100">
                  View when ready <ArrowRight className="h-4 w-4" />
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* LOOKING FOR */}
      <Section id="looking" eyebrow="Career Goals" title="What I'm looking for">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {[
            { icon: Briefcase, title: "Internship Opportunities", desc: "Hands-on industry experience to apply and grow skills." },
            { icon: Lightbulb, title: "Learning Opportunities", desc: "Workshops, mentorship and structured programs." },
            { icon: Github, title: "Open Source", desc: "Contributing to communities and real-world codebases." },
            { icon: Users, title: "Collaborative Projects", desc: "Teaming up with builders to ship great things." },
            { icon: Rocket, title: "Skill Development", desc: "Deep work on programming, AI, and system design." },
            { icon: Target, title: "Real Problems", desc: "Tech that solves something meaningful." },
          ].map((c, i) => (
            <Reveal key={c.title} delay={i * 60}>
              <div className="glass-card group h-full rounded-2xl p-6 transition hover:-translate-y-1 hover:border-primary">
                <span className="inline-grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-neon-purple/20 to-neon-cyan/20 text-primary group-hover:from-neon-purple group-hover:to-neon-cyan group-hover:text-white">
                  <c.icon className="h-5 w-5" />
                </span>
                <h3 className="mt-4 font-display text-lg font-bold">{c.title}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{c.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* ROADMAP */}
      <Section id="roadmap" eyebrow="Learning Journey" title="The roadmap ahead">
        <div className="grid gap-8 lg:grid-cols-2">
          <Reveal>
            <div className="glass-card rounded-2xl p-6">
              <div className="mb-4 flex items-center gap-2">
                <span className="h-2 w-2 animate-pulse rounded-full bg-neon-cyan" />
                <h3 className="font-display text-lg font-bold">Currently Learning</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {["C", "C++", "Java", "Python", "JavaScript"].map((t) => (
                  <span
                    key={t}
                    className="rounded-full border border-neon-cyan/40 bg-neon-cyan/10 px-3 py-1 text-sm font-medium text-neon-cyan"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>
          <Reveal delay={120}>
            <div className="glass-card rounded-2xl p-6">
              <div className="mb-4 flex items-center gap-2">
                <Rocket className="h-4 w-4 text-neon-purple" />
                <h3 className="font-display text-lg font-bold">Next Goals</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {[
                  "React",
                  "Node.js",
                  "SQL",
                  "Git & GitHub",
                  "DSA",
                  "Artificial Intelligence",
                  "Machine Learning",
                  "Cloud Computing",
                  "Full Stack",
                ].map((t) => (
                  <span
                    key={t}
                    className="rounded-full border border-neon-purple/40 bg-neon-purple/10 px-3 py-1 text-sm font-medium text-neon-purple"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </Section>

      {/* CONTACT */}
      <Section id="contact" eyebrow="Contact" title="Let's build something together">
        <div className="grid gap-8 lg:grid-cols-[1fr_1.2fr]">
          <Reveal>
            <div className="space-y-3">
              {[
                { icon: Mail, label: "Email", value: "kbhakat48@gmail.com", href: "mailto:kbhakat48@gmail.com" },
                { icon: Github, label: "GitHub", value: "github.com/kbhakat48-hue", href: "https://github.com/kbhakat48-hue" },
                { icon: Linkedin, label: "LinkedIn", value: "linkedin.com/in/", href: "https://www.linkedin.com/in/" },
                { icon: Phone, label: "Phone", value: "+91 91426 33354", href: "tel:+919142633354" },
              ].map((c) => (
                <a
                  key={c.label}
                  href={c.href}
                  className="glass-card group flex items-center gap-4 rounded-2xl p-4 transition hover:-translate-y-0.5 hover:border-primary"
                >
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-neon-purple to-neon-cyan text-white">
                    <c.icon className="h-5 w-5" />
                  </span>
                  <div className="min-w-0">
                    <div className="text-xs uppercase tracking-wider text-muted-foreground">
                      {c.label}
                    </div>
                    <div className="truncate font-semibold">{c.value}</div>
                  </div>
                  <ArrowRight className="ml-auto h-4 w-4 opacity-0 transition group-hover:translate-x-1 group-hover:opacity-100" />
                </a>
              ))}
            </div>
          </Reveal>

          <Reveal delay={120}>
            <form
              onSubmit={onSubmit}
              className="glass-card grid gap-4 rounded-2xl p-6"
            >
              <div className="grid gap-4 sm:grid-cols-2">
                <Field name="name" label="Your name" placeholder="Jane Doe" required />
                <Field name="email" label="Email" type="email" placeholder="jane@example.com" required />
              </div>
              <Field name="subject" label="Subject" placeholder="Internship opportunity" />
              <div>
                <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  Message
                </label>
                <textarea
                  name="message"
                  required
                  rows={5}
                  placeholder="Tell me about your project or opportunity…"
                  className="w-full resize-none rounded-xl border border-border bg-background/50 px-4 py-3 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/30"
                />
              </div>
              <button
                type="submit"
                disabled={sending}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-neon-purple to-neon-cyan px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-neon-purple/30 transition hover:scale-[1.02] disabled:cursor-not-allowed disabled:opacity-60"
              >
                {sending ? "Sending…" : "Send Message"} <ArrowRight className="h-4 w-4" />
              </button>
              {sendStatus === "success" && (
                <p className="text-sm font-medium text-emerald-500">
                  Thanks! Your message has been sent.
                </p>
              )}
              {sendStatus === "error" && (
                <p className="text-sm font-medium text-red-500">
                  Something went wrong. Please try again or email me directly.
                </p>
              )}
            </form>
          </Reveal>
        </div>
      </Section>

      {/* FOOTER */}
      <footer className="border-t border-border/60 px-4 py-10">
        <div className="mx-auto grid max-w-6xl gap-6 sm:grid-cols-[1fr_auto] sm:items-center">
          <div>
            <div className="font-display text-lg font-bold">
              <span className="text-gradient">Karan Kumar Bhakat</span>
            </div>
            <p className="mt-1 text-sm text-muted-foreground">
              Designed & Developed by Karan Kumar Bhakat · © {new Date().getFullYear()}
            </p>
          </div>
          <div className="flex items-center gap-2">
            {[
              { Icon: Github, href: "https://github.com/kbhakat48-hue", label: "GitHub" },
              { Icon: Linkedin, href: "https://www.linkedin.com/in/", label: "LinkedIn" },
              { Icon: Mail, href: "mailto:kbhakat48@gmail.com", label: "Email" },
            ].map((social, i) => (
              <a
                key={i}
                href={social.href}
                aria-label={social.label}
                className="grid h-10 w-10 place-items-center rounded-full border border-border transition hover:-translate-y-0.5 hover:border-primary hover:text-primary"
              >
                <social.Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>
      </footer>

      {/* Back to top */}
      <button
        aria-label="Back to top"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        className={`fixed bottom-6 right-6 z-40 grid h-11 w-11 place-items-center rounded-full bg-gradient-to-br from-neon-purple to-neon-cyan text-white shadow-lg shadow-neon-purple/40 transition ${showTop ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0"}`}
      >
        <ArrowUp className="h-5 w-5" />
      </button>
    </div>
  );
}

function Section({
  id,
  eyebrow,
  title,
  subtitle,
  children,
}: {
  id: string;
  eyebrow: string;
  title: string;
  subtitle?: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="relative px-4 py-24 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <div className="mb-12 text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-primary">
              {eyebrow}
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold sm:text-4xl lg:text-5xl">
              {title}
            </h2>
            {subtitle && (
              <p className="mx-auto mt-3 max-w-2xl text-muted-foreground">{subtitle}</p>
            )}
          </div>
        </Reveal>
        {children}
      </div>
    </section>
  );
}

function Field({
  name,
  label,
  type = "text",
  placeholder,
  required,
}: {
  name: string;
  label: string;
  type?: string;
  placeholder?: string;
  required?: boolean;
}) {
  return (
    <div>
      <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-muted-foreground">
        {label}
      </label>
      <input
        name={name}
        type={type}
        required={required}
        placeholder={placeholder}
        className="w-full rounded-xl border border-border bg-background/50 px-4 py-3 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/30"
      />
    </div>
  );
}
