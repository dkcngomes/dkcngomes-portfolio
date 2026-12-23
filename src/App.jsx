import Spotlight from "./Spotlight";
import React, { useState } from "react";
import {
  Linkedin,
  Code,
  Server,
  Cloud,
  User,
  Award,
  Github,
  ExternalLink,
  MapPin,
  Mail,
  Shield,
  Database,
  Layers,
  Menu,
  X,
} from "lucide-react";

const Portfolio = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [openExperiences, setOpenExperiences] = useState(() => new Set([0, 1]));
  const skills = [
    {
      name: "AI Engineering",
      icon: <Layers className="w-6 h-6" />,
      details:
        "Python based development on Multi-agent workflows, tool calling, RAG and vector databases, context engineering, prompt engineering",
    },
    {
      name: "Cloud Computing & AWS",
      icon: <Cloud className="w-6 h-6" />,
      details:
        "AWS Certified Solutions Architect; EC2, S3, Lambda, VPC, IAM, CloudWatch, Secrets Manager, Terraform",
    },
    {
      name: "DevOps & CI/CD",
      icon: <Server className="w-6 h-6" />,
      details:
        "Git, GitLab CI/CD, Docker, Jenkins, Terraform, release management, AWS environments",
    },
    {
      name: "Full Stack Development",
      icon: <Code className="w-6 h-6" />,
      details:
        "C#, JavaScript, TypeScript, SQL, HTML5, CSS3, React, Next.js, Node.js, Vite, Python, .NET Core",
    },
    {
      name: "System Architecture",
      icon: <Layers className="w-6 h-6" />,
      details:
        "Microservices, RESTful APIs, CQRS, Clean Architecture, high-concurrency systems, legacy modernization",
    },
    {
      name: "Databases",
      icon: <Database className="w-6 h-6" />,
      details: "MySQL, Microsoft SQL Server",
    },
    {
      name: "Team Leadership",
      icon: <Shield className="w-6 h-6" />,
      details:
        "Team leadership, architecture design, Agile project management, mentoring, conflict resolution",
    },
  ];

  const experience = [
    {
      role: "Tech Lead",
      company: "Autoavans Technology (Sweden)",
      period: "July 2025 – Present",
      items: [
        "Led a cross-functional team of 6 engineers building a high-traffic financial transaction platform processing 1M+ daily requests",
        "Owned release management and architecture provisioning with automated GitLab CI/CD pipelines and targeted AWS environments",
        "Migrated the frontend build architecture to Vite, improving hot reload speed by 60%",
        "Built fault-tolerant APIs with Polly retry and circuit-breaker patterns to meet 99.9% uptime SLAs",
        "Architected a monolith-to-microservices migration on AWS, reducing system latency by 10%",
      ],
    },
    {
      role: "Associate Tech Lead",
      company: "The Gifted Company (Sweden)",
      period: "June 2024 – July 2025",
      items: [
        "Developed production React and Next.js (TypeScript) applications for a high-volume gift card redemption platform",
        "Improved data loading times by 30% with Next.js server-side rendering",
        "Partnered with product managers on technical roadmaps and weekly effort estimates",
        "Integrated Google Tags and Analytics dashboards to evaluate user behavior",
        "Balanced feature delivery with technical debt management; communicated system risks and trade-offs to product and executive teams",
      ],
    },
    {
      role: "Associate Tech Lead",
      company: "Autoavans Technology (Sweden)",
      period: "July 2022 – June 2024",
      items: [
        "Led a legacy jQuery-to-React migration, reducing regression bugs by 10% through automated testing",
        "Managed end-to-end releases through CI/CD pipelines backed by AWS CloudWatch, S3, and Secrets Manager",
        "Mentored junior developers on clean code, SOLID design, and modern JavaScript practices",
      ],
    },
    {
      role: "Senior Software Engineer",
      company: "Mazarin (Sweden)",
      period: "September 2019 – May 2022",
      items: [
        "Migrated legacy C# systems to a React and .NET Core stack, reducing bugs by 10% with automated test coverage",
        "Facilitated Agile sprints, poker-planning estimates, and feature prioritization",
      ],
    },
    {
      role: "Software Engineer",
      company: "Mazarin (Sweden)",
      period: "August 2017 – August 2019",
      items: [
        "Served as an offshore technical consultant for Total Merchant Services (USA)",
        "Worked with product teams to define engineering specifications and track quarterly delivery milestones",
      ],
    },
    {
      role: "Associate Software Engineer",
      company: "Mazarin (Sweden)",
      period: "September 2016 – September 2017",
      items: [
        "Built payment processing features for a platform handling $12B+ in annual transaction volume across 500K+ merchants",
        "Developed customer management, inventory, and corporate SSO systems using ASP.NET MVC and C#",
      ],
    },
    {
      role: "Trainee Software Engineer",
      company: "Mazarin (Sweden)",
      period: "September 2011 – September 2016",
      items: [
        "Maintained a part-time software internship while completing a full-time bachelor's engineering degree",
        "Built and verified full-stack web applications with C# .NET and Microsoft SQL Server",
      ],
    },
  ];
  const projects = [
    {
      name: "AgriVibe v0.3.1",
      description:
        "An OpenAI-powered, multi-agent farm advisory proof of concept for Sri Lankan farmers. It combines MCP tools, retrieval-augmented generation, and a vector database to provide context-aware guidance.",
      tags: ["Multi Agentic Workflows", "MCP", "RAG" , "Vector DB" , "Context & Prompt Engineering", "Ai Harness" , "Agent Evaluation"],
      liveUrl: "https://agrivibe.onrender.com/",
      repoUrl: "https://github.com/dkcngomes/agrivibe",
    },
    {
      name: "Frame to Facts (NewsVision AI)",
      description:
        "An AI journalism tool that transforms any uploaded image into a professional, fact-based newspaper article. OpenAI vision analyzes people, objects, scenes, and context, then drafts a headline, lead, and body with strict anti-hallucination guardrails — supporting editing, history, and PDF/Word/Markdown export.",
      tags: ["React", "TypeScript", "OpenAI Vision", "TanStack", "Supabase"],
      liveUrl: "https://frame-to-facts.lovable.app",
      repoUrl: "https://github.com/dkcngomes/ai-frame-to-facts",
    },
    {
      name: "AI News",
      description:
        "A zero-dependency AI news aggregator that scrapes TechCrunch, The Verge, VentureBeat, Wired, and Hacker News every hour via GitHub Actions, then serves a fast static card-grid site with search and source filtering — fully automated and $0/month.",
      tags: ["Python", "GitHub Actions", "RSS", "GitHub Pages"],
      liveUrl: "https://dkcngomes.github.io/ai-news/",
      repoUrl: "https://github.com/dkcngomes/ai-news",
    },
    {
      name: "Climate Survival",
      description:
        "A climate-adaptive advisory platform that detects El Niño / La Niña, drought, flood, and heatwave signals, then recommends what to stock up on and which crops to plant before weather shifts. Features Google Gemini LLM re-ranking, interactive charts, a downloadable PDF survival report, live Sri Lanka market prices, and 5-language support.",
      tags: ["Next.js 16", ".NET 9", "Gemini AI", "Recharts", "i18n"],
      liveUrl: "https://climate-survival.netlify.app/",
      repoUrl: "https://github.com/dkcngomes/ai-climate-survival",
    },
/*     {
      name: "Secure Chat Room",
      description:
        'A real-time chat platform with JWT-authenticated public ("General") and private DM rooms, image sharing, and an AI-agent-driven security layer that tracks sessions and emails an IP/GPS transcript on logout. Built with ASP.NET Core, SignalR, and a React + TypeScript frontend.',
      tags: [".NET 9", "SignalR", "React", "TypeScript", "AI Agent"],
      liveUrl: "https://kamare.netlify.app/chat",
      repoUrl: "https://github.com/dkcngomes/full-stack-chat-app",
    }, */
    {
      name: "AI Creative Writing Canvas",
      description:
        "A generative-AI writing studio that helps you brainstorm, draft, and refine creative pieces on an interactive canvas. Built as a cloud-native web app and deployed on Google Cloud Run.",
      tags: ["AI", "Generative AI", "Cloud Run", "Web App"],
      liveUrl:
        "https://ais-pre-s5ba7w73xz23xubplr6yen-923915641458.asia-southeast1.run.app/",
      repoUrl: null,
    },
  ];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 selection:bg-indigo-200">
      {/* Navigation */}
      <Spotlight />
      <nav className="fixed top-0 w-full z-50 bg-white/85 backdrop-blur-md border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <span className="text-xl font-bold bg-gradient-to-r from-indigo-700 to-indigo-500 bg-clip-text text-transparent">
            Nipuna Gomes
          </span>
          <div className="hidden sm:flex items-center gap-3 md:gap-6 text-xs md:text-sm font-medium">
            <a
              href="#about"
              className="hover:text-indigo-700 transition-colors"
            >
              About
            </a>
            <a
              href="#experience"
              className="hover:text-indigo-700 transition-colors"
            >
              Experience
            </a>
            <a
              href="#projects"
              className="hover:text-indigo-700 transition-colors"
            >
              Projects
            </a>
            <a
              href="#education"
              className="hover:text-indigo-700 transition-colors"
            >
              Credentials
            </a>
            <a
              href="#contact"
              className="rounded-lg bg-indigo-50 px-3 py-2 text-indigo-700 hover:bg-indigo-100 transition-colors"
            >
              Contact
            </a>
          </div>
          <button
            type="button"
            className="sm:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg text-slate-700 hover:bg-indigo-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-indigo-600"
            aria-label={isMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setIsMenuOpen((open) => !open)}
          >
            {isMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
        {isMenuOpen && (
          <div id="mobile-navigation" className="sm:hidden border-t border-slate-200 bg-white px-4 py-3 shadow-lg">
            <div className="max-w-6xl mx-auto flex flex-col text-sm font-medium">
              {[
                ["About", "#about"],
                ["Experience", "#experience"],
                ["Projects", "#projects"],
                ["Credentials", "#education"],
                ["Contact", "#contact"],
              ].map(([label, href]) => (
                <a
                  key={href}
                  href={href}
                  onClick={() => setIsMenuOpen(false)}
                  className="rounded-lg px-3 py-3 text-slate-700 hover:bg-indigo-50 hover:text-indigo-700"
                >
                  {label}
                </a>
              ))}
            </div>
          </div>
        )}
      </nav>

      {/* Editorial Hero */}
      <section className="hero-section pt-28 md:pt-36 pb-14 md:pb-20 px-6">
        <div className="max-w-6xl mx-auto grid md:grid-cols-[1.15fr_0.85fr] gap-12 lg:gap-20 items-center">
          <div className="order-2 md:order-1">
            <p className="text-[0.65rem] sm:text-xs uppercase tracking-[0.16em] sm:tracking-[0.28em] text-indigo-700 mb-5">Tech Lead · Full Stack · AI Engineering</p>
            <h1 className="text-4xl sm:text-5xl md:text-7xl font-extrabold tracking-tight mb-6">
              Nipuna Gomes<span className="text-indigo-700">.</span>
            </h1>
            <p className="text-slate-700 text-lg md:text-xl mb-8 max-w-2xl leading-relaxed">
              AWS Certified Solutions Architect and results-driven Tech Lead with 15+ years of experience building high-performance fintech and e-commerce platforms with .NET, NEXT.js, React, and AWS. I lead engineering teams, modernize legacy systems, and build multi-agent AI business solutions.
            </p>
            <div className="flex flex-wrap items-center gap-3 mb-7">
              <a href="#projects" className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-indigo-600 text-white font-semibold hover:bg-indigo-700 transition-colors">
                Explore projects <ExternalLink className="w-4 h-4" />
              </a>
              <a href="documents/cv_nipuna_c_gomes.pdf" target="_blank" rel="noreferrer" className="inline-flex items-center justify-center px-5 py-3 rounded-xl border border-slate-300 bg-white text-slate-800 font-semibold hover:border-indigo-400/60 transition-colors">
                View CV
              </a>
              <a href="#contact" className="inline-flex items-center justify-center px-5 py-3 rounded-xl text-slate-600 hover:text-indigo-700 transition-colors">
                Get in touch
              </a>
            </div>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-slate-600">
              <span className="inline-flex items-center gap-2"><MapPin className="w-4 h-4 text-indigo-700" /> Colombo, Sri Lanka</span>
              <span className="w-1 h-1 rounded-full bg-slate-700" aria-hidden="true" />
              <span>Open to remote opportunities</span>
            </div>
          </div>

          <div className="order-1 md:order-2 flex justify-center md:justify-end">
            <div className="hero-photo relative w-64 h-64 md:w-80 md:h-80 lg:w-[22rem] lg:h-[22rem]">
              <div className="absolute -inset-3 rounded-[2rem] border border-indigo-400/20 rotate-6" aria-hidden="true" />
              <div className="absolute -inset-1 rounded-[2rem] bg-gradient-to-br from-indigo-500/50 via-blue-500/10 to-emerald-400/30 blur-sm" aria-hidden="true" />
              <img src="images/new_dp_2026.png" alt="Nipuna Gomes, Tech Lead and full stack developer" className="relative w-full h-full object-cover rounded-[2rem] border border-slate-300 shadow-2xl" />
              <div className="absolute -bottom-16 left-0 sm:-left-5 md:-left-8 max-w-[calc(100vw-3rem)] rounded-2xl border border-slate-300 bg-white/95 px-4 py-3 shadow-xl">
                <p className="text-xs uppercase tracking-widest text-slate-600">Building with</p>
                <p className="text-xs sm:text-sm font-semibold text-slate-900 mt-1">.NET · Python · NEXT.js · React · AWS · AI</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Career proof points */}
{/*       <section className="px-6 pb-16 md:pb-20">
        <div className="max-w-6xl mx-auto grid grid-cols-2 lg:grid-cols-4 border-y border-slate-200 divide-x divide-slate-800/80">
          {[
            ["15+", "years in software"],
            ["1M+", "daily requests"],
            ["10%", "latency reduction"],
            ["6", "engineers led"],
          ].map(([value, label]) => (
            <div key={label} className="px-4 py-6 md:px-8 md:py-8">
              <p className="text-3xl md:text-4xl font-bold tracking-tight text-slate-900">{value}</p>
              <p className="text-xs md:text-sm text-slate-600 mt-2">{label}</p>
            </div>
          ))}
        </div>
      </section> */}
      {/* About & Skills Section — CV-targeted */}
      <section id="about" className="py-20 bg-indigo-50/70">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex flex-col md:flex-row gap-12">
            <div className="flex-1">
              <h2 className="text-3xl font-bold mb-6 flex items-center gap-3">
                <User className="text-indigo-600" /> About Me
              </h2>
              <p className="text-slate-600 leading-relaxed mb-4">
                <strong className="text-slate-800">Nipuna C. Gomes</strong> is a
                results-driven{" "}
                <strong className="text-slate-800">Tech Lead</strong> with 15+
                years of experience architecting and scaling high-performance
                fintech and e-commerce platforms using{" "}
                <strong className="text-slate-800">.NET, NEXT.js, React, and AWS</strong>
                . He is an{" "}
                <strong className="text-slate-800">
                  AWS Certified Solutions Architect
                </strong>
                with a proven track record of leading cross-functional
                engineering teams, modernizing monolithic legacy applications
                into resilient microservices architectures, and managing
                platforms processing over 1M+ daily requests.
              </p>
              <p className="text-slate-600 leading-relaxed mb-4">
                Based in{" "}
                <strong className="text-slate-800">Colombo, Sri Lanka</strong>,
                Nipuna holds a{" "}
                <strong className="text-slate-800">
                  BEng (Hons) in Software Engineering
                </strong>{" "}
                from the{" "}
                <strong className="text-slate-800">
                  University of Westminster, UK
                </strong>
                . He is open to remote roles as a{" "}
                <strong className="text-slate-800">
                  Tech Lead , Senior Full Stack Developer (.NET + NEXT.js + React ) , (Python + AI)  or Forward Deployment Engineer              
                </strong>
                .
              </p>
              <p className="text-slate-600 leading-relaxed mb-6">
                Key strengths: Team Leadership, Architecture Design, Performance
                Optimization, Agile Project Management, Technical Mentoring,
                Conflict Resolution. Languages: English (Fluent), Sinhala
                (Native).
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {skills.map((skill, i) => (
                  <div
                    key={i}
                    className="p-4 bg-white rounded-xl border border-slate-200 hover:border-slate-300 transition-colors"
                  >
                    <div className="text-indigo-600 mb-2">{skill.icon}</div>
                    <h4 className="font-bold mb-1 text-sm">{skill.name}</h4>
                    <p className="text-xs text-slate-600 leading-tight">
                      {skill.details}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Projects */}
      <section id="projects" className="py-24 bg-white/70 scroll-mt-20">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-5 mb-12">
            <div>
              <p className="text-xs uppercase tracking-[0.25em] text-indigo-700 mb-3">Selected work</p>
              <h2 className="text-3xl md:text-4xl font-bold">Projects with a purpose</h2>
            </div>
            <p className="text-slate-600 max-w-xl leading-relaxed">
              A mix of AI experiments and practical tools, built across web, cloud, and data systems.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {projects.map((project, i) => (
              <article
                key={project.name}
                className={`project-card group flex flex-col min-h-[330px] p-6 rounded-2xl border border-slate-200 bg-white hover:border-indigo-500/50 transition-all duration-300 ${i === 0 ? "sm:col-span-2 lg:col-span-2" : ""}`}
              >
                <div className="flex items-center justify-between mb-8">
                  <span className="text-xs font-mono tracking-widest text-slate-600">PROJECT {String(i + 1).padStart(2, "0")}</span>
                  <span className="w-10 h-10 rounded-xl grid place-items-center bg-indigo-50 text-indigo-700 group-hover:bg-indigo-100 transition-colors">
                    <Code className="w-5 h-5" />
                  </span>
                </div>
                <h3 className="text-xl md:text-2xl font-bold text-slate-900 group-hover:text-indigo-700 transition-colors mb-3">{project.name}</h3>
                <p className="text-sm text-slate-600 leading-relaxed mb-6 flex-1">{project.description}</p>
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tags.map((tag) => <span key={tag} className="skill-pill">{tag}</span>)}
                </div>
                <div className="flex items-center gap-5 pt-4 border-t border-slate-200">
                  <a href={project.liveUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-sm font-semibold text-indigo-700 hover:text-indigo-700 transition-colors">
                    View project <ExternalLink className="w-4 h-4" />
                  </a>
                  {project.repoUrl && (
                    <a href={project.repoUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-slate-800 transition-colors">
                      <Github className="w-4 h-4" /> Source
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Career Timeline */}
      <section id="experience" className="py-24 scroll-mt-20">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid lg:grid-cols-[0.8fr_1.2fr] gap-12 lg:gap-20">
            <div className="lg:sticky lg:top-28 lg:self-start">
              <p className="text-xs uppercase tracking-[0.25em] text-indigo-700 mb-3">Career journey</p>
              <h2 className="text-3xl md:text-4xl font-bold mb-5">Experience</h2>
              <p className="text-slate-600 leading-relaxed mb-7">
                15+ years of building software and growing into technical leadership across fintech and e-commerce teams.
              </p>
              <a href="documents/cv_nipuna_c_gomes.pdf" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-sm font-semibold text-indigo-700 hover:text-indigo-700 transition-colors">
                Full career history <ExternalLink className="w-4 h-4" />
              </a>
            </div>

            <div className="space-y-4">
              {experience.map((exp, i) => (
                <details key={`${exp.role}-${exp.period}`} open={openExperiences.has(i)} className="experience-card group rounded-2xl border border-slate-200 bg-indigo-50/70 p-5 md:p-6 hover:border-indigo-500/30 transition-colors">
                  <summary
                    aria-expanded={openExperiences.has(i)}
                    onClick={(event) => {
                      event.preventDefault();
                      setOpenExperiences((current) => {
                        const next = new Set(current);
                        if (next.has(i)) next.delete(i);
                        else next.add(i);
                        return next;
                      });
                    }}
                    className="list-none cursor-pointer flex flex-col md:flex-row md:items-start md:justify-between gap-2"
                  >
                    <div>
                      <h3 className="text-lg font-bold text-slate-900">{exp.role}</h3>
                      <p className="text-sm text-indigo-700 mt-1">{exp.company}</p>
                    </div>
                    <span className="text-xs text-slate-600 md:text-right md:pt-1">{exp.period} <span className="text-indigo-700 ml-1">{openExperiences.has(i) ? "Close" : "View"}</span></span>
                  </summary>
                  <ul className="space-y-2 mt-4 border-t border-slate-200 pt-4">
                    {exp.items.map((item) => (
                      <li key={item} className="flex gap-3 text-sm text-slate-600 leading-relaxed">
                        <span className="text-indigo-700 mt-0.5" aria-hidden="true">&rarr;</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>
      {/* Education & Certifications */}
      <section id="education" className="py-20">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-2xl sm:text-3xl font-bold mb-10 flex flex-wrap items-center gap-3">
            <Award className="text-amber-400" /> Education & Certifications
          </h2>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-indigo-50/70 border border-slate-200 rounded-xl p-6">
              <h3 className="text-lg font-bold text-slate-900 mb-2">
                Education
              </h3>
              <p className="text-indigo-700 font-medium">
                BEng (Hons) in Software Engineering
              </p>
              <p className="text-slate-600 text-sm mb-1">
                University of Westminster, United Kingdom
              </p>
              <p className="text-slate-600 text-xs">
                September 2010 – September 2015 · Second Class Honours: First
                Division
              </p>
            </div>

            <div className="bg-indigo-50/70 border border-slate-200 rounded-xl p-6">
              <h3 className="text-lg font-bold text-slate-900 mb-2">
                Certifications
              </h3>
              <p className="text-amber-400 font-medium">
                AWS Certified Solutions Architect – Associate
              </p>
              <p className="text-slate-600 text-sm mb-1">SAA-C03</p>
              <a
                href="https://www.credly.com/badges/01da665b-bcfd-49d1-afc7-421f91ba30cc"
                target="_blank"
                rel="noreferrer"
                className="text-indigo-700 text-sm hover:text-indigo-700 flex items-center gap-1"
              >
                <ExternalLink className="w-3 h-3" /> View Credly Badge
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-6 bg-indigo-50/70">
        <div className="max-w-3xl mx-auto text-center">
          {/* <h2 className="text-4xl font-bold mb-2">Get in touch</h2> */}
          <p className="text-slate-600 mb-8">
            <MapPin className="inline w-4 h-4 text-indigo-700" /> Colombo, Sri
            Lanka (UTC+5:30)
          </p>

          {/* Direct Contact Links */}
          <div className="flex flex-col sm:flex-row justify-center gap-4 mb-10">
            <a
              href="https://www.linkedin.com/in/nipuna-gomes/"
              target="_blank"
              rel="noreferrer"
              className="flex items-center justify-center gap-3 text-slate-700 hover:text-indigo-700 transition-colors bg-white px-6 py-4 rounded-xl border border-slate-200 hover:border-indigo-500/50 group"
            >
              <Linkedin className="w-5 h-5 text-indigo-600 group-hover:scale-110 transition-transform" />
              <span className="font-medium">Connect on LinkedIn</span>
            </a>

            <a
              href="mailto:dkcnipunagomes@gmail.com"
              className="flex items-center justify-center gap-3 text-slate-700 hover:text-indigo-700 transition-colors bg-white px-6 py-4 rounded-xl border border-slate-200 hover:border-indigo-500/50 group"
            >
              <Mail className="w-5 h-5 text-indigo-600 group-hover:scale-110 transition-transform" />
              <span className="font-medium break-all">dkcnipunagomes@gmail.com</span>
            </a>

            <a
              href="https://github.com/dkcngomes"
              target="_blank"
              rel="noreferrer"
              className="flex items-center justify-center gap-3 text-slate-700 hover:text-indigo-700 transition-colors bg-white px-6 py-4 rounded-xl border border-slate-200 hover:border-indigo-500/50 group"
            >
              <Github className="w-5 h-5 text-indigo-600 group-hover:scale-110 transition-transform" />
              <span className="font-medium">GitHub</span>
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="px-6 py-10 border-t border-slate-200 text-center text-slate-600 text-sm">
        <p className="mb-1">
          © Nipuna C. Gomes. AWS Certified Tech Lead
          · React & .NET Full Stack Developer · Colombo, Sri Lanka
        </p>
        <p className="text-xs text-slate-600">
          Built with React & Tailwind CSS. Available for remote opportunities
          worldwide.
        </p>
        <p className="text-xs text-slate-600 mt-1">Last updated: December 23, 2026</p>
      </footer>
    </div>
  );
};

export default Portfolio;
