
"use client";

import CustomCursor from "@/components/CustomCursor";
import ScrollProgress from "@/components/ScrollProgress";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowDown,
  ArrowUpRight,
  Code2,
  Command,
  Mail,
  Sparkles,
  Terminal,
  Zap,
} from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const projects = [
  {
    number: "01",
    name: "Scholyx",
    category: "FULL-STACK · SOCIAL IMPACT",
    description:
      "A scholarship discovery platform designed to help students explore opportunities and track their applications.",
    stack: ["Django", "React", "REST API"],
    color: "lime",
    href: "https://github.com/Totarniveditha",
  },
  {
    number: "02",
    name: "AI Career",
    category: "AI · CAREER TECHNOLOGY",
    description:
      "An AI-powered career platform that extracts skills from resumes and helps users understand their career readiness.",
    stack: ["Python", "Django REST", "Hugging Face"],
    color: "purple",
    href: "https://github.com/Totarniveditha",
  },
  {
    number: "03",
    name: "Core Web",
    category: "OPEN SOURCE · WEB DEVELOPMENT",
    description:
      "Contributing reusable interface components and improving the developer experience of a community web platform.",
    stack: ["Next.js", "TypeScript", "Tailwind"],
    color: "blue",
    href: "https://github.com/Totarniveditha",
  },
];

const skills = [
  "C",
  "C++",
  "Python",
  "JavaScript",
  "React",
  "Next.js",
  "Django",
  "REST APIs",
  "Git",
  "GitHub",
  "SQL",
  "AI / ML",
];

const terminalResponses: Record<string, string> = {
  help: "Available commands: about, skills, projects, contact, clear",
  about: "CSE student. Developer. Curious about how things work.",
  skills: "C · C++ · Python · React · Django · Next.js · AI",
  projects: "Scholyx / AI Career / Core Web",
  contact: "Let's build something meaningful together.",
};

