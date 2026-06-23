export type Project = {
  title: string;
  slug: string;
  summary: string;
  period: string;
  role: string;
  techStack: string[];
  images?: {
    src: string;
    alt: string;
    title: string;
    caption: string[];
  }[];
  features: string[];
  githubUrl: string;
  demoUrl: string;
  visible: boolean;
};

export const showAutoClicker =
  process.env.NEXT_PUBLIC_SHOW_AUTOCLICKER === "true";

export const projects: Project[] = [
  {
    title: "영화관 클라우드 플랫폼",
    slug: "movie-platform",
    period: "2025.02.07 - 2025.02.27",
    role: "IVS 라이브 서비스 구현, 발표 자료 제작 및 발표",
    summary:
      "국내 최대 영화관 체인 CGV의 모바일, 웹 어플리케이션을 위한AWS 기반 클라우드 인프라 구축 프로젝트",
    techStack: [
      "AWS IVS",
      "MediaConvert",
      "MediaLive",
      "MediaPackage",
      "CloudFront",
      "S3",
      "Lambda",
      "DynamoDB",
      "EventBridge",
      "SNS",
      "API Gateway",
      "EKS",
      "ECR",
      "Terraform",
      "Docker",
      "Kubernetes",
      "Jenkins",
      "ArgoCD",
      "Karpenter",
      "Prometheus",
      "Grafana",
      "Slack",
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
          "AWS Interactive Vedeo Service 기반 라이브 스트리밍 서비스",
        ],
      },
    ],
    features: [
      "AWS IVS 라이브 채널 기반 실시간 시사회 스트리밍 서비스 플로우 설계",
      "API Gateway와 Lambda를 통해 관리자 입력 데이터를 DynamoDB에 저장하고 IVS 생성 Lambda로 연결",
      "EventBridge를 활용해 시사회 알림 Lambda, 종료된 시사회 삭제 Lambda, SNS 이메일 발송 흐름 구성",
      "시사회 종료 후 DynamoDB 백업 테이블에 스트리밍 데이터를 저장하는 운영 흐름",
      "S3, DataSync, MediaConvert, MediaLive, MediaPackage, CloudFront 기반 광고 동기화 송출 구조 설계",
    ],
    githubUrl: "https://github.com/orgs/low-cost-chill-guy",
    demoUrl: "https://www.youtube.com/watch?v=PFDu9vi0sTw",
    visible: true,
  },
  {
    title: "블로그형 웹 애플리케이션",
    slug: "blog-app",
    period: "2024.05 - 2024.09",
    role: "프론트엔드 개발",
    summary: "일상 공유를 위한 블로그형 웹 애플리케이션 개발 프로젝트",
    techStack: ["React", "JavaScript", "HTML", "CSS", "AWS S3", "GitHub"],
    images: [
      {
        src: "/project-images/zogakzip/mainpage.png",
        alt: "블로그형 웹 애플리케이션 메인 화면",
        title: "",
        caption: [
          "그룹 단위로 추억을 모아 관리하는 블로그형 웹 애플리케이션",
          "최신순·게시글 많은순·공감순·획득 배지순 정렬 지원",
          "그룹명 검색, 공감 보내기, 그룹별 추억 목록 조회 흐름을 중심으로 화면 구성",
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
    period: "2023.03 - 2023.06",
    role: "데이터 전처리 및 분석 기능 개발",
    summary:
      "Python을 활용해 식품 상품 데이터를 전처리하고, 검색·시각화·추천 기능을 구현한 데이터 분석 프로젝트입니다.",
    techStack: ["Python", "NumPy", "Pandas", "CSV", "Data Visualization"],
    images: [
      {
        src: "/project-images/data-analytics/1.png",
        alt: "선택한 식품 상품의 영양 정보와 데이터 시각화 대시보드",
        title: "상품 영양 정보 대시보드",
        caption: [
          "선택한 상품의 제조사, 식품 분류, 기준량, 감미료 정보 표시",
          "총 열량과 총 당류 시각화 및 분류별 제품 수와 감미료 사용 빈도 비교",
        ],
      },
      {
        src: "/project-images/data-analytics/2.png",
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
