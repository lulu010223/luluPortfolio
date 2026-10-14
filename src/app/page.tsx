import Link from "next/link";
import { Header } from "@/components/Header";
import { ProjectCard } from "@/components/ProjectCard";
import { SectionHeading } from "@/components/SectionHeading";
import { visibleProjects } from "@/data/projects";

function MailIcon() {
  return (
    <svg
      aria-hidden="true"
      className="h-5 w-5"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth="1.8"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M4 6.75h16v10.5A1.75 1.75 0 0 1 18.25 19H5.75A1.75 1.75 0 0 1 4 17.25V6.75Z"
      />
      <path strokeLinecap="round" strokeLinejoin="round" d="m5 7 7 5.25L19 7" />
    </svg>
  );
}

function GitHubIcon() {
  return (
    <svg
      aria-hidden="true"
      className="h-5 w-5"
      fill="currentColor"
      viewBox="0 0 24 24"
    >
      <path d="M12 2C6.48 2 2 6.58 2 12.23c0 4.52 2.87 8.35 6.84 9.7.5.09.68-.22.68-.49v-1.9c-2.78.62-3.37-1.22-3.37-1.22-.45-1.18-1.11-1.49-1.11-1.49-.91-.64.07-.63.07-.63 1 .07 1.53 1.06 1.53 1.06.9 1.56 2.35 1.11 2.92.85.09-.66.35-1.11.63-1.37-2.22-.26-4.56-1.14-4.56-5.05 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.3.1-2.71 0 0 .84-.28 2.75 1.05A9.32 9.32 0 0 1 12 6.94c.85 0 1.7.12 2.5.34 1.9-1.33 2.74-1.05 2.74-1.05.55 1.41.2 2.45.1 2.71.64.72 1.03 1.63 1.03 2.75 0 3.92-2.34 4.79-4.57 5.04.36.32.68.94.68 1.9v2.81c0 .27.18.58.69.48A10.15 10.15 0 0 0 22 12.23C22 6.58 17.52 2 12 2Z" />
    </svg>
  );
}

function LinkedInIcon() {
  return (
    <svg
      aria-hidden="true"
      className="h-5 w-5"
      fill="currentColor"
      viewBox="0 0 24 24"
    >
      <path d="M6.94 8.98H3.8v10.1h3.14V8.98ZM5.37 4.01a1.82 1.82 0 1 0 0 3.64 1.82 1.82 0 0 0 0-3.64Zm13.85 9.53c0-2.71-1.45-3.97-3.38-3.97a2.91 2.91 0 0 0-2.65 1.46h-.04V8.98h-3.01v10.1h3.14v-5c0-1.32.25-2.6 1.89-2.6 1.61 0 1.63 1.51 1.63 2.68v4.92h3.14v-5.54h-.72Z" />
    </svg>
  );
}

const skills = {
  Frontend: [
    "React",
    "JavaScript",
    // "TypeScript",
    "HTML",
    "CSS",
    // "Tailwind CSS",
  ],
  "Cloud & DevOps": [
    "AWS IVS",
    "AWS DynamoDB",
    "AWS EventBridge",
    "AWS SNS",
    "BigQuery",
    "Vertex AI",
    "Docker",
    "Kubernetes",
    "Terraform",
    "Jenkins",
    "ArgoCD",
  ],
  Data: ["Python", "NumPy", "Pandas", "CSV Data Processing"],
  // Tools: ["GitHub", "VS Code", "macOS"],
};

const experiences = [
  {
    title: "이화여자대학교",
    period: "2019.03 - 현재",
    description: "경영학 전공, 전공특화소프트웨어 복수전공",
  },
  {
    title: "CJ 올리브 네트웍스 클라우드 기반 인프라 프로젝트",
    period: "2024.12 - 2025.02",
    description: "AWS 기반 영화관 서비스 인프라 설계 및 구축",
  },
  {
    title: "코드잇 부스트 블로그형 웹 애플리케이션 개발",
    period: "2024.05 - 2024.09",
    description: "React 기반 프론트엔드 개발 및 AWS S3 배포",
  },
  {
    title: "데이터 분석 프로젝트",
    period: "2023.03 - 2023.06",
    description: "Python 기반 상품 데이터 분석",
  },
];

