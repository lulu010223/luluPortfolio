# 노현민 포트폴리오

React, Next.js, TypeScript, Tailwind CSS 기반의 개인 포트폴리오 웹사이트입니다. 비전공에서 시작해 클라우드, 웹, 데이터 프로젝트를 직접 구현하며 성장한 신입 개발자의 방향성이 첫 화면에서 드러나도록 구성했습니다.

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

## AutoClicker 숨김/노출 제어

AutoClicker 프로젝트는 기본적으로 공개 포트폴리오에 표시되지 않습니다. 목록과 상세 페이지 접근은 환경변수 `NEXT_PUBLIC_SHOW_AUTOCLICKER`로 제어합니다.

```bash
NEXT_PUBLIC_SHOW_AUTOCLICKER=true
```

동작 방식은 다음과 같습니다.

- `NEXT_PUBLIC_SHOW_AUTOCLICKER=true`일 때만 Projects 목록에 표시됩니다.
- `NEXT_PUBLIC_SHOW_AUTOCLICKER=true`일 때만 `/projects/autoclicker` 상세 페이지에 접근할 수 있습니다.
- 값이 없거나 `false`이면 목록에서 숨겨지고 상세 페이지는 404 처리됩니다.
- Production 배포에서는 기본적으로 `false`로 가정합니다.

### Local 설정

로컬에서 AutoClicker를 확인하려면 프로젝트 루트에 `.env.local` 파일을 만들고 다음 값을 추가합니다.

```bash
NEXT_PUBLIC_SHOW_AUTOCLICKER=true
```

숨기려면 값을 삭제하거나 `false`로 변경합니다.

```bash
NEXT_PUBLIC_SHOW_AUTOCLICKER=false
```

### Vercel Preview 설정

Vercel 대시보드에서 프로젝트를 선택한 뒤 `Settings` → `Environment Variables`로 이동합니다.

- Key: `NEXT_PUBLIC_SHOW_AUTOCLICKER`
- Value: `true`
- Environment: `Preview`

이렇게 설정하면 Preview 배포에서만 AutoClicker 프로젝트를 확인할 수 있습니다.

### Vercel Production 설정

Production에서는 값을 추가하지 않거나 `false`로 설정합니다.

- Key: `NEXT_PUBLIC_SHOW_AUTOCLICKER`
- Value: `false`
- Environment: `Production`

## Vercel 배포 방법

1. GitHub 저장소에 프로젝트를 업로드합니다.
2. Vercel에서 `Add New Project`를 선택합니다.
3. 해당 GitHub 저장소를 Import합니다.
4. Framework Preset이 `Next.js`인지 확인합니다.
5. Production 환경에서는 `NEXT_PUBLIC_SHOW_AUTOCLICKER`를 설정하지 않거나 `false`로 둡니다.
6. Preview에서 AutoClicker를 확인하고 싶다면 Preview 환경에만 `NEXT_PUBLIC_SHOW_AUTOCLICKER=true`를 설정합니다.
7. Deploy를 실행합니다.

## 품질 확인

```bash
npm run lint
npm run build
```

린트와 빌드가 통과하면 배포 가능한 상태입니다.
