import Image from "next/image";
import { ArrowDownRight, ArrowUpRight, MoveUpRight } from "lucide-react";
import Contact from "./contact";
import Experience from "./experience";
import Proyect from "./projects";

const NAME = "Christian Duarte Rojas";
const LOCATION = "Bogotá, Colombia";
const PHONE_NUMBER = "573002853566";
const WHATSAPP_MESSAGE = encodeURIComponent(
  "Hola Christian, vi tu portafolio y me gustaría conversar contigo."
);
const WHATSAPP_URL = `https://api.whatsapp.com/send/?phone=${PHONE_NUMBER}&text=${WHATSAPP_MESSAGE}`;

const projects = [
  {
    id: 1,
    tone: "lime" as const,
    name: "MedProcedures",
    context: "Fundación Cardio Infantil · 2025",
    description:
      "App clínica para registrar procedimientos, con despliegue on-premise en Docker.",
    impact: "50 %",
    impactLabel: "menos tiempo en la gestión diaria de cirugías",
    technologies: ["Thymeleaf", "Spring Boot", "MySQL", "Docker", "On-premise"],
    links: [
      {
        label: "Ver demostración",
        url: "https://www.youtube.com/watch?v=4lHCgaHd9Qs",
      },
    ],
  },
  {
    id: 2,
    tone: "violet" as const,
    name: "Cenizas del Pasado",
    context: "Escuela Colombiana de Ingeniería Julio Garavito · 2024",
    description:
      "RPG web sobre conciencia ambiental, con salas multijugador en tiempo real.",
    technologies: [
      "Angular",
      "Spring Boot",
      "Express.js",
      "MongoDB",
      "Sockets",
      "Azure",
    ],
    links: [
      {
        label: "Ver demostración",
        url: "https://www.youtube.com/watch?v=tqIWOVZXyY8",
      },
    ],
  },
  {
    id: 3,
    tone: "night" as const,
    name: "Análisis de sentimiento en reseñas",
    context: "IA · Big Data · Aplicación web",
    description:
      "Análisis de reseñas con interfaz en React, API en Flask y MongoDB.",
    technologies: ["Flask", "React", "MongoDB", "IA y Big Data"],
    links: [
      {
        label: "Ver demostración",
        url: "https://www.youtube.com/watch?v=rJPe5Ea8vxM",
      },
      { label: "Backend", url: "https://github.com/Medina95/ReviewBack" },
      { label: "Frontend", url: "https://github.com/Medina95/Proyecto-front" },
    ],
  },
];

const experiences = [
  {
    id: 1,
    current: true,
    company: "Bord",
    role: "Full Stack Developer",
    period: "2026",
    description:
      "Construyo productos web con React y NestJS: interfaces, APIs REST y microservicios.",
    technologies: ["React", "NestJS", "APIs REST", "Microservicios"],
  },
  {
    id: 2,
    company: "BenditaEss",
    role: "Technical Developer",
    period: "2025",
    description:
      "Desarrollo e integraciones en Salesforce; cobertura de pruebas superior al 75 %.",
    technologies: ["Salesforce", "Apex", "LWC", "REST / SOAP", "Data Cloud"],
  },
  {
    id: 3,
    company: "InproExt",
    role: "Junior Software Developer Full Stack",
    period: "2025",
    description:
      "Módulos de datos y analítica con IA para una plataforma de gestión del desempeño.",
    technologies: ["Python", "Vue", "PostgreSQL", "IA"],
  },
];

const currentStack = ["React", "NestJS", "TypeScript", "Node.js", "REST APIs"];

const stackLayers = [
  {
    id: "01",
    label: "UI / FRONTEND",
    title: "React",
    detail: "TypeScript",
    tone: "lime",
  },
  {
    id: "02",
    label: "SERVER / BACKEND",
    title: "NestJS",
    detail: "Node.js · Microservicios",
    tone: "violet",
  },
  {
    id: "03",
    label: "CONNECT / API",
    title: "REST APIs",
    detail: "Integraciones",
    tone: "night",
  },
];

const additionalStack = [
  "Angular",
  "Vue",
  "Spring Boot",
  "Python",
  "PostgreSQL",
  "MongoDB",
  "Azure",
  "Docker",
  "Salesforce",
];

