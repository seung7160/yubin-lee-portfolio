import type {Media} from '../types';

export const saveSlotChannel='https://www.instagram.com/saveslot0_0/';

export const saveSlotPosts: {cover:string; title:string; url?:string}[]=[
  {cover:'post-01.jpg',title:'나만의 드레스 만들기',url:'https://www.instagram.com/saveslot0_0/p/DeJl4EwIAK0/'},
  {cover:'post-02.jpg',title:'요리 게임 모음.zip',url:'https://www.instagram.com/saveslot0_0/p/DebiVIDoIRq/'},
  {cover:'post-03.jpg',title:'명작 추리 게임 모음.zip',url:'https://www.instagram.com/saveslot0_0/p/Deq8dJSoJzZ/'},
  {cover:'post-04.jpg',title:'우정 파괴 게임 모음.zip',url:'https://www.instagram.com/saveslot0_0/p/DfRwA7aEvLq/'},
  {cover:'post-05.jpg',title:'괴담 조사하는 알바, 이거 산재 되나요?',url:'https://www.instagram.com/saveslot0_0/p/DfhGrC9kspe/'},
  {cover:'post-06.jpg',title:'용사를 구하러 갔는데 전부 망가져 있었다',url:'https://www.instagram.com/saveslot0_0/p/DfrU8qrIMdb/'},
  {cover:'post-07.jpg',title:'수인 미용실 오픈!',url:'https://www.instagram.com/saveslot0_0/p/DetmNwwoHUN/'},
  {cover:'post-08.jpg',title:'13년 만에 돌아온 GTA6',url:'https://www.instagram.com/saveslot0_0/p/Df42GopEkBw/'},
  {cover:'post-09.jpg',title:'집에 있는 사람들 중 인간이 아닌 무언가가 있다',url:'https://www.instagram.com/saveslot0_0/p/DgCoIr0IJxO/'},
  {cover:'post-10.jpg',title:'이게 다 무료라고? 스팀 무료 게임 모음.zip',url:'https://www.instagram.com/saveslot0_0/p/DeMHM2UIAGC/'},
  {cover:'post-11.jpg',title:'친구랑 고기 잡으러 갔다가 배에 뭔가 올라탔다',url:'https://www.instagram.com/saveslot0_0/p/Dg9qXYsIEHs/'},
  {cover:'post-12.jpg',title:'5년 만에 돌아온 도깨비 · 새 인게임 영상 공개',url:'https://www.instagram.com/saveslot0_0/p/DhC1KUgoLQc/'},
];

export const saveSlotProcess={
  title:'SAVE SLOT',
  caseTitle:'무료 멀티게임 모음.zip',
  date:'2026.12.03',
  channel:'https://www.instagram.com/saveslot0_0/',
  steps:[
    {number:'01',korean:'정보 확인',body:'공식 상점에서 무료 여부, 지원 언어, 플레이 인원을 확인하고 표지 문구와 게임별 소개를 썼습니다.',caption:'완성한 모음집 표지',media:{kind:'image',src:'media/saveslot-process-v01/cover.jpg',alt:'친구야 지갑은 넣어둬 무료 멀티게임 모음.zip 실제 SAVE SLOT 표지'}},
    {number:'02',korean:'캐러셀 편집',body:'Figma에서 기존 캐러셀 틀을 사용해 글자, 로고, 그래픽을 편집하고 별도 레이어로 내보냈습니다.',caption:'Figma 편집 화면',overlay:'media/saveslot-process-v01/figma-overlay.png',media:{kind:'image',src:'media/saveslot-process-v01/final-poster.jpg',alt:'One Tank Trip Demo 소개의 실제 Figma 편집 결과'}},
    {number:'03',korean:'합성·검수',body:'영상에 Figma 그래픽을 합성하고, 시작·중간·끝 프레임과 실제 재생 상태를 확인했습니다.',caption:'최종 MP4 · 1080×1350 · 6초',media:{kind:'video',src:'media/saveslot-process-v01/final-02.mp4',poster:'media/saveslot-process-v01/final-poster.jpg',title:'SAVE SLOT One Tank Trip Demo 최종 캐러셀 영상',mimeType:'video/mp4'}},
  ] satisfies {number:string;korean:string;body:string;caption:string;overlay?:string;media:Media}[],
};
