// ./pages/Project.js
import { Link, useParams } from "react-router-dom";
import styles from "../css/Project.module.css";
import projects from "../../data/projects";

export default function Project() {
  const { slug } = useParams();
  const project = projects.find((p) => p.slug === slug);

  if (!project) {
    return (
      <main className={styles.page}>
        <h1 className={styles.title}>Project not found</h1>
        <Link to="/work" className={styles.back}>← Back to all work</Link>
      </main>
    );
  }

  return (
    <main className={styles.page}>
      <Link to="/work" className={styles.back}>← All work</Link>

      <h1 className={styles.title}>{project.title}</h1>
      <p className={styles.meta}>
        {project.type}, {project.year}
        {project.role && ` · ${project.role}`}
      </p>
      <p className={styles.tools}>{project.tools.join(", ")}</p>

      <div className={styles.hero} style={{ background: project.color }}>
        {project.image && (
          <img src={project.image} alt={`${project.title} screenshot`} />
        )}
      </div>

      {project.links?.length > 0 && (
        <ul className={styles.links}>
          {project.links.map((l) => (
            <li key={l.href}>
              <a href={l.href} target="_blank" rel="noopener noreferrer">
                {l.label}
              </a>
            </li>
          ))}
        </ul>
      )}

      <div className={styles.body}>
        {project.sections?.map((s) => (
          <section key={s.heading}>
            <h2>{s.heading}</h2>
            <p>{s.text}</p>
          </section>
        ))}
      </div>

      {project.gallery?.length > 0 && (
        <div className={styles.gallery}>
          {project.gallery.map((src, i) => (
            <img key={i} src={src} alt={`${project.title} screenshot ${i + 2}`} />
          ))}
        </div>
      )}
    </main>
  );
}