export default function Home() {
  const root = useRef<HTMLDivElement>(null);
  const [command, setCommand] = useState("");
  const [output, setOutput] = useState(
    "Welcome to nivvii.exe\nType 'help' to explore."
  );
  const [activeSkill, setActiveSkill] = useState("Explore a skill ↗");

  useEffect(() => {
    const ctx = gsap.context(() => {
      const intro = gsap.timeline();

      intro
        .from(".hero-name", {
          y: 20,
          opacity: 0,
          duration: 0.7,
          ease: "power3.out",
        })
        .from(
          ".hero-kicker",
          {
            y: 20,
            opacity: 0,
            duration: 0.7,
            ease: "power3.out",
          },
          "-=0.35"
        )
        .from(
          ".hero-line",
          {
            yPercent: 110,
            opacity: 0,
            duration: 1,
            stagger: 0.13,
            ease: "power4.out",
          },
          "-=0.25"
        )
        .from(
          ".hero-bottom",
          {
            opacity: 0,
            y: 20,
            duration: 0.7,
          },
          "-=0.3"
        );

      gsap.to(".hero-orbit", {
        rotation: 360,
        duration: 30,
        repeat: -1,
        ease: "none",
      });

      gsap.to(".hero-float", {
        y: -14,
        duration: 2.4,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });

      gsap.utils.toArray<HTMLElement>(".reveal").forEach((element) => {
        gsap.from(element, {
          y: 45,
          opacity: 0,
          duration: 0.9,
          ease: "power3.out",
          scrollTrigger: {
            trigger: element,
            start: "top 88%",
            once: true,
          },
        });
      });

      gsap.utils.toArray<HTMLElement>(".project-row").forEach((element) => {
        gsap.from(element, {
          x: -30,
          opacity: 0,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: {
            trigger: element,
            start: "top 90%",
            once: true,
          },
        });
      });
    }, root);

    return () => ctx.revert();
  }, []);

  function runCommand(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const input = command.trim().toLowerCase();

    if (!input) return;

    if (input === "clear") {
      setOutput("");
    } else {
      setOutput(
        `> ${input}\n${terminalResponses[input] ?? "Command not found. Type 'help'."}`
      );
    }

    setCommand("");
  }

  return (
    <>
      <ScrollProgress />
      <CustomCursor />

      <main ref={root} className="portfolio-shell">
        {/* NAVIGATION */}
        <nav className="nav-bar">
          <a href="#top" className="brand-mark">
            N<span>.</span>
          </a>

          <div className="nav-links">
            <a href="#work">WORK</a>
            <a href="#about">ABOUT</a>
            <a href="#contact">CONTACT</a>
          </div>

          <a href="#contact" className="nav-status">
            <span className="status-dot" />
            OPEN TO OPPORTUNITIES
          </a>
        </nav>

        {/* HERO */}
        <section id="top" className="hero-section">
          <div className="hero-grid-bg" />

          <div className="hero-content">
            <p className="hero-name">NIVEDITHA TOTAR</p>

            <p className="hero-kicker">
              <span className="lime-text">✳</span>
              <span>CREATIVE DEVELOPER</span>
              <span className="hero-kicker-line" />
              <span>BASED IN INDIA</span>
            </p>

            <h1 className="hero-title">
              <span className="title-mask">
                <span className="hero-line">BUILDING</span>
              </span>

              <span className="title-mask">
                <span className="hero-line">
                  <span className="outline-text">DIGITAL</span>
                </span>
              </span>

              <span className="title-mask last-title-line">
                <span className="hero-line">
                  <span className="lime-text">WORLDS.</span>
                  <span className="title-star">✳</span>
                </span>
              </span>
            </h1>

            <div className="hero-bottom">
              <div className="hero-description-block">
                <p className="hero-description">
                  I turn ideas into interactive experiences.
                  <br />
                  Currently exploring the intersection of
                  <br />
                  <span className="lime-text">AI, code & creativity.</span>
                </p>

                <div className="hero-action-links">
                  <a href="#work" className="circle-link">
                    <span>
                      EXPLORE
                      <br />
                      MY WORK
                    </span>
                    <ArrowDown size={18} />
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="hero-art" aria-hidden="true">
            <div className="hero-orbit orbit-one" />
            <div className="hero-orbit orbit-two" />
            <div className="hero-orbit orbit-three" />

            <div className="hero-core hero-float">
              <span>N</span>
            </div>

            <div className="orbit-label label-one">CREATIVITY</div>
            <div className="orbit-label label-two">LOGIC</div>
            <div className="orbit-label label-three">CURIOSITY</div>

            <Sparkles className="hero-spark" size={22} />
          </div>

          <div className="hero-index">
            <span>PORTFOLIO / 2026</span>
            <span>SCROLL TO EXPLORE ↓</span>
          </div>
        </section>

        {/* MARQUEE */}
        <div className="marquee-band">
          <div className="marquee-track">
            {Array.from({ length: 4 }).map((_, index) => (
              <span key={index}>
                CODE WITH PURPOSE <b>✳</b> DESIGN WITH CURIOSITY <b>✳</b>
              </span>
            ))}
          </div>
        </div>

        {/* WORK */}
        <section id="work" className="work-section section-pad">
          <div className="section-heading reveal">
            <div>
              <p className="eyebrow">01 / SELECTED WORK</p>
              <h2>
                THINGS I’VE
                <br />
                <span className="outline-text">BROUGHT TO LIFE.</span>
              </h2>
            </div>

            <p className="section-side-note">
              A few experiments, collaborations
              <br />
              and projects in progress.
            </p>
          </div>

          <div className="project-list">
            {projects.map((project) => (
              <a
                href={project.href}
                target="_blank"
                rel="noreferrer"
                className={`project-row project-${project.color}`}
                key={project.number}
              >
                <span className="project-number">{project.number}</span>

                <div className="project-main">
                  <p className="project-category">{project.category}</p>
                  <h3>{project.name}</h3>
                  <p className="project-description">{project.description}</p>

                  <div className="project-tags">
                    {project.stack.map((item) => (
                      <span key={item}>{item}</span>
                    ))}
                  </div>
                </div>

                <div className="project-visual">
                  <div className="project-visual-inner">
                    {project.number === "01" && (
                      <>
                        <div className="visual-window">
                          <div className="window-dots">● ● ●</div>
                          <div className="visual-lines">
                            <span />
                            <span />
                            <span />
                          </div>
                          <div className="visual-chip">SCHOLARSHIPS</div>
                        </div>

                        <div className="visual-orb" />
                      </>
                    )}

                    {project.number === "02" && (
                      <>
                        <div className="ai-circle">
                          <span>AI</span>
                        </div>

                        <div className="ai-node node-a">SKILLS</div>
                        <div className="ai-node node-b">RESUME</div>
                        <div className="ai-node node-c">CAREER</div>
                      </>
                    )}

                    {project.number === "03" && (
                      <>
                        <div className="code-symbol">
                          <Code2 size={60} strokeWidth={1.2} />
                        </div>

                        <div className="code-caption">OPEN SOURCE</div>
                      </>
                    )}
                  </div>
                </div>

                <span className="project-arrow">
                  <ArrowUpRight size={24} />
                </span>
              </a>
            ))}
          </div>

          <p className="work-footnote">
            * Some projects are actively evolving. More experiments coming soon.
          </p>
        </section>

        {/* ABOUT */}
        <section id="about" className="about-section section-pad">
          <div className="about-top reveal">
            <p className="eyebrow">02 / A LITTLE ABOUT ME</p>

            <div className="about-stamp">
              <span>CURIOUS</span>
              <span>BY</span>
              <span>DEFAULT</span>
            </div>
          </div>

          <div className="about-content reveal">
            <h2>
              I LIKE MAKING
              <br />
              <span className="lime-text">COMPLICATED</span>
              <br />
              THINGS FEEL
              <br />
              <span className="outline-text">SIMPLE.</span>
            </h2>

            <div className="about-copy">
              <p>
                I’m a computer science student who enjoys building things that
                solve real problems — from full-stack applications to AI-powered
                ideas.
              </p>

              <p>
                I’m learning by building, contributing to open source, and
                turning every “what if?” into a new project.
              </p>

              <div className="about-signature">
                <span>ALWAYS LEARNING</span>
                <Sparkles size={16} />
              </div>
            </div>
          </div>

          <div className="about-bottom">
            <span>THINK → BUILD → BREAK → LEARN</span>
            <span>REPEAT FOREVER ↻</span>
          </div>
        </section>

        {/* SKILLS */}
        <section className="skills-section section-pad">
          <div className="section-heading reveal">
            <div>
              <p className="eyebrow">03 / MY TOOLKIT</p>
              <h2>
                TOOLS OF
                <br />
                <span className="outline-text">THE TRADE.</span>
              </h2>
            </div>

            <p className="section-side-note">
              The things I use to turn
              <br />
              caffeine into code.
            </p>
          </div>

          <div className="skills-layout reveal">
            <div className="skills-cloud">
              {skills.map((skill, index) => (
                <button
                  key={skill}
                  className={`skill-pill ${
                    index % 3 === 0 ? "skill-lime" : ""
                  }`}
                  onMouseEnter={() => setActiveSkill(skill)}
                  onFocus={() => setActiveSkill(skill)}
                  onClick={() => setActiveSkill(skill)}
                >
                  {skill}
                  <span>↗</span>
                </button>
              ))}
            </div>

            <div className="skill-note">
              <span className="skill-note-label">CURRENTLY EXPLORING</span>
              <div className="skill-note-value">{activeSkill}</div>

              <p>
                Learning never really stops. These tools are part of my journey,
                and I’m always adding something new.
              </p>
            </div>
          </div>
        </section>

        {/* TERMINAL */}
        <section className="terminal-section section-pad">
          <div className="terminal-intro reveal">
            <p className="eyebrow">04 / A LITTLE INTERACTION</p>

            <h2>
              GET TO KNOW
              <br />
              <span className="lime-text">THE DEVELOPER.</span>
            </h2>

            <p className="terminal-subtitle">
              Curious? Type a command below.
            </p>
          </div>

          <div className="terminal-window reveal">
            <div className="terminal-header">
              <div className="terminal-dots">
                <span />
                <span />
                <span />
              </div>

              <span className="terminal-title">
                <Terminal size={14} /> nivvii.exe
              </span>

              <Command size={16} />
            </div>

            <div className="terminal-body">
              <pre>{output}</pre>

              <form onSubmit={runCommand} className="terminal-form">
                <span className="terminal-prompt">visitor@nivvii:~$</span>

                <input
                  value={command}
                  onChange={(event) => setCommand(event.target.value)}
                  placeholder="type a command..."
                  aria-label="Terminal command"
                />

                <button type="submit" aria-label="Run command">
                  <ArrowUpRight size={18} />
                </button>
              </form>

              <p className="terminal-hint">
                TRY: help / about / skills / projects / contact / clear
              </p>
            </div>
          </div>
        </section>

        {/* CONTACT */}
        <section id="contact" className="contact-section section-pad">
          <div className="contact-top reveal">
            <p className="eyebrow">05 / YOUR TURN</p>
            <Zap size={24} className="lime-text" />
          </div>

          <div className="contact-title reveal">
            <h2>
              HAVE AN
              <br />
              <span className="outline-text">IDEA?</span>
              <br />
              LET’S BUILD
              <br />
              <span className="lime-text">IT.</span>
            </h2>
          </div>

          <div className="contact-bottom reveal">
            <p>
              Have a project, opportunity, or just
              <br />
              want to talk about technology?
              <br />
              My inbox is open.
            </p>

            <a
              href="mailto:nivedithatotar@gmail.com"
              className="contact-button"
            >
              SAY HELLO <ArrowUpRight size={20} />
            </a>
          </div>
        </section>

        {/* FOOTER */}
        <footer className="footer">
          <a href="#top" className="footer-brand">
            N<span>.</span>
          </a>

          <p>DESIGNED WITH CURIOSITY. BUILT WITH CODE.</p>

          <div className="footer-links">
            <a
              href="https://github.com/Totarniveditha"
              target="_blank"
              rel="noreferrer"
            >
              GH
            </a>

            <a
              href="https://www.linkedin.com/in/niveditha-totar-4072b1398"
              target="_blank"
              rel="noreferrer"
            >
              in
            </a>

            <a href="mailto:nivedithatotar@gmail.com">
              <Mail size={18} />
            </a>
          </div>

          <span className="footer-year">© 2026</span>
        </footer>
      </main>
    </>
  );
}
