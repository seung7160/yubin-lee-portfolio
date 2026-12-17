# YUBIN LEE — Personal Desktop

React + Vite + TypeScript + Motion으로 구현한 로컬 포트폴리오 프로토타입입니다. Figma 이관본을 기준으로 홈, 9개 콘텐츠 창, 프로젝트 상세와 모바일을 구현했습니다.

## 실행

```powershell
cd D:\작업물_자동화\yubin-lee-portfolio
npm install
npm run dev -- --port 5174
```

개발 서버: http://127.0.0.1:5174/
공개 체험의 로컬 임베드는 5174 포트에서 동작합니다. 현재 작업 환경에는 의존성이 설치되어 있습니다.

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
- PC 창은 왼쪽 아이콘을 남기고 화면을 넓게 사용합니다(기본 여백: 위 32px·오른쪽 28px·아래 28px·왼쪽 164px). 본문 16px, 보조 정보 12~15px이며 긴 내용을 창 높이에 맞춰 자동 축소하지 않습니다. 창 내부에서 스크롤합니다.
- E-commerce 필터 → 프로젝트 개요 → Result / Process / AI Workflow → 긴 상세페이지.
- Advertising 캠페인 2개, 결과·과정·AI 탭과 동일 창의 확대 화면.
- Films, SAVE SLOT, LAST RESCUE, Profile, Process, Resume, Contact 전용 레이아웃.
- Process는 SAVE SLOT의 실제 자료 검증 → Figma 편집 → FFmpeg 합성·검수 사례입니다. 실제 편집 오버레이와 완성 MP4를 표시합니다.
- Contact의 Instagram · SAVE SLOT 채널을 연결했습니다.
- LAST RESCUE를 열면 창 안에 실제 게임이 바로 표시됩니다. 로그인 없는 공개 체험으로 방을 만들거나 참가하며, 게임 화면 전체를 창 높이에 맞춰 표시합니다. 소개·조작법·출처는 ‘프로젝트 정보’에서 확인하고 게임으로 돌아올 수 있습니다. 체험 진행은 현재 서버 세션에서만 유지되며 계정 저장 기능은 사용하지 않습니다.

## 제작한 작품 이미지

빈 이미지 영역을 실제 제작물로 연결했습니다. Project 02는 Picnic Light Kit / 퇴근 피크닉 원백 개인 컨셉 작업입니다. AI 상품 사진 11컷(기존 2컷 + 신규 9컷), 대표 이미지, 860×9800px 상세페이지를 연결했습니다. 제공 원가표의 보냉백·돗자리·미니 랜턴·향 밴드와 안내 카드, 기획 가격 24,900원을 반영했습니다. 가격은 실제 판매 중인 유사 제품의 판매가를 참고해 책정했으며, 비교 가격과 추정 원가는 구분했습니다. First Night Box 광고는 인지도용·전환용 각각 피드(1080×1350), 스토리(1080×1920), 배너(1200×628)로 전개했습니다. 실제 시안과 AI 수정 전후를 담은 과정 보드 4장도 연결했습니다.

향수에 해당하는 FILM 01은 제외했습니다. 기존 FILM 02·03, SAVE SLOT, 사용자 제공 프로필 정보는 유지했습니다. 이력서 PDF와 프로필 사진은 미등록 상태입니다. 신규 상품과 광고는 개인 컨셉 작업이며 실판매·고객 의뢰·광고 집행 성과를 주장하지 않습니다.

## 콘텐츠 수정

