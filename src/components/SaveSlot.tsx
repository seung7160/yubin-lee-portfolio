import {useEffect,useState} from 'react';
import {motion,useReducedMotion} from 'motion/react';
import {saveSlotChannel,saveSlotPosts} from '../data/saveslot';
import {assetUrl,safeLink} from '../lib/routes';
import './save-slot.css';

const photos='media/saveslot/';
const stats=[['90','게시물'],['2,521','팔로워'],['0','팔로잉']];
const facts=[
  ['계정 콘셉트','게임 큐레이션'],
  ['콘텐츠 형식','캐러셀'],
  ['운영 기간','2026.06 ~'],
  ['역할','계정 운영자'],
  ['사용 도구','Figma · ChatGPT · Claude'],
];

export function SaveSlot(){
  const [index,setIndex]=useState(0);
  const [playing,setPlaying]=useState<boolean|null>(null);
  const reducedMotion=useReducedMotion();
  const autoplay=playing??!reducedMotion;
  const post=saveSlotPosts[index];
  const href=post.url?safeLink(post.url):undefined;
  const count=saveSlotPosts.length;
  const cards=[
    {position:-1,post:saveSlotPosts[(index-1+count)%count]},
    {position:0,post},
    {position:1,post:saveSlotPosts[(index+1)%count]},
  ];
  useEffect(()=>{
    if(!autoplay)return;
    const timer=window.setInterval(()=>{
      if(!document.hidden)setIndex(current=>(current+1)%count);
    },2500);
    return ()=>window.clearInterval(timer);
  },[autoplay,count]);

  function move(offset:number){
    setPlaying(false);
    setIndex(current=>(current+offset+count)%count);
  }

  return <div className="save-slot-layout">
    <section className="save-slot-gallery" aria-label="SAVE SLOT 카드뉴스">
      <div className="save-slot-stage">
        <div className="save-slot-stack">
          {cards.map(({position,post:item})=><motion.figure
            key={item.cover}
            className={'save-slot-cover'+(position===0?' is-current':'')}
            initial={false}
            animate={{x:position*67+'%',y:position===0?'0%':'16%',rotate:position*22,scale:position===0?1:.9,opacity:position===0?1:.76}}
            transition={{duration:reducedMotion?0:.48,ease:[.22,1,.36,1]}}
            style={{zIndex:position===0?2:1}}
          >
            <div className="save-slot-card-header" aria-hidden="true">
              <img src={assetUrl(photos+'avatar.jpg')} alt="" width="28" height="28"/>
              <span>saveslot0_0</span>
            </div>
            <img src={assetUrl(photos+item.cover)} alt={position===0?item.title:''} width="864" height="1080"/>
            <div className="save-slot-card-footer">
              {position===0?<>
                <div className="save-slot-controls">
                  <button type="button" aria-label="이전 게시물" onClick={()=>move(-1)}>‹</button>
                  <button type="button" className="save-slot-autoplay" aria-label={autoplay?'자동 넘김 일시 정지':'자동 넘김 재생'} onClick={()=>setPlaying(!autoplay)}>{autoplay?'Ⅱ':'▶'}</button>
                  <button type="button" aria-label="다음 게시물" onClick={()=>move(1)}>›</button>
                </div>
                <p className="save-slot-count" aria-live={autoplay?'off':'polite'}><span className="visually-hidden">{post.title}, </span>{String(index+1).padStart(2,'0')} / {count}</p>
                {href?<a className="save-slot-post-link" href={href} target="_blank" rel="noreferrer" aria-label={item.title+' 게시물 열기'} onFocus={()=>setPlaying(false)}>게시물 보기 ↗</a>:null}
              </>:null}
            </div>
            {position!==0?<button type="button" className="save-slot-side-button" tabIndex={-1} aria-label={position<0?'이전 카드 미리보기':'다음 카드 미리보기'} onClick={()=>move(position)}/>:null}
          </motion.figure>)}
        </div>
      </div>
    </section>
    <aside className="project-info save-slot-account">
      <p className="micro">ACCOUNT</p>
      <div className="account-head">
        <img className="account-avatar" src={assetUrl(photos+'avatar.jpg')} alt=""/>
        <div><h3><a href={saveSlotChannel} target="_blank" rel="noreferrer">@saveslot0_0</a></h3><p>세이브슬롯</p></div>
      </div>
      <dl className="account-stats">{stats.map(([value,label])=><div key={label}><dd>{value}</dd><dt>{label}</dt></div>)}</dl>
      <dl className="info-list">{facts.map(([label,value])=><div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
    </aside>
  </div>;
}
