import type {Media} from '../types';

export const saveSlotProcess={
  title:'SAVE SLOT',
  caseTitle:'무료 멀티게임 모음.zip',
  intro:'게임 정보를 읽고, 짧은 카피와 움직이는 캐러셀로 전달하는 제작 과정입니다. 실제 제작한 2026.12.03 무료 멀티 데모 모음의 자료를 사용했습니다.',
  channel:'https://www.instagram.com/saveslot0_0/',
  steps:[
    {number:'01',title:'Research & Copy',korean:'정보 검증과 기획',body:'공식 상점과 제작자 자료에서 게임명, 언어, 플레이 인원과 무료 데모 여부를 확인합니다. 모음집의 주제를 정하고, 표지 후킹과 게임별 두 줄 소개로 핵심을 압축합니다.',caption:'확정 후킹과 주제를 반영한 실제 표지',media:{kind:'image',src:'media/saveslot-process-v01/cover.jpg',alt:'친구야 지갑은 넣어둬 무료 멀티게임 모음.zip 실제 SAVE SLOT 표지'}},
    {number:'02',title:'Design & Edit',korean:'Figma에서 편집',body:'기존 1080×1350 캐러셀의 글꼴·배치·크롭 기준을 유지해 복제본을 편집합니다. 영상 구간은 외부에서 준비하고, Figma에서는 글자·로고·그래픽을 편집 가능한 레이어로 관리합니다.',caption:'실제 Figma 편집 결과 · 텍스트와 그래픽은 분리해 출력',overlay:'media/saveslot-process-v01/figma-overlay.png',media:{kind:'image',src:'media/saveslot-process-v01/final-poster.jpg',alt:'One Tank Trip Demo 소개의 실제 Figma 편집 결과'}},
    {number:'03',title:'Render & Review',korean:'합성과 최종 검수',body:'선정한 영상에 Figma 그래픽을 FFmpeg로 합성해 MP4와 GIF를 출력합니다. 해상도·길이·디코딩·움직임을 검사하고, 시작·중간·끝 프레임과 Figma 렌더를 비교합니다.',caption:'최종 MP4 · 1080×1350 · 6초 · 30fps',media:{kind:'video',src:'media/saveslot-process-v01/final-02.mp4',poster:'media/saveslot-process-v01/final-poster.jpg',title:'SAVE SLOT One Tank Trip Demo 최종 캐러셀 영상',mimeType:'video/mp4'}},
  ] satisfies {number:string;title:string;korean:string;body:string;caption:string;overlay?:string;media:Media}[],
};
