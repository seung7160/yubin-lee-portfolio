import type {Media} from '../types';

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
