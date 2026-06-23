import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Badge } from "@/components/Badge";
import { Header } from "@/components/Header";
import { getVisibleProjectBySlug, visibleProjects } from "@/data/projects";

type ProjectPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export function generateStaticParams() {
  return visibleProjects.map((project) => ({
    slug: project.slug,
  }));
}

function DetailList({ title, items }: { title: string; items: string[] }) {
  return (
    <section className="rounded-lg border border-white/10 bg-white/[0.035] p-6">
      <h2 className="mb-4 text-lg font-semibold text-white">{title}</h2>
      <ul className="space-y-3 text-sm leading-6 text-zinc-400">
        {items.map((item) => (
          <li key={item} className="flex gap-3">
            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-zinc-500" />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

function ProjectImageGallery({
  images,
}: {
  images?: {
    src: string;
    alt: string;
    title: string;
    caption: string[];
  }[];
}) {
  if (!images?.length) {
    return null;
  }

  return (
    <section className="mt-12">
      <div className="mb-5">
        <h2 className="mt-20 text-2xl font-semibold text-white">주요 기능</h2>
      </div>
      <div className="grid gap-5 md:grid-cols-2">
        {images.map((image, index) => (
          <figure
            key={image.src}
            className="overflow-hidden rounded-lg border border-white/10 bg-white/[0.035]"
          >
            <div className="aspect-video bg-zinc-950">
              <Image
                src={image.src}
                alt={image.alt}
                width={2400}
                height={1350}
                priority={index === 3}
                sizes="(min-width: 768px) 50vw, 100vw"
                className="h-full w-full object-contain"
              />
            </div>
            <figcaption className="p-5">
              <h3 className="text-base font-semibold text-white">
                {image.title}
              </h3>
              <ul className="mt-3 space-y-2 text-sm leading-6 text-zinc-400">
                {image.caption.map((caption) => (
                  <li key={caption} className="flex gap-2">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-zinc-500" />
                    <span>{caption}</span>
                  </li>
                ))}
              </ul>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = getVisibleProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  return (
    <main>
      <Header />
      <article className="section-shell py-16 sm:py-24">
        <Link
          href="/#projects"
          className="text-sm text-zinc-500 hover:text-white"
        >
          ← Projects로 돌아가기
        </Link>
        <div className="mt-10 max-w-4xl">
          <p className="mb-4 text-sm text-blue-500 font-medium uppercase tracking-[0.24em]">
            {project.period}
          </p>
          <h1 className="text-4xl font-semibold leading-tight text-white-500 sm:text-6xl">
            {project.title}
          </h1>
          <p className="mt-6 text-xl leading-9 text-zinc-300">
            {project.summary}
          </p>
        </div>
        <div className="mt-6 flex flex-rows gap-3 py-0">
          <Link
            href={project.githubUrl}
            className="rounded-full bg-white px-10 py-3 text-center text-sm font-medium text-black transition hover:bg-zinc-200"
          >
            GitHub
          </Link>
          {project.demoUrl ? (
            <Link
              href={project.demoUrl}
              className="rounded-full bg-white px-10 py-3 text-center text-sm font-medium text-black transition hover:bg-zinc-200"
            >
              Demo
            </Link>
          ) : null}
        </div>
        <ProjectImageGallery images={project.images} />

        <div className="mt-10 grid gap-5 lg:grid-cols-[1fr_320px]">
          <div className="space-y-5">
            <DetailList title="Features" items={project.features} />
          </div>
          <aside className="h-fit rounded-lg border border-white/10 bg-white/[0.035] p-6">
            <h2 className="text-lg font-semibold text-white">프로젝트 정보</h2>
            <dl className="mt-5 space-y-5 text-sm">
              <div>
                <dt className="text-zinc-500">Role</dt>
                <dd className="mt-1 text-zinc-200">{project.role}</dd>
              </div>
              <div>
                <dt className="text-zinc-500">Period</dt>
                <dd className="mt-1 text-zinc-200">{project.period}</dd>
              </div>
              <div>
                <dt className="text-zinc-500">Tech Stack</dt>
                <dd className="mt-3 flex flex-wrap gap-2">
                  {project.techStack.map((tech) => (
                    <Badge key={tech}>{tech}</Badge>
                  ))}
                </dd>
              </div>
            </dl>
          </aside>
        </div>
      </article>
    </main>
  );
}