- `src/data/portfolio.ts`: 아이콘 순서, 소개, 프로젝트 제목·설명, 공개 연락처와 이력서.
- `src/data/visuals.ts`: 신규 이미지, 갤러리, 상세페이지, 광고 규격과 실제 제작 과정.
- `src/data/saveslot.ts`: SAVE SLOT Process의 소개·단계·실제 이미지와 영상.
- `src/data/lastRescue.ts`: LAST RESCUE 실행 주소·조작법·소개.
- `src/components/LastRescueGame.tsx`: 게임 iframe, 로딩 표시, 진행을 유지하는 프로젝트 정보 패널. 로컬 게임 서버를 연결할 때만 `VITE_LAST_RESCUE_PLAY_URL`로 실행 주소를 바꿉니다.
- `src/types.ts`: 이미지, 영상, 텍스트, 갤러리, 링크 블록의 타입.
- `src/components/Content.tsx`: 섹션별 레이아웃과 프로젝트 상세.
- `src/components/Media.tsx`: 미등록 상태, 이미지, native video와 파일 오류 표시.
- `src/App.tsx`: 홈, 창, 탐색과 키보드 포커스.
- `src/styles.css`: 색상과 PC·모바일 스타일.
- `public/assets/desktop/`: 이번 원본 디자인에서 사용한 브랜딩 에셋만 포함.
- `public/media/portfolio-visuals-v01/`: 작품 JPG 18개, 출처와 파일 검증 정보. 이 중 첫날밤 박스 대표·전체 상세페이지 2개는 제공 원본입니다.
- `public/media/picnic-expansion-v02/`: 피크닉 사진 11개와 신규 레이아웃 4개, 파일 검증 정보, `PRICE_REFERENCES.md`의 가격 비교 근거. 사진은 순서대로 `src/data/visuals.ts`의 `picnicPhotos`에서 관리합니다. 5개 이상은 썸네일이 가로로 스크롤됩니다.

사진을 추가할 때 `ImageMedia.src`에 `assets/projects/...`처럼 public 기준 경로를 넣습니다. 값이 없으면 빈 영역을 유지합니다. 영상은 `VideoMedia.src`에 로컬 경로나 외부 https URL을 넣고 필요하면 `poster`, `captions`, `mimeType`을 지정합니다. 소스가 등록되어야 native video가 생성됩니다. 외부 링크는 http(s), mailto, tel만 허용합니다.

`assetUrl`이 Vite BASE_URL을 적용하므로 로컬, 루트 배포, 하위 경로의 정적 에셋을 지원합니다. 외부 미디어 주소는 그대로 유지합니다. `vite.config.ts`의 base는 `./`입니다. 결과물과 제작 과정은 각 프로젝트의 `result`, `process`, `aiWorkflow` 배열로 분리되어 있습니다.

첫 프로젝트 화면은 오른쪽 설명 영역을 유지합니다. 이후 갤러리는 전체 너비를 사용합니다. 모바일에서는 설명을 이미지 아래에 배치합니다.

## 원본과 이전 버전

- Figma: https://www.figma.com/design/qJqMFQ24DQFt9Vr447Pilh
- 제공 소스 보존·인계: `D:\작업물_자동화\YUBIN_LEE_SOURCE_IMPORT_20261202`
- 수정 전 코드 보관: `.local/before-source-desktop-20261202/`
- 이번 검수 캡처: `.local/source-*.png`
- 이미지 제작 검수: `docs/VISUALS_VERIFICATION.md`
- 창 크기·가독성·연결 검수: `docs/READABILITY_AND_CONNECTIONS.md`
- 창 내부 게임 실행 검수: `docs/EMBEDDED_GAME_VERIFICATION.md`
- 초기 구조 검수 기록: `VERIFICATION.md`
- 신규 이미지 편집 원본·PNG·실제 생성 프롬프트: `assets/production_images/portfolio-visuals-v01/`
- 피크닉 확장본 PNG·SVG·Illustrator AI·프롬프트: `assets/production_images/picnic-expansion-v02/` (기존 v01 보존)

기존 public의 이전 그래픽 파일은 보존했으며 현재 화면에서 사용하지 않습니다. 원본 AI·Blender·개인 텍스트 JSON은 public에 복사하지 않았습니다. 본문은 로컬 Pretendard를 우선 사용하고, 미설치 환경은 포함된 Inter / Noto Sans KR로 표시합니다. Acumin 원본 폰트는 배포 파일에 포함하지 않았고 워드마크는 윤곽선 SVG입니다.

포트폴리오는 정적 사이트이며 별도 백엔드·DB·유료 API를 추가하지 않았습니다. 게임은 기존 Render 서버의 공개 체험 경로(`/play`)를 사용합니다. 기존 계정용 로그인·저장 데이터와 체험 경로는 분리되어 있습니다. 기존 GitHub 저장소와 GitHub Pages의 main / gh-pages 배포 절차를 사용합니다. 공개 주소는 https://seung7160.github.io/yubin-lee-portfolio/ 입니다. 원본 AI와 제작 소스 폴더는 저장소에 포함하지 않습니다.
