export const lastRescue={
  title:'LAST RESCUE',
  subtitle:'황혼의 구조대 · 브라우저 협동 팬 게임',
  playUrl:'https://last-rescue-private-seung27160.onrender.com/play',
  overview:'기존 PMD 웹 팬 게임의 코드와 리소스를 바탕으로, 실시간 협동 원정과 구조·귀환 흐름을 수정·개발한 개인 게임 프로젝트입니다.',
  preview:{kind:'image' as const,src:'media/last-rescue-v01/departure.jpg',alt:'황혼의 구조대 개발판에서 두 대원이 구조 원정 출발에 동의하는 실제 화면'},
  gallery:[
    {kind:'image' as const,src:'media/last-rescue-v01/story.jpg',alt:'황혼의 구조대 개발판의 보스와 대화 연출 화면',caption:'로컬 개발판의 이야기·전투 연출 캡처'},
  ],
  controls:[['WASD','이동'],['Shift','달리기'],['F','대화 · 출입'],['I','가방'],['Tab / Esc','메뉴 · 닫기']],
  facts:[['형식','브라우저 실시간 협동 RPG'],['구성','1~5인 플레이 · 닉네임과 방 코드로 참가'],['개발 기반','JavaScript · Colyseus · Node.js'],['제작 방식','오픈소스 기반 시스템 수정 · 콘텐츠 개발']],
};
