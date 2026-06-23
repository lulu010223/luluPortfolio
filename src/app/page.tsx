import Link from "next/link";
import { Header } from "@/components/Header";
import { ProjectCard } from "@/components/ProjectCard";
import { SectionHeading } from "@/components/SectionHeading";
import { visibleProjects } from "@/data/projects";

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
    "AWS",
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
          ].map((text) => (
            <div
              key={text}
              className="rounded-lg border border-white/10 bg-white/[0.035] p-6 text-sm leading-7 text-zinc-100"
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
          description="클라우드, 웹, 데이터 프로젝트를 통해 낯선 기술을 학습하고 실제 동작하는 결과물로 만드는 과정을 경험했습니다."
        />
        <div className="grid gap-5 md:grid-cols-2">
          {visibleProjects.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      </section>

      <section id="skills" className="section-shell py-24">
        <SectionHeading eyebrow="Skills" title="" description="" />
        <div className="rounded-lg border border-white/10 bg-white/[0.035] p-6">
          {Object.entries(skills).map(([category, items]) => (
            <div key={category} className="pt-3">
              <p className="mb-4 text-white">
                <span className="font-semibold">• {category}</span>
                <br></br>
                <span className="text-sm p-3"> {items.join(", ")}</span>
              </p>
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
            <div
              key={experience.title}
              className="rounded-lg border border-white/10 bg-white/[0.035] p-6"
            >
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

      <section id="contact" className="section-shell py-24">
        <div className="rounded-lg border border-white/10 bg-white/[0.035] p-8 sm:p-10">
          <SectionHeading
            eyebrow="Contact"
            title="함께 일하며 배우고 성장할 기회를 찾고 있습니다."
            description="웹, 클라우드, 데이터 프로젝트 경험을 바탕으로 팀에 빠르게 적응하고 실제 서비스 개발에 기여하고 싶습니다."
          />
          <div className="flex flex-col gap-3 sm:flex-row">
            <Link
              href="mailto:annieroh01@gmail.com"
              className="rounded-full bg-white px-5 py-3 text-center text-sm font-medium text-black transition hover:bg-zinc-200"
            >
              Email
            </Link>
            <Link
              href="https://github.com/lulu010223"
              className="rounded-full border border-white/15 px-5 py-3 text-center text-sm font-medium text-white transition hover:border-white/35 hover:bg-white/10"
            >
              GitHub
            </Link>
            <Link
              href="https://linkedin.com/in/hyunmin-roh-97ba8930b"
              className="rounded-full border border-white/15 px-5 py-3 text-center text-sm font-medium text-white transition hover:border-white/35 hover:bg-white/10"
            >
              LinkedIn
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
