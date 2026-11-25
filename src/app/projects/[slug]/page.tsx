import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Badge } from "@/components/Badge";
import { Header } from "@/components/Header";
import { ZoomableProjectImage } from "@/components/ZoomableProjectImage";
import { type Project, getVisibleProjectBySlug, visibleProjects } from "@/data/projects";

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
  images?: Project["images"];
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
        {images.map((image, index) => {
          const thumbnail = (
            <Image
              src={image.src}
              alt={image.alt}
              width={image.zoom?.width ?? 2400}
              height={image.zoom?.height ?? 1350}
              priority={index === 3}
              sizes="(min-width: 768px) 50vw, 100vw"
              className="h-full w-full object-contain"
            />
          );

          return (
            <figure
              key={image.src}
              className="overflow-hidden rounded-lg border border-white/10 bg-white/[0.035]"
            >
              <div className="aspect-video bg-zinc-950">
                {image.zoom ? (
                  <ZoomableProjectImage
                    src={image.src}
                    alt={image.alt}
                    title={image.title}
                    {...image.zoom}
                  >
                    {thumbnail}
                  </ZoomableProjectImage>
                ) : (
                  thumbnail
                )}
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
          );
        })}
      </div>
    </section>
  );
}

function VideoIcon() {
  return (
    <svg
      aria-hidden="true"
      className="h-3 w-4"
      fill="none"
      viewBox="0 0 24 18"
      stroke="currentColor"
      strokeWidth="2"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M3.5 3h17A2.5 2.5 0 0 1 23 5.5v7A2.5 2.5 0 0 1 20.5 15h-17A2.5 2.5 0 0 1 1 12.5v-7A2.5 2.5 0 0 1 3.5 3Z"
      />
      <path
        fill="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        d="m10 6.25 5.25 2.75L10 11.75v-5.5Z"
      />
    </svg>
  );
}

function HyperlinkIcon() {
  return (
    <svg
      aria-hidden="true"
      className="h-4 w-4"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth="2"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M13.5 10.5 10.5 13.5"
      />
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M8.25 15.75 7.5 16.5a3.18 3.18 0 0 1-4.5-4.5l3-3a3.18 3.18 0 0 1 4.5 0"
      />
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="m15.75 8.25.75-.75a3.18 3.18 0 0 1 4.5 4.5l-3 3a3.18 3.18 0 0 1-4.5 0"
      />
    </svg>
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
          <h1 className="break-keep text-4xl font-semibold leading-tight text-white-500 sm:text-6xl">
            {project.title}
          </h1>
          <p className="mt-6 text-xl leading-9 text-zinc-500">
            {project.summary}
          </p>
        </div>
        <div className="mt-6 flex flex-rows gap-3 py-0">
          <Link
            href={project.githubUrl}
            className="inline-flex items-center justify-center gap-2 rounded-full border border-blue-500 px-6 py-3 text-center text-sm font-medium text-white transition hover:translate-x-[3px] hover:-translate-y-[3px] hover:bg-[#252d3e]"
          >
            <HyperlinkIcon />
            GitHub
          </Link>
          {project.demoUrl ? (
            <Link
              href={project.demoUrl}
              className="inline-flex items-center justify-center gap-2 rounded-full border border-blue-500 text-white px-6 py-3 text-center text-sm font-medium text-black transition hover:bg-blue-500/20 hover:translate-x-[3px] hover:-translate-y-[3px] hover:bg-[#252d3e]"
            >
              {project.demoType === "video" ? <VideoIcon /> : <HyperlinkIcon />}
              {project.demoType === "video" ? "Demo Video" : "Web Demo"}
            </Link>
          ) : null}
        </div>

        <ProjectImageGallery images={project.images} />

        <div className="mt-10 grid gap-5 lg:grid-cols-[1fr_380px]">
          <div className="space-y-5">
            <DetailList title="Features" items={project.features} />
          </div>
          <aside className="h-fit rounded-lg border border-white/10 bg-white/[0.035] p-6">
            <h2 className="text-lg font-semibold text-white">프로젝트 정보</h2>
            <dl className="mt-5 space-y-3 text-sm">
              <div>
                <dt className="text-zinc-500">Role</dt>
                <dd className="text-zinc-200">{project.role}</dd>
              </div>
              <div>
                <dt className="text-zinc-500">Period</dt>
                <dd className="text-zinc-200">{project.period}</dd>
              </div>
              <div>
                <dt className="text-zinc-500">Tech Stack</dt>
                <dd className="mt-1 flex flex-wrap gap-2">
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