export default function Page() {
  return (
    <main id="home" className="min-h-screen">
      <header className="site-header sticky top-0 z-20">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-5 px-5 py-4 sm:px-8">
          <a
            href="#home"
            className="wordmark"
            aria-label="Christian Duarte Rojas — inicio"
          >
            CDR<span>.</span>
          </a>
          <nav aria-label="Navegación principal" className="site-nav">
            <a href="#projects">Proyectos</a>
            <a href="#experience">Trayectoria</a>
            <a href="#stack">Stack</a>
            <a href="#contact" className="nav-contact">
              Hablemos <MoveUpRight aria-hidden="true" size={14} />
            </a>
          </nav>
        </div>
      </header>

      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <section className="hero-section grid gap-10 py-12 sm:py-16 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-14">
          <div className="hero-copy">
            <p className="hero-kicker eyebrow">
              <span className="status-dot" />
              CHRISTIAN DUARTE <span>/</span> FULL STACK DEVELOPER
            </p>
            <h1 className="display-title mt-7 max-w-3xl">
              De React
              <br />
              a <span>producción.</span>
            </h1>
            <p className="hero-intro mt-6 max-w-xl">
              Creo productos web con <strong>React, NestJS y TypeScript.</strong>
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-4">
              <a href="#projects" className="action-link action-link-primary">
                Ver proyectos
                <ArrowDownRight aria-hidden="true" size={17} />
              </a>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="action-link action-link-secondary"
              >
                Hablemos
                <ArrowUpRight aria-hidden="true" size={16} />
              </a>
            </div>
            <div className="hero-meta">
              <span>{LOCATION}</span>
              <span>Construyo de interfaz a API</span>
            </div>
          </div>

          <div className="hero-art">
            <figure className="hero-portrait">
              <Image
                src="/christian-duarte.jpeg"
                alt={`Retrato de ${NAME}`}
                width={280}
                height={360}
                className="portrait-image"
                loading="eager"
              />
              <figcaption>CHRISTIAN DUARTE · BOGOTÁ</figcaption>
            </figure>
            <div className="hero-sticker hero-sticker-top" aria-hidden="true">
              {"{ }"} <span>FULL STACK</span>
            </div>
            <div className="hero-sticker hero-sticker-bottom">
              <span>IDEA → INTERFAZ → API</span>
              <ArrowDownRight aria-hidden="true" size={17} />
            </div>
            <span className="hero-art-index" aria-hidden="true">01 / 04</span>
          </div>
        </section>

        <div className="stack-marquee" aria-label="Stack principal">
          <p className="sr-only">{currentStack.join(", ")}</p>
          <div className="marquee-track" aria-hidden="true">
            {[0, 1].map((copy) => (
              <div className="marquee-group" key={copy}>
                {currentStack.map((technology) => (
                  <span className="marquee-word" key={technology}>
                    {technology}<i aria-hidden="true">✳</i>
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>

        <section id="projects" className="content-section">
          <div className="section-heading">
            <div>
              <p className="section-index">01 / Selección</p>
              <h2 className="section-title">Hecho para usarse.</h2>
            </div>
            <p className="section-intro">Interfaces, servicios y producto.</p>
          </div>
          <div className="project-grid">
            {projects.map(({ id, ...project }) => (
              <Proyect
                key={id}
                {...project}
                number={id}
                featured={id === 1}
              />
            ))}
          </div>
        </section>

        <section id="experience" className="content-section">
          <div className="section-heading">
            <div>
              <p className="section-index">02 / Career.log</p>
              <h2 className="section-title">Mi ruta a producción.</h2>
            </div>
            <p className="section-intro">Commits que se convirtieron en producto.</p>
          </div>
          <div className="experience-log">
            <div className="experience-log-header">
              <div className="log-window-dots" aria-hidden="true">
                <span />
                <span />
                <span />
              </div>
              <span>~/christian/career.log</span>
              <span>3 ENTRIES</span>
            </div>
            <div className="experience-list">
              {experiences.map(({ id, ...experience }) => (
                <Experience key={id} index={id} {...experience} />
              ))}
            </div>
            <div className="experience-log-footer">
              <span>END OF LOG</span>
              <span>HEAD → FULL STACK DEVELOPER</span>
            </div>
          </div>
        </section>

        <section id="stack" className="content-section stack-section">
          <div className="section-heading stack-section-heading">
            <div>
              <p className="section-index">03 / Stack</p>
              <h2 className="section-title">Mi stack, por capas.</h2>
            </div>
            <div className="study-card">
              <div className="study-card-header">
                <span>FORMACIÓN / EN CURSO</span>
                <span className="study-card-signal" aria-hidden="true" />
              </div>
              <h3>Estudiante de maestría</h3>
              <p>Escuela Colombiana de Ingeniería Julio Garavito</p>
              <span className="study-degree">Ingeniería de Sistemas · 2025</span>
            </div>
          </div>

          <div className="stack-map">
            <div className="stack-map-header">
              <span>CHRISTIAN_STACK.MAP</span>
              <span><i aria-hidden="true" /> STACK ACTUAL</span>
            </div>
            <div className="stack-flow">
              {stackLayers.map((layer) => (
                <article
                  className={`stack-layer stack-layer-${layer.tone}`}
                  key={layer.id}
                >
                  <div className="stack-layer-header">
                    <span>{layer.id} / {layer.label}</span>
                    <span className="stack-layer-mark" aria-hidden="true">↗</span>
                  </div>
                  <h3>{layer.title}</h3>
                  <p>{layer.detail}</p>
                </article>
              ))}
            </div>
            <div className="stack-map-footer">
              <span>FRONTEND → BACKEND → INTEGRACIONES</span>
              <span>FULL STACK / 2026</span>
            </div>
          </div>

          <div className="stack-secondary">
            <span className="eyebrow">TAMBIÉN HE USADO</span>
            <div className="stack-pills">
              {additionalStack.map((technology) => (
                <span className="stack-pill" key={technology}>
                  {technology}
                </span>
              ))}
            </div>
          </div>
          <div className="language-line">
            Español nativo <span>/</span> Inglés B2 <span>/</span> Francés A2
          </div>
        </section>

        <section id="contact" className="contact-section">
          <div>
            <p className="section-index">04 / Siguiente paso</p>
            <h2 className="contact-title">
              ¿Lo hacemos
              <br />
              realidad?
            </h2>
          </div>
          <div className="contact-bottom">
            <p>Una idea, un producto o un buen reto. Hablemos.</p>
            <Contact />
          </div>
        </section>
      </div>

      <footer className="site-footer">
        <div className="mx-auto flex max-w-6xl flex-col justify-between gap-2 px-5 py-5 sm:flex-row sm:px-8">
          <span>{NAME} · {LOCATION}</span>
          <span>React · NestJS · {new Date().getFullYear()}</span>
        </div>
      </footer>
    </main>
  );
}
