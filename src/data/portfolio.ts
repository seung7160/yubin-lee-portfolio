import type { ContentBlock, ImageMedia, Project, Section } from '../types';
import {createdVisuals} from './visuals';
export const identity={name:'YUBIN LEE',role:'AI CONTENT MARKETING DESIGNER',profileHeading:'기획에서 제작까지, 아이디어를 직접 구현하는 디자이너 이유빈입니다.',profileIntro:['그래픽 디자인, 영상 제작, 콘텐츠 기획을 기반으로 생성형 AI와 코딩을 활용해 표현의 범위를 확장하고 있습니다.','새로운 기술을 단순히 사용하는 것에 그치지 않고, 목적에 맞는 제작 방식을 탐색하고 실질적인 결과물로 연결하는 것을 중요하게 생각합니다.'],philosophy:'하나의 아이디어는 또 다른 아이디어의 시작이 됩니다. 기획과 제작, 실험과 개선을 반복하며 새로운 가능성을 발견합니다.',info:[{label:'Birth',value:'2002. 05. 14'},{label:'Location',value:'Paju, Korea'},{label:'Education',value:'인덕대학교 멀티미디어디자인 (졸업 예정)'},{label:'Contact',value:'saveslot0620@gmail.com'}],skills:['Ae','Pr','Ps','Ai','Blender','AI Workflow'],interests:['Generative AI','Game','Motion','Branding'],resume:{url:null as string|null},contact:{email:'saveslot0620@gmail.com' as string|null,links:[{label:'Instagram · SAVE SLOT',href:'https://www.instagram.com/saveslot0_0/'}] as {label:string;href:string}[]}};
export const sections:Section[]=[
{id:'profile',label:'Profile',icon:'profile',eyebrow:'ABOUT',intro:'기획에서 제작까지.'},
{id:'e-commerce',label:'E-commerce',icon:'ecommerce',eyebrow:'SELECTED WORK',intro:'상품과 사람을 연결하는 디자인.'},
{id:'advertising',label:'Advertising',icon:'advertising',eyebrow:'CAMPAIGNS',intro:'메시지를 시각적인 언어로.'},
{id:'films',label:'Films',icon:'films',eyebrow:'MOVING IMAGE',intro:'아이디어가 움직이는 장면들.'},
{id:'save-slot',label:'SAVE SLOT',icon:'saveslot',eyebrow:'INSTAGRAM · GAME CURATION',intro:'게임 큐레이션 인스타그램 계정.'},
{id:'last-rescue',label:'LAST RESCUE',icon:'lastrescue',eyebrow:'POKÉMON FAN GAME',intro:'직접 만든 포켓몬 팬 게임.'},
{id:'process',label:'Process',icon:'process',eyebrow:'SAVE SLOT / CONTENT WORKFLOW',intro:'게임 큐레이션 콘텐츠를 만드는 과정.'},
{id:'resume',label:'Resume',icon:'resume',eyebrow:'BACKGROUND',intro:'경험과 역량.'},
{id:'contact',label:'Contact',icon:'contact',eyebrow:'LET’S CONNECT',intro:'다음 이야기를 함께.'}];
const blank=(alt:string,layout?:ImageMedia['layout']):ImageMedia=>({kind:'image',alt,layout});
const process:ContentBlock[]=[{kind:'text',heading:'기획 의도',body:'목표와 타깃을 정의하고 핵심 메시지와 정보의 우선순위를 정리합니다. 프로젝트별 상세 기획은 추후 등록합니다.'},{kind:'gallery',heading:'시안 및 수정 과정',items:[blank('초기 시안'),blank('수정 시안')]},{kind:'text',heading:'검토와 개선',body:'시안을 비교하고 구성, 메시지, 사용성을 점검합니다. 실제 수정 기록을 이곳에 정리합니다.'}];
const aiWorkflow:ContentBlock[]=[{kind:'text',heading:'AI 활용 과정',body:'기획 → 탐색 → 제작 → 검토의 흐름에서 AI를 활용한 범위와 직접 판단하고 수정한 내용을 기록합니다.'},{kind:'gallery',heading:'Before / After',items:[blank('AI 활용 전'),blank('검토 및 수정 후')]},{kind:'text',heading:'활용 도구와 판단',body:'실제 사용 도구, 프롬프트와 수정 과정은 확인 가능한 제작 자료를 바탕으로 추가합니다.'}];
function draft(id:string,section:Project['section'],title:string,subtitle:string,type:string):Project{return{id,section,title,subtitle,type,cover:blank(title+' 대표 이미지'),lead:blank(title+' 결과물'),overview:subtitle,scope:['AI','DESIGN'],result:[{kind:'gallery',heading:'최종 결과물',items:[blank(title+' 결과물 01'),blank(title+' 결과물 02')]}],process,aiWorkflow};}
export const projects:Project[]=[
{...draft('commerce-01','e-commerce','First Night Box','첫날밤 박스 · 이사 첫날밤을 위한 생활용품 세트 · 가상 상품 기획','PRODUCT DETAIL'),role:'상품 기획 · 가격 설계 · 상세페이지',period:'2026.11',tools:['Illustrator','Excel','AI'],overview:'이사 첫날밤이라는 한 장면을 중심으로 생활용품을 구성한 가상 상품입니다. 상품 기획과 가격 설계를 상세페이지의 정보 흐름으로 연결합니다.',...createdVisuals.firstNight},
{...draft('commerce-02','e-commerce','Picnic Light Kit','퇴근 피크닉 원백 · AI 상품 이미지 11컷과 상세페이지 · 개인 컨셉 작업','PRODUCT DETAIL'),...createdVisuals.picnic},
{...draft('advertising-01','advertising','Awareness','첫날밤 박스 · 이사 상황에 공감하는 인지도용 광고','CAMPAIGN 01'),overview:'브랜드 인지 및 관심 유도',...createdVisuals.awareness},
{...draft('advertising-02','advertising','Conversion','첫날밤 박스 · 구성과 가격 기획안을 강조한 전환용 광고','CAMPAIGN 02'),overview:'상품 구성 확인 및 행동 유도',...createdVisuals.conversion},
{...draft('film-01','films','Unleash the Dew','Mountain Dew · 20초 제품 광고','FILM 01'),
  lead:{kind:'video',title:'Mountain Dew — Unleash the Dew',src:'media/films/mountain-dew.mp4',poster:'media/films/mountain-dew-poster.jpg',mimeType:'video/mp4'},
  cover:{kind:'image',alt:'Unleash the Dew 제품과 슬로건이 표시된 마지막 장면',src:'media/films/mountain-dew-poster.jpg'},
  facts:[['형식','제품 광고 · 24fps'],['러닝타임','20초'],['작업 시기','2026.12'],['역할','기획 · 제작'],['사용 도구','생성형 AI'],['작업 설명','캔 개봉과 탄산 분사, 자전거 주행, 마지막 제품 컷으로 이어지는 20초 광고를 기획하고 제작했습니다.']]},
{...draft('film-02','films','AI 활용 영상','금동 봉황모양 꾸미개 · 고구려 유물을 소재로 한 AI 영상','FILM 02'),
  lead:{kind:'video',title:'AI 활용 영상 — 금동 봉황모양 꾸미개',src:'media/films/bonghwang.mp4',poster:'media/films/bonghwang-poster.jpg',mimeType:'video/mp4'},
  cover:{kind:'image',alt:'AI 활용 영상 대표 장면',src:'media/films/bonghwang-poster.jpg'},
  facts:[['형식','AI 영상 · 1920×1080 · 30fps'],['러닝타임','1분 9초'],['작업 시기','2026.11'],['역할','기획 · 편집'],['사용 도구','생성형 AI · After Effects'],['작업 설명','고구려 금동 봉황모양 꾸미개를 소재로, 생성형 AI로 만든 장면에 내레이션과 BGM을 더해 After Effects에서 편집했습니다.']]},
{...draft('film-03','films','소개팅 대타','숏드라마 · 기획부터 편집, 사운드까지 직접 제작','FILM 03'),
  lead:{kind:'video',title:'숏드라마 — 소개팅 대타',src:'media/films/sogaeting.mp4',poster:'media/films/sogaeting-poster.jpg',mimeType:'video/mp4'},
  cover:{kind:'image',alt:'숏드라마 소개팅 대타 대표 장면',src:'media/films/sogaeting-poster.jpg'},
  facts:[['형식','숏드라마 · 1920×1080 · 30fps'],['러닝타임','2분 42초'],['작업 시기','2026.06 · 과제'],['역할','촬영을 제외한 전 과정 (기획 · 디렉팅 · 영상 편집 · 사운드 편집)'],['사용 도구','Premiere Pro · After Effects'],['작업 설명','숏드라마를 직접 만들어 보고 싶어 시작한 과제입니다. 촬영을 제외한 기획, 디렉팅, 편집, 사운드까지 전 과정을 맡았습니다.']]},
{...draft('film-04','films','하나의 빛, 여러 세계','One Light, Many Worlds · 모션그래픽 쇼릴','FILM 04'),
  lead:{kind:'video',title:'하나의 빛, 여러 세계',src:'media/films/one-light-many-worlds.mp4',poster:'media/films/one-light-many-worlds-poster.jpg',mimeType:'video/mp4'},
  cover:{kind:'image',alt:'푸른 산 앞에서 한 줄기 빛이 보이는 하나의 빛, 여러 세계 오프닝',src:'media/films/one-light-many-worlds-poster.jpg'},
  facts:[['형식','모션그래픽 · 3840×2160 · 23.98fps'],['러닝타임','53초'],['작업 시기','2026.11'],['역할','기획 · 제작'],['사용 도구','Claude Code · After Effects'],['수상','2026 국제사이버디자인트렌드공모전 특선'],['작업 설명','대학에 들어와 마주한 낯섦과 두려움을 눈앞에 놓인 산으로 표현했습니다. 한 줄기 빛을 따라 산을 오르는 여정에 그동안 만든 작업을 하나씩 배치해, 두려움을 넘어 표현의 세계를 넓혀 온 과정을 하나의 쇼릴로 엮었습니다.']]},
draft('save-slot','save-slot','SAVE SLOT','게임 큐레이션 인스타그램 계정','INSTAGRAM'),
draft('last-rescue','last-rescue','LAST RESCUE','포켓몬 팬 게임','FAN GAME')];
export const workflow=[{number:'01',title:'Structure',korean:'구조화',body:'목적을 파악하고 제작 방향을 설계합니다.'},{number:'02',title:'Execution',korean:'실행',body:'아이디어를 실제로 작동하는 결과물로 구현합니다.'},{number:'03',title:'Refinement',korean:'개선',body:'결과물을 분석하고 더 나은 제작 방식을 탐색합니다.'}];
