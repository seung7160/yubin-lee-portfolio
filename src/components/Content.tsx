import {useState} from 'react';
import type {ContentBlock,Project,Section,SectionId} from '../types';
import type {ViewTab} from '../lib/routes';
import {identity,projects,workflow} from '../data/portfolio';
import {saveSlotProcess} from '../data/saveslot';
import {lastRescue} from '../data/lastRescue';
import {assetUrl,routeFor,safeLink} from '../lib/routes';
import {Media} from './Media';

export function Blocks({blocks}:{blocks:ContentBlock[]}) {
  return <div className="content-blocks">{blocks.map((block,index)=>{
    switch(block.kind){
      case 'text':return <section className="text-block" key={index}><h3>{block.heading}</h3><p>{block.body}</p></section>;
      case 'gallery':return <section className="gallery-block" key={index}>{block.heading&&<h3>{block.heading}</h3>}<div className={'gallery'+(block.items.length===1?' gallery-single':'')}>{block.items.map((item,i)=><Media key={i} media={item}/>)}</div></section>;
      case 'media':return <Media key={index} media={block.media}/>;
      case 'link':{const href=safeLink(block.href);return href?<a className="text-link" href={href} key={index} target="_blank" rel="noreferrer">{block.label} ↗</a>:null;}
    }
  })}</div>;
}
function PageHeading({title,meta}:{title:string;meta?:string}){
  return <header className="page-heading"><h2 className="display-title">{title}</h2>{meta&&<span className="micro">{meta}</span>}</header>;
}
function ProjectTabs({project,tab}:{project:Project;tab:ViewTab}){
  const tabs=[['result','결과물','RESULT'],['process','프로세스','PROCESS'],['ai-workflow','AI 활용 과정','AI WORKFLOW']] as const;
  return <nav className="project-tabs" aria-label="프로젝트 보기">{tabs.map(([id,label,text],i)=><a key={id} href={routeFor(project.section,project.id,id)} aria-label={label} aria-current={tab===id?'page':undefined}><span>0{i+1}</span> {text}</a>)}</nav>;
}
function ProjectMeta({project}:{project:Project}){
  return <dl className="project-meta"><div><dt>ROLE</dt><dd>{project.role||'프로젝트 역할 등록 예정'}</dd></div><div><dt>PERIOD</dt><dd>{project.period||'—'}</dd></div><div><dt>TOOLS</dt><dd>{project.tools?.join(' · ')||'등록 예정'}</dd></div></dl>;
}
export function ProjectDetail({project,tab}:{project:Project;tab:ViewTab}){
  const [selected,setSelected]=useState(0);
  const images=project.gallery?.length?project.gallery:[project.cover];
  const selectedImage=images[Math.min(selected,images.length-1)];
  if(project.section==='advertising')return <Campaign project={project} tab={tab==='overview'?'result':tab}/>;
  if(project.section==='films')return <Films project={project}/>;
  if(tab==='detail-page')return <article className="detail-page-view"><header className="detail-page-heading"><h2>{project.title}</h2><span className="micro">{project.detail?.src?'DETAIL PAGE':'DETAIL PAGE / IMAGE NOT REGISTERED'}</span></header><Media media={project.detail??{kind:'image',alt:'상세페이지 이미지 영역',layout:'portrait'}}/></article>;
  if(tab==='overview')return <article className="project-overview">
    
    <section className="project-first-spread" aria-label="프로젝트 대표 결과물과 개요">
      <div className="overview-art"><Media media={{...selectedImage,alt:project.title+' 이미지 '+(selected+1)}} priority/><div className="art-caption"><span className="micro">IMAGE {String(selected+1).padStart(2,'0')} / {String(images.length).padStart(2,'0')}</span><span className="micro">{selectedImage.src?'CONCEPT DESIGN':'이미지 미등록'}</span></div><div className={'thumbnail-strip'+(images.length>4?' thumbnail-strip-scroll':'')} aria-label="프로젝트 이미지 선택">{images.map((item,i)=><button key={i} type="button" aria-label={'이미지 '+(i+1)} aria-pressed={selected===i} onClick={()=>setSelected(i)}>{item.src?<img src={assetUrl(item.src)} alt="" loading="lazy"/>:<span>+</span>}</button>)}</div></div>
      <aside className="project-info"><p className="micro">{project.type}</p><h2 className="display-title">{project.title}</h2><p>{project.overview}</p><ProjectMeta project={project}/><div className="tags">{project.scope.map(tag=><span key={tag}>{tag}</span>)}</div><a className="pill solid" href={routeFor(project.section,project.id,'result')}>CASE STUDY 보기 ↗</a></aside>
    </section>
  </article>;
  return <article className="project-detail">
    
    <header className="case-heading"><div><p className="eyebrow">PROJECT / {project.type} / CASE STUDY</p><h2 className="display-title">{project.title}</h2><p>{project.subtitle}</p></div><ProjectMeta project={project}/></header>
    <ProjectTabs project={project} tab={tab}/>
    {tab==='result'?<>
      <section className="project-first-spread case-first-spread" aria-label="결과물과 프로젝트 설명"><div className="result-art"><Media media={project.lead} priority/></div><aside className="project-info"><p className="micro">PROJECT OVERVIEW</p><h3>기획을 결과물로.</h3><p>{project.overview}</p><a className="pill solid" href={routeFor(project.section,project.id,'detail-page')}>상세페이지 전체 보기 ↗</a></aside></section>
      <Blocks blocks={project.result}/>
    </>:<div className="project-process">{tab==='ai-workflow'?<><div className="workflow-line"><span>기획 / PLAN</span><i>→</i><span>탐색 / EXPLORE</span><i>→</i><span>제작 / CREATE</span><i>→</i><span>검토 / REVIEW</span></div><Blocks blocks={project.aiWorkflow}/></>:<Blocks blocks={project.process}/>}</div>}
  </article>;
}
function Campaign({project,tab}:{project:Project;tab:ViewTab}){
  const campaigns=projects.filter(p=>p.section==='advertising');
  if(tab==='detail-page')return <article className="image-viewer"><div className="viewer-heading"><h2>{project.title} / MAIN VISUAL</h2><span className="micro">IMAGE VIEW</span></div><Media media={project.lead}/></article>;
  return <article className={'section-content campaign fit'+(tab==='result'?'':' fit-tab')}>
    <header className="campaign-heading"><PageHeading title="Advertising"/><nav className="campaign-switch" aria-label="캠페인 선택">{campaigns.map((p,i)=><a key={p.id} href={routeFor('advertising',p.id,'result')} aria-current={p.id===project.id?'page':undefined}>0{i+1} / {p.title.toUpperCase()}</a>)}</nav></header>
    <ProjectTabs project={project} tab={tab}/>
    {tab==='result'?<section className="project-first-spread ad-first-spread"><div className="ad-art-grid"><div className="ad-main"><Media media={project.lead}/><a className="zoom-control" href={routeFor('advertising',project.id,'detail-page')} aria-label="광고 이미지 확대">↗</a><span className="micro">MAIN / INSTAGRAM FEED</span></div><div className="ad-support"><div className="ad-story"><Media media={project.adFormats?.story??{kind:'image',alt:'광고 스토리 영역',label:'STORY'}}/><span className="micro">STORY / 1080 × 1920</span></div><div className="ad-banner"><Media media={project.adFormats?.banner??{kind:'image',alt:'광고 배너 영역',label:'BANNER'}}/><span className="micro">BANNER / 1200 × 628</span></div></div></div><aside className="project-info"><p className="micro">{project.type}</p><h3>{project.title}</h3><p>{project.subtitle}</p><dl className="info-list">{(project.facts??[['프로젝트명',''],['광고 목적',project.overview],['타깃',''],['핵심 메시지',''],['제작 의도',''],['사용 도구','']]).map(([t,v])=><div key={t}><dt>{t}</dt><dd className={v?'':'empty-value'}>{v||'등록 예정'}</dd></div>)}</dl><a className="pill square" href={routeFor('advertising',project.id,'detail-page')}>이미지 크게 보기 ↗</a></aside></section>:<Blocks blocks={tab==='process'?project.process:project.aiWorkflow}/>}
  </article>;
}
function Films({project}:{project:Project}){
  const films=projects.filter(p=>p.section==='films');
  return <article className="section-content section-films"><PageHeading title="Films"/><section className="project-first-spread film-first-spread"><div><Media media={project.lead}/><p className="micro art-label">{project.type} /{project.lead.src?project.title:'영상 미등록'}</p><div className="film-thumbnails">{films.map(p=><a key={p.id} href={routeFor('films',p.id)} aria-current={p.id===project.id?'page':undefined}><Media media={p.cover}/><span className="micro">{p.type}</span></a>)}</div></div><aside className="project-info"><p className="micro">{project.type}</p><h3>{project.title}</h3><p>{project.subtitle}</p><dl className="info-list">{project.facts?project.facts.map(([t,v])=><div key={t}><dt>{t}</dt><dd>{v}</dd></div>):['형식','러닝타임','역할','사용 도구','작업 설명'].map(t=><div key={t}><dt>{t}</dt><dd className="empty-value">등록 예정</dd></div>)}</dl></aside></section></article>;
}
export function SectionContent({section}:{section:Section}){
  const [filter,setFilter]=useState('ALL');
  if(section.id==='advertising')return <Campaign project={projects.find(p=>p.id==='advertising-01')!} tab="result"/>;
  if(section.id==='films')return <Films project={projects.find(p=>p.section==='films'&&p.lead.src)??projects.find(p=>p.section==='films')!}/>;
  if(section.id==='e-commerce'){
    const list=projects.filter(p=>p.section===section.id&&(filter==='ALL'||p.scope.includes(filter)));
    return <article className="section-content section-e-commerce"><PageHeading title={section.label} meta="02 PROJECTS"/><nav className="filter-bar" aria-label="프로젝트 필터">{['ALL','AI','DESIGN','CONTENT','MARKETING'].map(tag=><button type="button" key={tag} onClick={()=>setFilter(tag)} aria-pressed={filter===tag}>{tag}</button>)}</nav><div className="project-grid">{list.map((p,i)=><a className="project-card" key={p.id} href={routeFor(section.id,p.id)}><div className="project-cover"><Media media={p.cover}/><span className="project-open" aria-hidden="true">↗</span></div><p className="micro">PROJECT {String(i+1).padStart(2,'0')}</p><h3>{p.title}</h3><p className="card-subtitle">{p.subtitle}</p><div className="tags">{p.scope.map(t=><span key={t}>{t}</span>)}</div></a>)}</div>{!list.length&&<p className="filter-empty">등록된 프로젝트가 없습니다.</p>}</article>;
  }
  return <article className={'section-content section-'+section.id}>{section.id!=='profile'?<PageHeading title={section.label} meta={section.eyebrow}/>:<h2 className="visually-hidden">{section.label}</h2>}<StaticSection id={section.id}/></article>;
}
const saveSlotPosts=['원단부터 직접 골라 나만의 드레스 만들기','보기만 해도 배고파지는 요리 게임 모음','진실은 언제나 하나! 명작 추리 게임 모음','얘들아, 협동이라며? 우정 파괴 게임 모음','괴담 조사하는 알바, 이거 산재 되나요?','용사를 구하러 갔는데 전부 망가져 있었다'];
const resumeGroups:{title:string;rows:{date:string;main:string;sub?:string}[]}[]=[{title:'EDUCATION',rows:[{date:'2025.03 – 2027.02',main:'인덕대학교 멀티미디어디자인',sub:'졸업 예정'}]},{title:'ACTIVITY',rows:[{date:'2025.03 – 2025.06',main:'스토브크루 1기',sub:'디자인 총괄'}]},{title:'CERTIFICATES',rows:[{date:'2024.02.16',main:'GTQ 포토샵 1급'},{date:'2020.08.06',main:'자동차정비기능사'},{date:'2018.12.13',main:'ITQ 한글 · 엑셀 · 파워포인트',sub:'각 B등급'}]}];
function StaticSection({id}:{id:SectionId}){
  const [copied,setCopied]=useState(false);
  if(id==='profile')return <div className="profile-v5"><div className="pv-photo"><Media media={{kind:'image',alt:'프로필 사진 영역',label:'PHOTO'}}/></div><div className="pv-identity"><img className="profile-wordmark" src={assetUrl('assets/desktop/graphics/wordmark-outlined.svg')} alt="YUBIN LEE"/><span className="micro pv-role">AI CONTENT MARKETING DESIGNER</span><h3 className="profile-intro-title">{identity.profileHeading}</h3>{identity.profileIntro.map((t,i)=><p key={i}>{t}</p>)}</div><aside className="pv-philosophy"><p className="micro">PHILOSOPHY</p><div className="pv-ph-title"><h3 className="display-title">IDEAS<br/>NEVER END.</h3><span className="philosophy-asterisk" aria-hidden="true" style={{backgroundImage:'url('+assetUrl('assets/desktop/graphics/asterisk_lime.svg')+')'}}/></div><p>{identity.philosophy}</p></aside><section className="pv-info"><p className="micro">INFO</p><dl className="pv-rows">{identity.info.map(r=><div key={r.label}><dt>{r.label}</dt><dd>{r.value}</dd></div>)}</dl></section><section className="pv-skills"><p className="micro">SKILLS</p><div className="skill-tags">{identity.skills.map(t=><span key={t}>{t}</span>)}</div></section><section className="pv-interest"><p className="micro">INTEREST</p><div className="tags">{identity.interests.map(t=><span key={t}>{t}</span>)}</div></section><section className="pv-how"><p className="micro">HOW I WORK</p><div className="pv-how-grid">{workflow.map(w=><div key={w.number}><b>{w.title} — {w.korean}</b><p>{w.body}</p></div>)}</div></section></div>;
  if(id==='process')return <div className="saveslot-process"><header className="process-intro"><div><p className="micro">CONTENT PRODUCTION / {saveSlotProcess.title}</p><h3>{saveSlotProcess.caseTitle}</h3><p>{saveSlotProcess.intro}</p></div><a className="text-link" href={saveSlotProcess.channel} target="_blank" rel="noreferrer">SAVE SLOT 채널 보기 ↗</a></header><div className="workflow">{saveSlotProcess.steps.map(w=><section key={w.number}><p className="micro">STEP {w.number}</p><h4>{w.title}<span>{w.korean}</span></h4><p className="process-description">{w.body}</p><div className={'process-media'+(w.number==='02'?' process-overlay':'')}><Media media={w.media}/></div><p className="micro process-note">{w.caption}{w.overlay&&<a className="process-layer-link" href={assetUrl(w.overlay)} target="_blank" rel="noreferrer">분리한 오버레이 보기 ↗</a>}</p></section>)}</div></div>;
  if(id==='resume')return <div className="resume-layout"><section><p className="micro section-label">PERSONAL</p><dl className="pv-rows"><div><dt>이름</dt><dd>이유빈</dd></div>{identity.info.filter(r=>r.label!=='Education').map(r=><div key={r.label}><dt>{({Birth:'생년월일',Location:'거주지',Contact:'연락처'} as Record<string,string>)[r.label]}</dt><dd>{r.value}</dd></div>)}</dl><p className="micro section-label">SKILLS</p><div className="skill-tags outline">{identity.skills.map(t=><span key={t}>{t}</span>)}</div></section><section className="resume-timeline">{resumeGroups.map(g=><div className="resume-group" key={g.title}><p className="micro">{g.title}</p>{g.rows.map((r,i)=><div className="resume-row" key={i}><span className="resume-date">{r.date}</span><div><b className={r.main.includes('등록 예정')?'is-empty':''}>{r.main}</b>{r.sub&&<small className="empty-value">{r.sub}</small>}</div></div>)}</div>)}{identity.resume.url?<a className="pill" href={assetUrl(identity.resume.url)} target="_blank" rel="noreferrer">공개 이력서 열기 ↗</a>:null}</section></div>;
  if(id==='contact')return <div className="contact-layout"><div><p className="micro">EMAIL</p>{identity.contact.email?<a className="contact-email" href={'mailto:'+identity.contact.email}>{identity.contact.email}</a>:<p className="contact-email">연락처 준비 중</p>}<button className="pill square" type="button" disabled={!identity.contact.email} onClick={async()=>{if(identity.contact.email){try{await navigator.clipboard.writeText(identity.contact.email);setCopied(true);}catch{setCopied(false);}}}}>{copied?'복사했습니다':'주소 복사'}</button><p className="micro section-label">CHANNELS</p>{identity.contact.links.length?identity.contact.links.map(l=>{const href=safeLink(l.href);return href?<a className="contact-link" href={href} key={l.label} target="_blank" rel="noreferrer">{l.label}<span>↗</span></a>:null;}):[0,1,2].map(i=><div className="contact-link is-empty" key={i}><span>채널 등록 예정</span><span>↗</span></div>)}</div><aside><p className="micro">RESPONSE</p><p className="contact-location">메일 확인 후 1~2일 내 답변</p><p className="micro section-label">LOCATION</p><p className="contact-location">Paju, Korea</p></aside></div>;
  if(id==='save-slot')return <div className="project-first-spread social-spread"><div><div className="social-grid">{saveSlotPosts.map((alt,i)=><Media key={i} media={{kind:'image',src:'media/saveslot/post-0'+(i+1)+'.jpg',alt}}/>)}</div><p className="micro art-label">FEED / 캐러셀 게시물 표지</p></div><aside className="project-info"><p className="micro">ACCOUNT</p><div className="account-head"><img className="account-avatar" src={assetUrl('media/saveslot/avatar.jpg')} alt=""/><div><h3><a href="https://www.instagram.com/saveslot0_0/" target="_blank" rel="noreferrer">@saveslot0_0</a></h3><p>세이브슬롯</p></div></div><dl className="account-stats">{[['81','게시물'],['2,465','팔로워'],['0','팔로잉']].map(([v,t])=><div key={t}><dd>{v}</dd><dt>{t}</dt></div>)}</dl><dl className="info-list">{[['계정 콘셉트','게임 큐레이션'],['콘텐츠 형식','캐러셀'],['운영 기간','2026.06 ~'],['역할','계정 운영자'],['사용 도구','Figma · ChatGPT · Claude']].map(([t,v])=><div key={t}><dt>{t}</dt><dd>{v}</dd></div>)}</dl></aside></div>;
  if(id==='last-rescue')return <div className="last-rescue-content"><section className="game-layout"><div className="game-stage game-preview"><div className="game-launch"><div><h3>{lastRescue.subtitle}</h3><p>실제 개발 화면 · 게임은 새 탭에서 로그인 후 실행됩니다.</p></div><a className="pill solid" href={lastRescue.playUrl} target="_blank" rel="noreferrer">게임 열기 ↗</a></div><Media media={lastRescue.preview}/></div><aside className="game-controls"><p className="micro">CONTROLS</p>{lastRescue.controls.map(([key,action])=><div key={key}><kbd>{key}</kbd><span>{action}</span></div>)}</aside><section className="game-about"><p className="micro">ABOUT</p><p>{lastRescue.overview}</p><dl>{lastRescue.facts.map(([label,value])=><div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl></section><section className="game-notice"><p className="micro">CREDITS & SOURCE</p><p>Pokémon 비공식 팬 게임입니다. 원작·팬 리소스와 오픈소스 코드의 권리는 각 권리자에게 있습니다.</p><a className="text-link" href={assetUrl('media/last-rescue-v01/credits.html')} target="_blank" rel="noreferrer">출처·라이선스 보기 ↗</a></section></section><div className="game-development"><h3>개발 화면</h3>{lastRescue.gallery.map(item=><Media media={item} key={item.src}/>)}</div></div>;
  return null;
}
