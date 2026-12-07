# Seungtae Kim · Personal Website

연구 포트폴리오, 기술 블로그, 브라우저 실험실을 담는 버전 0.1입니다. Astro는 페이지를 정적 HTML로 빌드합니다. Lab 앱은 일반 HTML/CSS/JavaScript로 작성하며 파일을 그대로 배포합니다.

## 내 컴퓨터에서 열기

1. [Node.js 24 LTS](https://nodejs.org/)와 [Git](https://git-scm.com/)을 설치합니다.
2. 터미널에서 저장소를 내려받고 개발 서버를 엽니다. Astro PR을 병합한 뒤에는 `git switch astro-starter` 줄을 생략해도 됩니다.

   ```bash
   git clone https://github.com/KRTEY/KRTEY.github.io.git
   cd KRTEY.github.io
   git switch astro-starter
   cd astro
   npm install
   npm run dev
   ```

3. 브라우저에서 터미널에 표시된 주소(기본값 `http://localhost:4321`)를 엽니다. 파일을 저장하면 화면에 반영됩니다. 서버를 종료하려면 터미널에서 Ctrl+C를 누릅니다.

배포 전에는 `npm run check`로 Astro·TypeScript 오류를 확인하고 `npm run build`로 `dist/`를 만듭니다. `npm run preview`는 그 결과물을 확인하는 명령입니다. 작업 중 만들어진 첫 `package-lock.json`을 커밋하면 이후에는 로컬과 CI에서 `npm ci`로 동일한 의존성을 설치할 수 있습니다.

## 어디를 고치면 되나요?

| 바꿀 내용 | 파일 또는 폴더 |
| --- | --- |
| Home, About, Research, Projects, Blog, Lab | `src/pages/` |
| 이름, 사이트 설명, 상단 메뉴 | `src/data/site.ts` |
| 헤더, 푸터, 전체 레이아웃 | `src/components/`, `src/layouts/BaseLayout.astro` |
| 색, 글꼴, 여백, 모바일 레이아웃 | `src/styles/global.css` |
| Markdown·MDX 원고 | `src/content/blog/` |
| Lab 목록과 카테고리 | `src/data/lab.ts` |
| 독립형 HTML 앱과 앱별 파일 | `public/lab-apps/` |
| GitHub Actions | `../.github/workflows/astro-pages.yml` |

About의 CV 요약과 Research의 논문 섹션은 공개할 상세 CV 및 논문 링크가 준비되면 페이지에서 편집합니다. 공통 색상과 글꼴은 `global.css`의 CSS 변수에 모여 있습니다. 앱은 자기 폴더 안에서 CSS와 JavaScript를 관리합니다. 서로 다른 앱에서 같은 요소를 반복해서 쓰게 되면 `public/lab-apps/` 아래에 공용 자산 폴더를 두고 상대 경로로 불러올 수 있습니다.

## 블로그에 글 추가하기

`src/content/blog/my-first-note.md`를 만들고 파일 상단에 아래 정보를 적습니다. 저장하면 글 목록과 상세 페이지가 자동으로 생깁니다. 같은 파일명 규칙으로 `.mdx`도 쓸 수 있습니다. MDX가 필요할 때만 Astro 컴포넌트를 가져오세요.

```markdown
---
title: 나의 첫 연구노트
description: 목록에 표시할 한 줄 요약입니다.
published: "2026-12-07"
---

## 관찰한 내용

본문을 작성합니다.
```

## Lab에 HTML 앱 추가하기

1. `public/lab-apps/my-demo/` 폴더를 만들고 AI가 생성한 HTML을 `index.html`로 저장합니다.
2. CSS, JavaScript, 이미지가 따로 있다면 같은 폴더 안에 둡니다. HTML에서 `./style.css`, `./script.js`처럼 상대 경로로 연결합니다. 예제처럼 CSS와 JavaScript가 HTML에 들어 있어도 됩니다.
3. `src/data/lab.ts`의 `labApps` 배열에 `{ slug: 'my-demo', category: 'finance', title: '내 실험', description: '한 줄 설명' }`을 추가합니다. `slug`는 폴더명과 같아야 합니다. Science, Finance, AI & Coding 중 앱을 추가한 카테고리부터 표시됩니다.
4. 개발 서버에서 Lab 목록을 열어 링크, 모바일 화면, 조작 기능을 확인합니다. 사이트의 Lab으로 돌아가는 링크가 필요하면 `../../lab/`을 사용합니다.

원본 HTML은 Astro 문법으로 변환할 필요가 없습니다. 예제는 `public/lab-apps/diffusion/index.html`입니다. 앱 파일은 정적 사이트와 같은 출처에서 실행되므로 외부 전송, 추적, 외부 스크립트와 라이선스를 검토한 뒤 추가하세요.

## GitHub Pages 배포

1. `astro-starter` PR에서 변경을 검토하고 `main`에 병합할 준비를 합니다. PR과 스타터 브랜치의 Actions는 타입 검사와 정적 빌드를 실행합니다.
2. 전환 시점에 저장소의 [Settings → Pages](https://github.com/KRTEY/KRTEY.github.io/settings/pages)에서 **Build and deployment → Source → GitHub Actions**를 선택합니다. 기존 Jekyll 공개 사이트가 있다면 이 변경은 검토가 끝난 뒤에 진행합니다.
3. 기존 Jekyll 사이트를 Astro로 교체하기로 결정하면 Actions에서 **Deploy Jekyll site to Pages** 워크플로를 비활성화합니다. 이어서 **Settings → Secrets and variables → Actions → Variables**에서 `ASTRO_PAGES_ENABLED`를 `true`로 설정합니다. **Build and deploy Astro → Run workflow**에서 `main`을 실행합니다. 이후 `main`에 합쳐진 변경은 자동 배포됩니다.
4. Actions에서 배포 성공을 확인하고 [krtey.github.io](https://krtey.github.io/)를 엽니다. 이후에는 `main`에 합쳐진 변경이 자동 배포됩니다.

현재 저장소는 개인 도메인 루트에 배포되므로 `SITE_BASE` 기본값은 `/`입니다. 나중에 하위 경로에 올릴 때는 빌드 환경에 `SITE_BASE=/하위경로`를 설정하세요. 사이트 내부 링크는 이 값을 따릅니다.

## Cloudflare Pages로 옮기기

Cloudflare 대시보드에서 **Workers & Pages → Create → Pages → Connect to Git**을 선택하고 저장소와 운영 브랜치 `main`을 지정합니다. 루트 디렉터리는 `astro`, 프리셋은 **Astro**, 빌드 명령은 `npm run build`, 출력 폴더는 `dist`입니다. 빌드 환경에 `NODE_VERSION=24`와 새 도메인을 가리키는 `SITE_URL`을 설정합니다. 정적 사이트는 현재 소스와 빌드 결과를 그대로 사용할 수 있습니다. 새 주소에서 동작을 확인한 후 운영 도메인을 연결합니다. [Cloudflare Pages 빌드 설정](https://developers.cloudflare.com/pages/configuration/build-configuration/)

## 공개 파일과 비밀 값

저장소, 브라우저 코드, 빌드 결과물은 공개된다고 생각하고 관리합니다. `.env` 계열과 일부 키 파일은 Git에서 무시하지만, 이미 추적 중인 파일과 과거 커밋은 별도로 확인해야 합니다. API 키, 비공개 CV, 사내 자료, 개인 정보는 커밋하거나 `public/`, 글, HTML, 브라우저 JavaScript에 넣지 마세요. 비밀 키가 필요한 기능은 별도의 서버에서 키를 보관하고 사용해야 합니다.

## 참고한 구조

| 참고 | 확인한 방식 | 이 사이트에 적용한 방식 |
| --- | --- | --- |
| [euiyun.com](https://euiyun.com/) | 홈에서 소개와 최근 글, 프로젝트·실험실로의 진입점을 제공합니다. | 이름과 연구 설명을 먼저 보여 주고 대표 글과 앱으로 연결합니다. |
| [geniuskey/science-books](https://github.com/geniuskey/science-books) | 과목별 `index.html`과 장별 HTML, 공용 `engine/`, 홈 전용 스타일·스크립트가 있습니다. 카탈로그와 과목 매니페스트에서 목차를 만들고, 공용 엔진이 검색·퀴즈·실험을 지원합니다. | Astro 공용 레이아웃, Lab 카탈로그, 앱별 폴더와 정적 페이지 경로를 사용합니다. |
| [geniuskey/vibe-coding](https://github.com/geniuskey/vibe-coding) | 루트 허브에서 주제별 슬라이드 폴더로 이동합니다. 상대 경로로 공용 CSS·JS 및 reveal.js를 연결하고, 각 덱에서 전용 버튼과 실습을 보강합니다. 덱을 추가할 때 카탈로그와 홈을 업데이트합니다. | 앱은 자체 `index.html`과 상대 경로를 사용하며, 목록은 `lab.ts`에서만 관리합니다. |

참고 저장소의 코드, 문구, 스타일, 이미지 및 슬라이드는 복사하지 않았습니다. SciBook은 코드 MIT·교재 CC BY 4.0, vibe-coding은 콘텐츠 CC BY-NC 4.0 기준을 명시합니다. [SciBook 라이선스](https://github.com/geniuskey/science-books/blob/main/LICENSE.md) · [vibe-coding 라이선스](https://github.com/geniuskey/vibe-coding/blob/main/LICENSE)
