import { ArrowUpRight } from "lucide-react";

type ProjectCardProps = {
  number: number;
  tone: "lime" | "violet" | "night";
  name: string;
  context?: string;
  description: string;
  impact?: string;
  impactLabel?: string;
  technologies: string[];
  links: { label: string; url: string }[];
  featured?: boolean;
};

export default function Proyect({
  number,
  tone,
  name,
  context,
  description,
  impact,
  impactLabel,
  technologies,
  links,
  featured = false,
}: ProjectCardProps) {
  const toneClass = {
    lime: "project-card-lime",
    violet: "project-card-violet",
    night: "project-card-night",
  }[tone];

  return (
    <article
      className={`project-card ${toneClass} ${featured ? "project-card-featured" : ""}`}
    >
      <header className="project-card-header">
        <span>CASE / {String(number).padStart(2, "0")}</span>
        <span>{context ?? "SOFTWARE / PRODUCT"}</span>
      </header>
      <div className="project-card-body">
        <div>
          <h3 className="project-card-title">{name}</h3>
          <p className="project-card-description">{description}</p>
        </div>
        {impact && impactLabel && (
          <aside className="project-impact">
            <span className="impact-value">{impact}</span>
            <span className="impact-label">{impactLabel}</span>
          </aside>
        )}
      </div>
      <footer className="project-card-footer">
        <div className="project-technologies" aria-label="Tecnologías">
          {technologies.map((technology) => (
            <span key={technology}>{technology}</span>
          ))}
        </div>
        <div className="project-links">
          {links.map((link) => (
            <a
              key={link.label}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className="project-link"
            >
              {link.label}
              <ArrowUpRight aria-hidden="true" size={15} />
            </a>
          ))}
        </div>
      </footer>
    </article>
  );
}
