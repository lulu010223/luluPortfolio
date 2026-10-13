# 노현민 포트폴리오

React, Next.js, TypeScript, Tailwind CSS 기반의 개인 포트폴리오 웹사이트입니다. 

## 기술 스택

- Next.js App Router
- TypeScript
- Tailwind CSS
- React

## 실행 방법

```bash
npm install
npm run dev
```

브라우저에서 `http://localhost:3000`으로 접속합니다.

## 주요 구조

```text
src/
  app/
    page.tsx
    projects/[slug]/page.tsx
    globals.css
  components/
    Badge.tsx
    Header.tsx
    ProjectCard.tsx
    SectionHeading.tsx
  data/
    projects.ts
```

## 프로젝트 데이터 수정 방법

프로젝트 목록과 상세 페이지 데이터는 `src/data/projects.ts`에서 관리합니다.

새 프로젝트를 추가하려면 `projects` 배열에 다음 필드를 가진 객체를 추가합니다.

- `title`
- `slug`
- `summary`
- `period`
- `role`
- `techStack`
- `images` 선택 항목
- `features`
- `githubUrl`
- `demoUrl`
- `visible`

`slug` 값은 상세 페이지 경로에 사용됩니다. 예를 들어 `slug: "movie-platform"`이면 상세 페이지는 `/projects/movie-platform`입니다.

## 프로젝트 숨김/노출 제어

특정 프로젝트의 공개 여부를 환경변수로 제어할 수 있도록 구현했습니다.

- 환경변수 설정에 따라 Projects 목록 노출 여부를 제어합니다.

- 비공개 상태에서는 해당 프로젝트의 상세 페이지 접근을 제한하고 404 처리합니다.

- Preview와 Production 환경을 분리하여 프로젝트별 공개 범위를 관리합니다.

- Production 배포에서는 비공개 프로젝트가 노출되지 않도록 구성했습니다.

### Local 환경

로컬 개발 환경에서는 환경변수 설정을 통해 비공개 프로젝트를 확인할 수 있습니다.

### Vercel Preview 환경

Preview 환경에서는 필요한 경우 비공개 프로젝트를 확인할 수 있도록 환경변수를 별도로 설정합니다.

### Vercel Production 환경

Production 환경에서는 비공개 프로젝트가 목록 및 상세 페이지에 노출되지 않도록 설정합니다.


## Vercel 배포 방법

1. GitHub 저장소에 프로젝트를 업로드합니다.
2. Vercel에서 `Add New Project`를 선택합니다.
3. 해당 GitHub 저장소를 Import합니다.
4. Framework Preset이 `Next.js`인지 확인합니다.
5. 필요한 환경변수를 Preview와 Production 환경에 맞게 설정합니다.
6. Deploy를 실행합니다.

## 품질 확인

```bash
npm run lint
npm run build
```

린트와 빌드가 통과하면 배포 가능한 상태입니다.