export default function Home() {
  return (
    <main>
      <Header />
      <section className="section-shell flex-col justify-center pt-20">
        <div className="max-w-5xl">
          <p className="mb-10 text-sm font-semibold uppercase tracking-[0.24em] text-blue-500 sm:text-xl">
            Junior Developer Portfolio
          </p>
          <h1 className="text-5xl font-semibold leading-tight text-white sm:text-6xl lg:text-7xl">
            노현민
          </h1>
          <p className="mt-3 text-base leading-9 text-zinc-500">
            비전공에서 시작해 클라우드, 웹, 데이터 프로젝트를 직접 구현하며
            성장하고 있는 개발자입니다.
          </p>
        </div>
      </section>

      <section id="about" className="section-shell pt-24">
        <SectionHeading
          eyebrow="About"
          title="비즈니스 관점에서 출발해 구현과 배포까지 넓혀가고 있습니다."
          description="경영학을 전공하며 문제를 구조화하는 관점을 익혔고, 전공특화소프트웨어 복수전공과 프로젝트 경험을 통해 웹 애플리케이션, 클라우드 인프라, 데이터 분석 영역으로 기술 역량을 확장했습니다."
        />
        <div className="grid gap-4 md:grid-cols-3">
          {[
            "React 기반 웹 애플리케이션을 개발하며 컴포넌트 설계와 화면 구현 경험을 쌓았습니다.",
            "AWS 기반 클라우드 인프라 프로젝트에서 서비스 분리, 배포 자동화, 확장성의 중요성을 배웠습니다.",
            "Python 데이터 분석 프로젝트를 통해 전처리, 탐색, 시각화 결과를 사용자 기능으로 연결했습니다.",
            "데이터 처리와 클라우드 역량을 결합하여 GCP 기반의 OTT 구독 조합 추천 시스템을 구현하였습니다. ",
          ].map((text) => (
            <div
              key={text}
              className="rounded-lg  bg-white/7 p-6 text-sm leading-7"
            >
              {text}
            </div>
          ))}
        </div>
      </section>

      <section id="projects" className="section-shell py-24">
        <SectionHeading
          eyebrow="Projects"
          title=""
          description="데이터에서 얻은 인사이트를 웹 서비스로 구현하고 클라우드에서 운영하기까지의 과정을 경험했습니다."
        />
        <div className="grid gap-5 md:grid-cols-2">
          {visibleProjects.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      </section>

      <section id="skills" className="section-shell py-24">
        <SectionHeading eyebrow="Skills" title="" description="" />
        <div className="space-y-6 sm:p-1">
          {Object.entries(skills).map(([category, items]) => (
            <div
              key={category}
              className="grid sm:grid-cols-[180px_1fr] sm:items-start"
            >
              <h3 className="text-lg font-semibold text-white">{category}</h3>
              <div className="flex flex-wrap gap-3">
                {items.map((item) => (
                  <span
                    key={item}
                    className="rounded-lg bg-blue-500/50 px-3 py-1.5 text-sm text-white-500"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section id="experience" className="section-shell py-24">
        <SectionHeading
          eyebrow="Experience & Education"
          title=""
          description=""
        />
        <div className="space-y-4">
          {experiences.map((experience) => (
            <div key={experience.title} className="rounded-lg  bg-white/7 p-6">
              <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                <h3 className="text-lg font-semibold text-white">
                  {experience.title}
                </h3>
                <p className="text-sm text-zinc-500">{experience.period}</p>
              </div>
              <p className="mt-3 text-sm leading-6 text-zinc-400">
                {experience.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* <section id="contact" className="section-shell py-24">
        <SectionHeading
          eyebrow="Contact"
          title="함께 일하며 배우고 성장할 기회를 찾고 있습니다."
          description="웹, 클라우드, 데이터 프로젝트 경험을 바탕으로 팀에 빠르게 적응하고 실제 서비스 개발에 기여하고 싶습니다."
        />
        <div className="grid gap-3 md:grid-cols-3">
          <div className="contact-card contact-card-static">
            <div className="contact-icon bg-white/20 text-white">
              <MailIcon />
            </div>
            <div>
              <p className="text-sm font-semibold text-white">Email</p>
              <p className="mt-1 break-all text-sm text-zinc-400">
                annieroh01@gmail.com
              </p>
            </div>
          </div>
          <Link
            href="https://github.com/lulu010223"
            className="contact-card contact-card-link group"
          >
            <div className="contact-icon bg-zinc-500/35 text-zinc-100">
              <GitHubIcon />
            </div>
            <div>
              <p className="text-sm font-semibold text-white">GitHub</p>
              <p className="mt-1 text-sm text-zinc-400 transition group-hover:text-white">
                github.com/lulu010223
              </p>
            </div>
          </Link>
          <Link
            href="https://linkedin.com/in/hyunmin-roh-97ba8930b"
            className="contact-card contact-card-link group"
          >
            <div className="contact-icon bg-blue-500/30 text-white-500">
              <LinkedInIcon />
            </div>
            <div>
              <p className="text-sm font-semibold text-white">LinkedIn</p>
              <p className="mt-1 text-sm text-zinc-400 transition group-hover:text-white">
                hyunmin-roh
              </p>
            </div>
          </Link>
        </div>
      </section> */}
    </main>
  );
}
