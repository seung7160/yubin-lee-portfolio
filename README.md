# YUBIN LEE — Personal Desktop

React + Vite + TypeScript + Motion으로 구현한 로컬 포트폴리오 프로토타입입니다. Figma 이관본을 기준으로 홈, 9개 콘텐츠 창, 프로젝트 상세와 모바일을 구현했습니다.

## 실행

```powershell
cd D:\작업물_자동화\yubin-lee-portfolio
npm install
npm run dev -- --port 5174
```

개발 서버: http://127.0.0.1:5174/
기본 `npm run dev`는 5173을 사용합니다. 이미 사용 중이면 위처럼 5174를 지정합니다. 현재 작업 환경에는 의존성이 설치되어 있습니다.

```powershell
npm test
npm run build
npm run preview -- --port 4174
```

브라우저 자동 테스트는 실행 중인 서버 주소를 지정합니다.

```powershell
$env:E2E_BASE_URL='http://127.0.0.1:5174'
npm run test:e2e
```

## 현재 구현

- 최초 진입은 팝업 없는 홈입니다. 제공된 워드마크, 아이콘, 두 Möbius 그래픽과 스티커를 사용합니다.
- 아이콘 한 번 클릭으로 창을 열고, 다른 아이콘을 클릭하면 같은 창의 내용이 바뀝니다.
- 닫기, 확대·복원, ESC 닫기, 독립 스크롤, 전환 모션과 동작 줄이기를 지원합니다.
- 모바일·태블릿은 화면을 채우는 콘텐츠 창과 3열 홈 아이콘을 사용합니다.
- E-commerce 필터 → 프로젝트 개요 → Result / Process / AI Workflow → 긴 상세페이지.
- Advertising 캠페인 2개, 결과·과정·AI 탭과 동일 창의 확대 화면.
- Films, SAVE SLOT, LAST RESCUE, Profile, Process, Resume, Contact 전용 레이아웃.
- LAST RESCUE의 게임 화면은 미등록 상태입니다. 실제 실행 게임을 추가하지 않았습니다.

## 사진 제외 범위

사용자 요청에 따라 **First Night Box 등 프로젝트 내부 사진은 연결하지 않았습니다.** 프로젝트 카드, 상세, 갤러리, 광고, 프로필 사진, 영상은 빈 영역으로 표시합니다. 사이트를 구성하는 아이콘·워드마크·3D 그래픽·스티커는 유지합니다. 제공된 긴 상세페이지 사진 13개도 이 웹에 복사하지 않았습니다.

실제 이력서 파일, 개인 연락처, 생년월일, 경력·성과를 임의로 추가하지 않았습니다. 이력서와 연락처가 비어 있으면 해당 제어는 비활성 상태입니다. 실제 영상은 아직 없으므로 플레이어 재생은 이번 버전의 검수 대상이 아닙니다.

## 콘텐츠 수정

- `src/data/portfolio.ts`: 아이콘 순서, 소개, 프로젝트 제목·설명, 공개 연락처와 이력서.
- `src/types.ts`: 이미지, 영상, 텍스트, 갤러리, 링크 블록의 타입.
- `src/components/Content.tsx`: 섹션별 레이아웃과 프로젝트 상세.
- `src/components/Media.tsx`: 미등록 상태, 이미지, native video와 파일 오류 표시.
- `src/App.tsx`: 홈, 창, 탐색과 키보드 포커스.
- `src/styles.css`: 색상과 PC·모바일 스타일.
- `public/assets/desktop/`: 이번 원본 디자인에서 사용한 브랜딩 에셋만 포함.

사진을 추가할 때 `ImageMedia.src`에 `assets/projects/...`처럼 public 기준 경로를 넣습니다. 값이 없으면 빈 영역을 유지합니다. 영상은 `VideoMedia.src`에 로컬 경로나 외부 https URL을 넣고 필요하면 `poster`, `captions`, `mimeType`을 지정합니다. 소스가 등록되어야 native video가 생성됩니다. 외부 링크는 http(s), mailto, tel만 허용합니다.

`assetUrl`이 Vite BASE_URL을 적용하므로 로컬, 루트 배포, 하위 경로의 정적 에셋을 지원합니다. 외부 미디어 주소는 그대로 유지합니다. `vite.config.ts`의 base는 `./`입니다. 결과물과 제작 과정은 각 프로젝트의 `result`, `process`, `aiWorkflow` 배열로 분리되어 있습니다.

첫 프로젝트 화면은 오른쪽 설명 영역을 유지합니다. 이후 갤러리는 전체 너비를 사용합니다. 모바일에서는 설명을 이미지 아래에 배치합니다.

## 원본과 이전 버전

- Figma: https://www.figma.com/design/qJqMFQ24DQFt9Vr447Pilh
- 제공 소스 보존·인계: `D:\작업물_자동화\YUBIN_LEE_SOURCE_IMPORT_20261202`
- 수정 전 코드 보관: `.local/before-source-desktop-20261202/`
- 이번 검수 캡처: `.local/source-*.png`
- 검수 내역: `VERIFICATION.md`

기존 public의 이전 그래픽 파일은 보존했으며 현재 화면에서 사용하지 않습니다. 원본 AI·Blender·개인 텍스트 JSON은 public에 복사하지 않았습니다. 본문은 로컬 Pretendard를 우선 사용하고, 미설치 환경은 포함된 Inter / Noto Sans KR로 표시합니다. Acumin 원본 폰트는 배포 파일에 포함하지 않았고 워드마크는 윤곽선 SVG입니다.

백엔드·DB·유료 API는 사용하지 않습니다. Git 저장소 생성·연결, 인터넷 게시와 배포는 하지 않았습니다.
