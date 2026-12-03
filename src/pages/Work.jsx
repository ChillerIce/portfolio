// ./pages/Work.js
import { Link } from "react-router-dom";
import styles from "./css/Work.module.css";
import projects from "../data/projects";

export default function Work() {
  return (
    <main className={styles.page}>
      <h1 className={styles.title}>All work</h1>
      <ul className={styles.grid}>
        {projects.map((p) => (
          <li key={p.title} className={styles.card}>
            <Link to={`/work/${p.slug}`} className={styles.cardLink}>
              <div className={styles.thumb} style={{ background: p.color }}>
                {p.image && <img src={p.image} alt={`${p.title} screenshot`} />}
              </div>
              <div className={styles.cardBody}>
                <h2>{p.title}</h2>
                <p className={styles.meta}>{p.type}, {p.year}</p>
                <p>{p.description}</p>
                <p className={styles.tools}>{p.tools.join(", ")}</p>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </main>
  );
}