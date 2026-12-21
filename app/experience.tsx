type ExperienceProps = {
  index: number;
  current?: boolean;
  company: string;
  role: string;
  period: string;
  description: string;
  technologies: string[];
};

export default function Experience({
  index,
  current = false,
  company,
  role,
  period,
  description,
  technologies,
}: ExperienceProps) {
  return (
    <article
      className={`experience-row ${current ? "experience-row-current" : ""}`}
    >
      <div className="experience-marker" aria-hidden="true">
        <span>{String(index).padStart(2, "0")}</span>
        <span className="experience-marker-line" />
      </div>
      <div className="experience-content">
        <div className="experience-heading">
          <div>
            <span className="experience-release">
              {current ? "CURRENT RELEASE" : `RELEASE / ${period}`}
            </span>
            <h3>{role}</h3>
            <span className="experience-company">{company}</span>
          </div>
          <span className="experience-period">{current ? "AHORA" : period}</span>
        </div>
        <p className="experience-description">{description}</p>
        <div className="experience-technologies" aria-label="Tecnologías">
          {technologies.map((technology) => (
            <span key={technology}>{technology}</span>
          ))}
        </div>
      </div>
    </article>
  );
}
