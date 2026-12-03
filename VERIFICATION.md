# 검수 기록 — 2026-12-02

## 최종 결과

- React + Vite + TypeScript + Motion. 프로덕션 빌드 성공.
- Node 단위 테스트 4/4 통과.
- Playwright 개발 서버 테스트 6/6 통과.
- 최종 빌드의 로컬 preview(127.0.0.1:4174)에서 Playwright 6/6 통과.
- 모든 브라우저 테스트에 pageerror / console.error 수집을 적용했으며 오류 0건.
- 작품 사진·영상 요청 없음. 브랜딩 에셋은 로컬 경로에서 정상 로드.
- Computer Use / CUA를 사용하지 않았습니다. 브라우저 검수는 코드 기반 Playwright 자동 테스트입니다.

## 확인한 동작

| 항목 | 결과 |
|---|---|
| 첫 진입 시 창 닫힘 | 통과 |
| 아이콘 9개 열기 및 기존 창 교체 | 통과. 동시에 dialog 1개 |
| 확대·복원·닫기·ESC·닫은 뒤 실행 아이콘으로 포커스 복귀 | 통과 |
| E-commerce 필터, 프로젝트 개요와 오른쪽 정보 영역 | 통과 |
| Result / Process / AI Workflow와 직접 URL·새로고침 | 통과 |
| 상세페이지 빈 영역과 내부 독립 스크롤 | 통과. 바탕화면 스크롤 0 |
| 광고 C01 / C02 전환 및 동일 창 확대 화면 | 통과 |
| 프로젝트 사진·영상 미등록, 브랜딩 이미지 정상 표시 | 통과 |
| 모바일 전체 화면 창과 가로 넘침 | 320×568, 390×844, 768×1024에서 통과 |
| 모바일 Tab / Shift+Tab 포커스 순환 | 통과 |
| 동작 줄이기와 잘못된 URL | 통과 |
| PC / 모바일 시각 검수 | 캡처 확인. 홈·목록·상세·Profile 확인 |

## 수정한 문제

- 모바일에서 숨겨진 확대 버튼이 포커스 순환에 포함되던 문제를 수정했습니다. 실제로 표시되는 요소만 포커스 대상에 넣습니다.
- 모바일 궤적은 제공된 모바일 SVG의 원래 장식 요소로 연결해 제목·부제와 겹치지 않도록 맞췄습니다.
- 제목의 기울임이 폴백 글꼴에서 적용되지 않던 문제를 수정했습니다.

## 변경 파일

- src/App.tsx
- src/styles.css
- src/data/portfolio.ts
- src/types.ts
- src/lib/routes.ts
- src/components/Content.tsx
- src/components/Media.tsx
- tests/routes.test.ts
- tests/browser/portfolio.spec.ts
- public/assets/desktop/ : 제공된 아이콘·워드마크·브랜딩 그래픽
- README.md, VERIFICATION.md

수정 전 코드는 .local/before-source-desktop-20261202/에 보관했습니다. 제공 원본 자산과 원본 AI는 변경하지 않았습니다.

## 검수 캡처

- .local/source-desktop-home.png
- .local/source-desktop-commerce.png
- .local/source-desktop-project.png
- .local/source-mobile-home.png
- .local/source-mobile-profile.png
- .local/source-mobile-project.png

## 남은 범위

- 사진과 실제 영상은 사용자 요청에 따라 미등록 상태입니다. native video 삽입 구조는 구현되어 있지만 실제 영상 재생은 이번 버전에서 확인하지 않았습니다.
- 이력서, 연락처, 학력, 경력과 성과는 공개 자료를 받은 뒤 등록해야 합니다.
- 본문은 로컬 Pretendard 우선이며 설치되지 않은 환경에서는 포함된 폴백 글꼴을 사용합니다. Acumin 폰트 파일은 포함하지 않았습니다.
- 새 원본 디자인은 Figma MCP 조회 한도가 소진되어, 같은 파일의 Desktop Bridge 구조·캡처와 보존한 제공 소스를 기준으로 구현했습니다.
- 결제, Git 작업, 외부 게시·배포, 백엔드·DB 추가는 수행하지 않았습니다.
