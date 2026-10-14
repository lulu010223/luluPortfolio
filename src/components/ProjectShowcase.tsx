import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/data/projects";
import styles from "./ProjectShowcase.module.css";

export function ProjectShowcase({ projects }: { projects: Project[] }) {
  return (
    <div className={styles.showcase}>
      {projects.map((project, index) => {
        const cover = project.showcase?.image ?? project.images?.[0];
        return (
          <article key={project.slug} className={styles.project}>
            {cover ? (
              <figure className={styles.visual}>
                <Link
                  href={`/projects/${project.slug}`}
                  className={styles.picture}
                  aria-label={`${project.title} 상세 보기`}
                >
                  <Image
                    src={cover.src}
                    alt={cover.alt}
                    width={1200}
                    height={750}
                    sizes="(max-width: 700px) calc(100vw - 56px), (max-width: 1152px) 52vw, 560px"
                    className={styles.image}
                  />
                </Link>
                <figcaption>
                  {/* <span>{project.showcase?.imageLabel ?? project.title}</span> */}
                  <span>{project.period}</span>
                </figcaption>
              </figure>
            ) : null}
            <div className={styles.details}>
              <p className={styles.category}>
                {String(index + 1).padStart(2, "0")} /{" "}
                {project.showcase?.category ?? "PROJECT"}
              </p>
              <h3>{project.title}</h3>
              <p className={styles.summary}>{project.summary}</p>
              <ul className="flex flex-row items-center gap-3">
                {(
                  project.showcase?.techStack ?? project.techStack.slice(0, 4)
                ).map((tech) => (
                  <li
                    className={styles.stack}
                    aria-label="주요 기술"
                    key={tech}
                  >
                    {tech}
                  </li>
                ))}
              </ul>
              <Link className={styles.more} href={`/projects/${project.slug}`}>
                프로젝트 살펴보기 <span aria-hidden="true">↗</span>
              </Link>
            </div>
          </article>
        );
      })}
    </div>
  );
}
