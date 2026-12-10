import type {ContentBlock,ImageMedia,Project} from '../types';

const root='media/portfolio-visuals-v01/';
const image=(file:string,alt:string,layout?:ImageMedia['layout']):ImageMedia=>({kind:'image',src:root+file+'.jpg',alt,layout});
const gallery=(heading:string,items:ImageMedia[]):ContentBlock=>({kind:'gallery',heading,items});
const note=(heading:string,body:string):ContentBlock=>({kind:'text',heading,body});

const nightCover=image('first-night-cover','첫날밤 박스 상세페이지 대표 디자인');
const picnicImage=(file:string,alt:string,layout?:ImageMedia['layout']):ImageMedia=>({kind:'image',src:'media/picnic-expansion-v02/'+file+'.jpg',alt,layout});
const picnicCover=picnicImage('picnic-cover-v02','퇴근 피크닉 원백 대표 디자인');
const aiPicnic=picnicImage('picnic-ai-workflow-v02','피크닉 제품 참조 이미지와 새 장면의 실제 제작 과정');
const picnicProcess=picnicImage('picnic-process-v02','피크닉 사진 2컷에서 11컷으로 확장한 편집 과정');
const picnicPhotos=[
  picnicImage('picnic-full-kit','보냉백·돗자리·미니 랜턴·향 밴드와 안내 카드 전체 구성'),
  picnicImage('picnic-hero','피크닉 키트 야외 메인 컨셉 사진'),
  picnicImage('picnic-flatlay','보냉백과 접은 체크 매트의 스튜디오 사진'),
  picnicImage('picnic-bag-packshot','캔버스 보냉백 단독 외관'),
  picnicImage('picnic-bag-interior','뚜껑을 연 보냉백의 은색 안감'),
  picnicImage('picnic-mat-open','잔디 위에 네 모서리까지 펼친 체크 매트'),
  picnicImage('picnic-packed','벤치 위에 나란히 챙긴 가방과 접은 매트'),
  picnicImage('picnic-texture','캔버스·웨빙 손잡이·지퍼 소재 클로즈업'),
  picnicImage('picnic-in-use','강가에 매트를 펼치고 피크닉을 준비한 장면'),
  picnicImage('picnic-lantern-evening','해 질 무렵 매트 위에 켠 미니 랜턴'),
  picnicImage('picnic-band-card','향 밴드와 안내 카드 개별 구성 사진'),
];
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
    process:[note('상품 기획과 정보 구성','제공된 첫날밤 박스 상세페이지와 가격 기획안을 바탕으로 결과물을 연결했습니다. 가상 상품의 9종 구성과 27,900원은 제공된 기획안의 값입니다.'),note('가격 책정 근거','실제 판매 중인 유사 제품의 판매가를 참고해 가격을 책정했습니다. 비교 상품 가격과 추정 원가를 구분한 제공 원가표를 기준으로 기획 가격 27,900원을 적용했습니다.'),gallery('광고로 확장한 메시지',[adProcess])],
    aiWorkflow:campaignAi,
  },
  picnic:{
    cover:picnicCover,lead:picnicCover,
    gallery:picnicPhotos,
    detail:picnicImage('picnic-detail-v02','피크닉 라이트 키트 전체 상세페이지','portrait'),
    scope:['AI','DESIGN','CONTENT'],
    role:'컨셉 · 카피 · 레이아웃 / AI 보조 제작',period:'2026.12 · 개인 컨셉 작업',tools:['Image generation','SVG','Illustrator'],
    overview:'보냉백·돗자리·미니 랜턴·향 밴드를 한 번에 챙기는 ‘퇴근 피크닉 원백’ 기획입니다. AI 사진 11컷과 상세페이지로 전개한 개인 컨셉 작업입니다.',
    result:[gallery('전체 구성과 제품별 사진',picnicPhotos)],
    process:[note('기획 의도','세이지 체크와 아이보리 캔버스를 연결해 차분한 피크닉 무드를 설정했습니다. 제공된 구성안을 기준으로 전체 구성, 가방 내부, 펼친 매트, 휴대 상태, 작은 구성품과 사용 장면을 각각 제작했습니다. 검증되지 않은 보냉 시간이나 방수 성능을 수치로 주장하지 않았습니다.'),note('가격 책정 근거','실제 판매 중인 유사 제품의 판매가를 참고해 가격을 책정했습니다. 제공 원가표의 비교 상품 가격과 추정 원가·배송비를 함께 검토해, 기획 가격을 24,900원으로 제안했습니다. 비교 상품의 판매가를 제조 원가로 취급하지 않았습니다.'),{kind:'link',label:'원가표의 보냉백 비교 상품',href:'https://www.coupang.com/vp/products/9405393155'},{kind:'link',label:'원가표의 돗자리 비교 상품',href:'https://www.coupang.com/vp/products/7260486198'},gallery('구성과 장면을 확장한 편집',[picnicProcess]),gallery('초기 시안과 구성 확장본',[image('picnic-cover-study-a','영문 제품명을 앞세운 초기 레이아웃'),picnicCover])],
    aiWorkflow:[note('AI 활용 과정','기존 메인 컷을 참조해 보냉백의 색·손잡이·지퍼와 매트 체크를 유지했습니다. 새 전체 구성 컷에 랜턴·향 밴드·안내 카드를 더한 뒤, 이를 참조해 작은 구성품의 개별 장면을 제작했습니다. 사진 생성과 카피·레이아웃 편집은 분리했습니다.'),gallery('제품 일관성과 장면 확장',[aiPicnic]),note('제작 범위','기존 2컷에 새 사진 9컷을 추가해 총 11컷을 구성했습니다. 대표 표지, 860×9800px 상세페이지와 과정 보드 2장을 별도 편집 파일로 제작했습니다. 컵과 음식 용기는 촬영 소품이며 상품 구성에 포함하지 않았습니다.')],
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

export const workflowImages=[picnicProcess,aiPicnic,adProcess];
