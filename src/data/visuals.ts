import type {ContentBlock,ImageMedia,Project} from '../types';

const root='media/portfolio-visuals-v01/';
const image=(file:string,alt:string,layout?:ImageMedia['layout']):ImageMedia=>({kind:'image',src:root+file+'.jpg',alt,layout});
const gallery=(heading:string,items:ImageMedia[]):ContentBlock=>({kind:'gallery',heading,items});
const note=(heading:string,body:string):ContentBlock=>({kind:'text',heading,body});

const nightCover=image('first-night-cover','첫날밤 박스 상세페이지 대표 디자인');
const picnicCover=image('picnic-cover','피크닉 라이트 키트 대표 디자인');
const aiPicnic=image('picnic-ai-workflow','피크닉 키트 AI 이미지 생성과 제품 일관성 작업');
const aiNight=image('night-ai-workflow','첫날밤 박스 구성 사진의 국내형 소켓 수정 전후');
const adProcess=image('advertising-process','첫날밤 박스 인지도용·전환용 광고 비교와 규격 전개');
const campaignProcess:ContentBlock[]=[
  note('기획 의도','같은 가상 상품을 인지도와 행동 유도라는 서로 다른 목적에 맞춰 편집했습니다. 인지도용은 이사 상황의 공감 문구, 전환용은 9종 구성과 가격 기획안, CTA를 먼저 보여줍니다.'),
  gallery('실제 제작한 광고 시안',[adProcess]),
  note('규격 전개','피드 1080×1350, 스토리 1080×1920, 배너 1200×628에 맞춰 카피와 사진 위치를 각각 조정했습니다. 실제 광고 집행이나 성과를 주장하는 작업은 아닙니다.'),
];
const campaignAi:ContentBlock[]=[
  note('AI 활용 과정','기존 상세페이지의 사진과 신규 AI 구성 컷을 구분해 사용했습니다. 구성 컷은 9종의 식별 여부를 확인하고, 국내 대상 상품에 맞도록 멀티탭의 소켓과 플러그를 부분 수정했습니다.'),
  gallery('생성 시안과 수정본',[aiNight]),
  note('편집과 출력','사진 속에 카피를 생성하지 않고, 별도의 편집 가능한 SVG에서 타이포그래피와 레이아웃을 구성했습니다. Illustrator 원본과 웹용 JPG를 분리해 저장했습니다.'),
];

export const createdVisuals={
  firstNight:{
    cover:nightCover,lead:nightCover,
    gallery:[nightCover,image('first-night-flatlay','첫날밤 박스 9종 구성 컨셉 이미지'),image('awareness-feed','첫날밤 박스 인지도 광고'),image('conversion-feed','첫날밤 박스 전환 광고')],
    detail:image('first-night-detail','첫날밤 박스 전체 상세페이지','portrait'),
    result:[gallery('상품과 광고 전개',[image('first-night-flatlay','첫날밤 박스 구성 컨셉 이미지'),image('conversion-feed','구성과 가격을 강조한 전환용 광고')])],
    process:[note('상품 기획과 정보 구성','제공된 첫날밤 박스 상세페이지와 가격 기획안을 바탕으로 결과물을 연결했습니다. 가상 상품의 9종 구성과 27,900원은 제공된 기획안의 값입니다.'),gallery('광고로 확장한 메시지',[adProcess])],
    aiWorkflow:campaignAi,
  },
  picnic:{
    cover:picnicCover,lead:picnicCover,
    gallery:[picnicCover,image('picnic-hero','피크닉 키트 야외 메인 컨셉 사진'),image('picnic-flatlay','피크닉 키트 구성 컨셉 사진'),image('picnic-process','피크닉 키트 시안과 최종 레이아웃')],
    detail:image('picnic-detail','피크닉 라이트 키트 전체 상세페이지','portrait'),
    scope:['AI','DESIGN','CONTENT'],
    role:'컨셉 · 카피 · 레이아웃 / AI 보조 제작',period:'2026.12 · 개인 컨셉 작업',tools:['Image generation','SVG','Illustrator'],
    overview:'매트와 보냉백 두 가지를 하나의 무드로 묶은 가상 상품 상세페이지입니다. 이번 포트폴리오용으로 AI 상품 이미지를 제작하고 카피와 세로형 레이아웃을 구성했습니다. 실제 판매 상품이나 고객 의뢰 작업이 아닙니다.',
    result:[gallery('상품 이미지',[image('picnic-hero','야외 메인 컷'),image('picnic-flatlay','구성 컷')])],
    process:[note('기획 의도','세이지 체크와 아이보리 캔버스를 연결해 차분한 피크닉 무드를 설정했습니다. 확인되지 않은 무게·보냉 시간·가격 등의 수치를 넣지 않고 제품 구성과 시각적 분위기에 집중했습니다.'),gallery('시안 및 수정 과정',[image('picnic-process','사진에서 최종 카피와 레이아웃으로 이어지는 실제 시안')]),gallery('초기 시안과 최종 시안',[image('picnic-cover-study-a','영문 제품명을 앞세운 초기 레이아웃'),picnicCover])],
    aiWorkflow:[note('AI 활용 과정','메인 이미지를 만든 뒤 같은 제품을 참조해 구성 컷을 제작했습니다. 가방의 색과 손잡이, 매트의 체크를 유지하는 방향으로 프롬프트를 작성했습니다.'),gallery('제품 일관성과 편집',[aiPicnic]),note('제작 범위','상품 컨셉 이미지 2컷, 대표 표지, 860×5280px 상세페이지와 실제 시안 보드를 제작했습니다. 컵과 용기는 촬영 소품이며 상품 구성으로 제안하지 않았습니다.')],
  },
  awareness:{
    cover:image('awareness-feed','첫날밤 박스 인지도용 피드 광고'),lead:image('awareness-feed','첫날밤 박스 인지도용 피드 광고'),
    adFormats:{story:image('awareness-story','첫날밤 박스 인지도용 스토리 광고'),banner:image('awareness-banner','첫날밤 박스 인지도용 배너 광고')},
    process:campaignProcess,aiWorkflow:campaignAi,
    facts:[['프로젝트명','First Night Box / Awareness'],['광고 목적','가상 상품 인지도용 광고 시안'],['가정 타깃','이사를 앞두거나 준비하는 사람'],['핵심 메시지','상자는 쌓여도, 첫날밤은 가볍게.'],['제작 의도','이사 당일의 상황에 공감한 뒤 상품명을 기억하도록 구성'],['사용 도구','Image generation · SVG · Illustrator']],
  },
  conversion:{
    cover:image('conversion-feed','첫날밤 박스 전환용 피드 광고'),lead:image('conversion-feed','첫날밤 박스 전환용 피드 광고'),
    adFormats:{story:image('conversion-story','첫날밤 박스 전환용 스토리 광고'),banner:image('conversion-banner','첫날밤 박스 전환용 배너 광고')},
    process:campaignProcess,aiWorkflow:campaignAi,
    facts:[['프로젝트명','First Night Box / Conversion'],['광고 목적','구성 확인을 유도하는 가상 상품 광고 시안'],['가정 타깃','이사 당일 필요한 생활용품을 찾는 사람'],['핵심 메시지','하나씩 찾지 말고, 한 번에 꺼내세요.'],['제작 의도','9종 구성과 제공된 가격 기획안, CTA의 읽는 순서를 설계'],['사용 도구','Image generation · SVG · Illustrator']],
  },
} satisfies Record<string,Partial<Project>>;

export const workflowImages=[image('picnic-process','컨셉과 실제 레이아웃 시안'),aiPicnic,adProcess];
