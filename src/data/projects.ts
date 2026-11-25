export type Project = {
  title: string;
  slug: string;
  summary: string;
  period: string;
  role: string;
  techStack: string[];
  showcase?: {
    category: string;
    imageLabel: string;
    image?: { src: string; alt: string };
    techStack: string[];
  };
  images?: {
    src: string;
    alt: string;
    title: string;
    caption: string[];
    zoom?: { width: number; height: number };
  }[];
  architecture?: {
    src: string;
    alt: string;
    width: number;
    height: number;
    title: string;
    description: string;
  }[];
  features: string[];
  githubUrl: string;
  demoUrl: string;
  demoType?: "video";
  visible: boolean;
};

export const showAutoClicker =
  process.env.NEXT_PUBLIC_SHOW_AUTOCLICKER === "true";

export const projects: Project[] = [
  {
    title: "최적 OTT 구독 조합 추천 서비스 프로젝트",
    slug: "ott-optimizer",
    showcase: {
      category: "DATA & CLOUD",
      imageLabel: "GCP / Data Analytics",
      techStack: ["Python", "BigQuery", "Vertex AI", "GCP"],
      image: {
        src: "/project-images/ott-optimizer/recommendation.png",
        alt: "OTT 구독 조합 추천 결과 화면",
      },
    },
    period: "2026.08 - 현재",
    role: "개인 프로젝트",
    summary:
      "사용자의 콘텐츠 취향과 예산을 분석하여 개인에게 적합한 OTT 구독 조합을 추천하는 의사결정 지원 서비스",
    techStack: [
      "Python",
      "TMDB Open API",
      "Google Cloud Storage",
      "BigQuery",
      "Vertex AI",
      "GCP",
    ],
    images: [
      {
        src: "/project-images/ott-optimizer/user-info.png",
        alt: "좋아하는 콘텐츠와 선호 장르, 구독 예산을 입력하는 OTT 추천 서비스 화면",
        title: "사용자 취향 및 구독 정보 입력",
        caption: [
          "좋아하는 콘텐츠와 선호 장르를 선택하는 취향 입력 화면",
          "월 구독 예산, 월평균 시청량, 현재 구독 중인 OTT 정보를 함께 입력",
        ],
      },
      {
        src: "/project-images/ott-optimizer/recommendation.png",
        alt: "추천 OTT 구독 조합과 예상 비용, 취향 분석을 보여주는 결과 화면",
        title: "최적 OTT 구독 조합 추천 결과",
        caption: [
          "추천 OTT 조합과 월 예상 구독료, 절약 금액을 한눈에 확인하는 결과 화면",
          "선호 장르 분석, 콘텐츠 커버리지와 취향 적합도, 플랫폼별 추천 콘텐츠 표시",
        ],
      },
    ],
    features: [
      "TMDB Open API를 활용해 영화·TV 콘텐츠 및 OTT 제공 정보를 수집하고 provider별 데이터 커버리지 검증",
      "대규모 콘텐츠 수집을 위한 연도·장르·페이지 기준 데이터 수집 파티션 전략 설계",
      "콘텐츠·장르·키워드·OTT 제공 정보를 분석할 수 있도록 관계형 데이터 모델 설계",
      "Python으로 수집·전처리한 데이터를 Google Cloud Storage에 저장하고 BigQuery와 연계한 데이터 분석 환경 구축",
      "콘텐츠 취향과 플랫폼별 콘텐츠 구성·구독 비용을 함께 고려하는 최적 OTT 구독 조합 추천 기능 설계",
    ],
    githubUrl: "https://github.com/lulu010223/ott-subscription-optimizer",
    demoUrl: "",
    visible: true,
  },
  {
    title: "영화관 클라우드 플랫폼 구축",
    slug: "movie-platform",
    showcase: {
      category: "CLOUD INFRASTRUCTURE",
      imageLabel: "AWS / CLOUD ARCHITECTURE",
      techStack: ["AWS IVS", "Terraform", "EKS", "ArgoCD"],
      image: {
        src: "/project-images/movie-platform/architecture.jpg",
        alt: "영화관 클라우드 플랫폼의 AWS 인프라 아키텍처",
      },
    },
    period: "2025.02.07 - 2025.02.27",
    role: "IVS 라이브 서비스 및 자동화 구현, 발표 자료 제작 및 발표",
    summary:
      "국내 영화관 체인 CGV 모바일, 웹 어플리케이션을 위한 AWS 기반 클라우드 인프라 구축 프로젝트",
    techStack: [
      "AWS IVS",
      "AWS Media Services",
      // "CloudFront",
      // "S3",
      "Lambda",
      "DynamoDB",
      "EventBridge",
      "SNS",
      "Kubernetes",
      "Terraform",
      "API Gateway",
      "EKS",
      "ECR",
      "Docker",
      "Jenkins",
      "ArgoCD",
      "Karpenter",
      // "Prometheus",
      // "Grafana",
      // "Slack",
    ],
    images: [
      {
        src: "/project-images/movie-platform/ad.png",
        alt: "CGV 앱에서 영화관 광고를 동기화해 송출하는 서비스 화면과 기대 효과",
        title: "영화관 광고 동기화 송출",
        caption: [
          "상영 전 남은 시간에 맞춰 앱에서 광고 영상을 동기화 송출",
          "사용자 편의성과 광고 수익을 함께 고려한 서비스 시나리오",
        ],
      },
      {
        src: "/project-images/movie-platform/2.png",
        alt: "CGV 시사회 실시간 스트리밍 서비스와 양방향 소통 개념",
        title: "시사회 실시간 스트리밍",
        caption: [
          "시사회 현장을 온라인으로 송출하고 채팅형 양방향 소통을 제공",
          "AWS Interactive Video Service 기반 라이브 스트리밍 서비스",
        ],
      },
      {
        src: "/project-images/movie-platform/architecture.jpg",
        zoom: { width: 1916, height: 1242 },
        alt: "EKS 운영 환경, Jenkins · ArgoCD 배포 경로, AWS 미디어 서비스를 포함한 팀 프로젝트 전체 구성도",
        title: "전체 AWS 아키텍처",
        caption: [
          "EKS 기반 서비스 운영 환경",
          "Jenkins·ArgoCD 배포 파이프라인",
          "AWS 미디어 서비스를 활용한 광고 송출과 라이브 스트리밍",
        ],
      },
      {
        src: "/project-images/movie-platform/4.png",
        zoom: { width: 2080, height: 1170 },
        alt: "시사회 등록 후 IVS 생성, 알림 발송, 종료 데이터 백업으로 나뉘는 자동화 흐름",
        title: "시사회 라이브스트리밍 운영 자동화",
        caption: [
          "시사회가 등록되면 Lambda가 AWS IVS 라이브 채널을 생성",
          "EventBridge와 Lambda는 SNS 이메일 알림을 발송",
          "종료된 시사회 데이터는 DynamoDB 백업 테이블에 보관",
        ],
      },
    ],

    features: [
      "AWS IVS 기반 라이브 스트리밍 서비스 플로우와 실시간 채팅 서비스 설계",
      "Lambda 기반 서버리스 구조 설계 및 미디어 서비스 플로우 자동화",
      "Jenkins, ArgoCD 기반 CI/CD 파이프라인과 연계한 미디어 서비스 배포 자동화",
      "Terraform 기반 Infrastructure as Code(IaC)를 활용한 미디어 인프라 구축 협업",
      "AWS EKS와 Karpenter를 활용한 컨테이너 기반 서비스 운영 및 오토스케일링 환경 구성",
    ],
    githubUrl: "https://github.com/orgs/low-cost-chill-guy",
    demoUrl: "https://www.youtube.com/watch?v=PFDu9vi0sTw",
    demoType: "video",
    visible: true,
  },

  {
    title: "블로그형 웹 애플리케이션",
    slug: "blog-app",
    showcase: {
      category: "WEB APPLICATION",
      imageLabel: "WEB APPLICATION",
      techStack: ["React", "JavaScript", "AWS S3"],
    },
    period: "2024.05 - 2024.09",
    role: "프론트엔드 개발",
    summary: "일상 공유를 위한 블로그형 웹 애플리케이션 개발 프로젝트",
    techStack: ["React", "JavaScript", "HTML", "CSS", "AWS S3", "GitHub"],
    images: [
      {
        src: "/project-images/zogakzip/z1.png",
        alt: "블로그형 웹 애플리케이션 메인 화면",
        title: "",
        caption: [
          "그룹 단위로 추억을 모아 관리하는 블로그형 웹 애플리케이션",
          "최신순·게시글 많은순·공감순·획득 배지순 정렬 지원",
          "그룹명 검색, 공감 보내기, 그룹별 추억 목록 조회 흐름을 중심으로 화면 구성",
        ],
      },
      {
        src: "/project-images/zogakzip/z2.png",
        alt: "블로그 포스팅 상세페이지",
        title: "",
        caption: [
          "포스팅 생성, 수정, 삭제 기능을 포함한 상세 페이지",
          "댓글 달기, 수정, 삭제 기능을 통한 양방향 소통 지원",
        ],
      },
    ],
    features: [
      "React 기반 프론트엔드 구현",
      "게시글 목록 및 상세 화면 구성",
      "검색 결과 페이지 구성",
      "페이지네이션 UI 구현",
      "AWS S3 기반 정적 웹사이트 배포",
      "GitHub를 활용한 백엔드 개발자와의 협업",
    ],
    githubUrl: "https://github.com/codeit-boost-2",
    demoUrl: "",
    visible: true,
  },
  {
    title: "상품 데이터 분석 프로젝트",
    slug: "data-analysis",
    showcase: {
      category: "DATA ANALYSIS",
      imageLabel: "Data Analytics",
      techStack: ["Python", "NumPy", "Pandas"],
    },
    period: "2023.03 - 2023.06",
    role: "데이터 전처리 및 분석 기능 개발",
    summary:
      "Python을 활용해 식품 상품 데이터를 전처리하고, 검색·시각화·추천 기능을 구현한 데이터 분석 프로젝트",
    techStack: ["Python", "NumPy", "Pandas", "Data Visualization"],
    images: [
      {
        src: "/project-images/data-analytics/f1.png",
        alt: "선택한 식품 상품의 영양 정보와 데이터 시각화 대시보드",
        title: "상품 영양 정보 대시보드",
        caption: [
          "선택한 상품의 제조사, 식품 분류, 기준량, 감미료 정보 표시",
          "총 열량과 총 당류 시각화 및 분류별 제품 수와 감미료 사용 빈도 비교",
        ],
      },
      {
        src: "/project-images/data-analytics/f2.png",
        alt: "식품 상품 목록과 감미료 정보 상세 화면",
        title: "상품 목록 및 감미료 상세 조회",
        caption: [
          "상품명, 식품 분류, 열량, 당류 정보를 목록화",
          "감미료별 장점과 주의점 표시",
        ],
      },
    ],
    features: [
      "CSV 데이터 로딩 및 전처리",
      "NumPy와 Pandas를 활용한 데이터 구조화",
      "상품 검색 기능 구현",
      "데이터 시각화 기능 구현",
      "간단한 추천 기능 구현",
    ],
    githubUrl: "https://github.com/lulu010223/food_data",
    demoUrl: "https://lulu010223.github.io/food_data/",
    visible: true,
  },
  {
    title: "개인 포트폴리오 웹사이트 제작 프로젝트",
    slug: "portfolio-page",
    showcase: {
      category: "WEB DEVELOPMENT",
      imageLabel: "PERSONAL PORTFOLIO / HOME",
      techStack: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
    },
    period: "2026.09",
    role: "개인 프로젝트",
    summary:
      "클라우드·웹·데이터 프로젝트 경험과 기술 역량을 소개하는 개인 포트폴리오 웹사이트",
    techStack: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
    images: [
      {
        src: "/project-images/portfolio-page/portfolio-home.png",
        alt: "자기소개와 프로젝트 경험을 소개하는 개인 포트폴리오 메인 화면",
        title: "포트폴리오 메인 페이지",
        caption: [
          "자기소개와 클라우드·웹·데이터 분야의 프로젝트 경험 및 기술 역량 소개",
          "상단 메뉴를 통해 About, Projects, Skills, Experience, Contact 섹션으로 이동",
        ],
      },
      {
        src: "/project-images/portfolio-page/portfolio-projectdetails.png",
        alt: "프로젝트 개요와 기능별 이미지, 외부 링크를 제공하는 상세 화면",
        title: "프로젝트 상세 페이지",
        caption: [
          "프로젝트 개요와 주요 기능을 이미지·캡션으로 소개",
          "GitHub 및 데모 링크를 연결하고 담당 역할, 진행 기간, 기술 스택을 제공",
        ],
      },
    ],
    features: [
      "Next.js App Router를 활용해 프로젝트 목록 및 동적 상세 페이지 구현",
      "재사용 가능한 React 컴포넌트와 TypeScript 기반 프로젝트 데이터 구조 설계",
      "환경변수와 배포 환경에 따라 특정 프로젝트의 노출 및 상세 페이지 접근 제어",
      "GitHub 및 프로젝트 데모 등 외부 링크를 연결해 프로젝트 접근성 강화",
      "Netlify를 활용해 웹사이트를 배포하고 콘텐츠 변경 사항을 지속적으로 반영",
    ],
    githubUrl: "https://github.com/lulu010223/luluPortfolio",
    demoUrl: "https://iamlulu.netlify.app/",
    visible: true,
  },
  {
    title: "Mac AutoClicker 앱",
    slug: "autoclicker",
    period: "개인 프로젝트",
    role: "macOS 자동화 앱 개발",
    summary:
      "Python 기반으로 macOS에서 특정 시간에 좌표 클릭을 수행하는 예약 클릭 자동화 앱입니다.",
    techStack: ["Python", "Tkinter", "Quartz", "PyInstaller", "macOS"],
    features: [
      "Tkinter 기반 GUI 구현",
      "macOS Quartz 이벤트를 활용한 좌표 클릭",
      "서버 시간 기반 예약 클릭",
      "반복 클릭 횟수 설정",
      "PyInstaller를 활용한 macOS 앱 패키징",
    ],
    githubUrl: "https://github.com/lulu010223/AutoClicker-Mac",
    demoUrl: "",
    visible: false,
  },
];

export const visibleProjects = projects.filter((project) => {
  if (project.slug === "autoclicker") {
    return showAutoClicker;
  }

  return project.visible !== false;
});

export function getVisibleProjectBySlug(slug: string) {
  return visibleProjects.find((project) => project.slug === slug);
}
