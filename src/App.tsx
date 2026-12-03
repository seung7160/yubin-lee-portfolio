import {AnimatePresence,MotionConfig,motion,useReducedMotion} from 'motion/react';
import {useEffect,useRef,useState} from 'react';
import type {KeyboardEvent,MouseEvent} from 'react';
import {identity,projects,sections} from './data/portfolio';
import {assetUrl,parseRoute,routeFor} from './lib/routes';
import {ProjectDetail,SectionContent} from './components/Content';

function useCompact(){
  const [compact,setCompact]=useState(()=>window.matchMedia('(max-width: 900px)').matches);
  useEffect(()=>{const q=window.matchMedia('(max-width: 900px)');const update=()=>setCompact(q.matches);q.addEventListener('change',update);return()=>q.removeEventListener('change',update);},[]);
  return compact;
}
function WindowControl({kind}:{kind:'close'|'expand'|'restore'}){
  return <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d={kind==='close'?'m5 5 14 14M5 19 19 5':kind==='expand'?'M4 9V4h5m6 0h5v5m0 6v5h-5M9 20H4v-5':'M9 4v5H4m16 0h-5V4m0 16v-5h5M4 15h5v5'} stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>;
}
const graphic=(name:string)=>assetUrl('assets/desktop/graphics/'+name);
export default function App(){
  const [view,setView]=useState(()=>parseRoute(window.location.hash,projects));
  const [expanded,setExpanded]=useState(false);
  const compact=useCompact(),reduced=useReducedMotion();
  const windowRef=useRef<HTMLDivElement>(null),scrollRef=useRef<HTMLDivElement>(null);
  const lastTrigger=useRef<HTMLAnchorElement|null>(null);
  const section=sections.find(s=>s.id===view?.section),project=projects.find(p=>p.id===view?.projectId);
  const modal=Boolean(view&&(compact||expanded));
  const routeKey=view?view.section+'/'+(view.projectId||'')+'/'+view.tab:'desktop';
  useEffect(()=>{const update=()=>setView(parseRoute(window.location.hash,projects));window.addEventListener('hashchange',update);return()=>window.removeEventListener('hashchange',update);},[]);
  useEffect(()=>setExpanded(false),[view?.section]);
  useEffect(()=>{if(view){scrollRef.current?.scrollTo(0,0);windowRef.current?.focus({preventScroll:true});}},[routeKey]);
  // Shrink the page just enough to fit the window on short screens instead of showing a scrollbar.
  useEffect(()=>{
    const el=scrollRef.current;if(!el)return;
    let busy=false;
    const fit=()=>{
      if(busy)return;busy=true;
      if(compact){el.style.removeProperty('--fit');busy=false;return;}
      el.style.setProperty('--fit','1');
      let f=1;
      for(let i=0;i<4;i++){
        const over=el.scrollHeight/el.clientHeight;
        if(over<=1.002||f<=.72)break;
        f=Math.max(.72,f/over-.004);el.style.setProperty('--fit',f.toFixed(3));
      }
      busy=false;
    };
    const ro=new ResizeObserver(()=>requestAnimationFrame(fit));ro.observe(el);
    const timers=[0,120,320,700].map(t=>window.setTimeout(fit,t));
    return()=>{ro.disconnect();timers.forEach(clearTimeout);};
  },[routeKey,compact,expanded]);
  useEffect(()=>{const old=document.body.style.overflow;if(modal)document.body.style.overflow='hidden';return()=>{document.body.style.overflow=old;};},[modal]);
  function close(){
    const target=lastTrigger.current||document.querySelector<HTMLAnchorElement>('[data-section="'+view?.section+'"]');
    setView(null);window.location.hash='';setExpanded(false);
    window.setTimeout(()=>target?.focus({preventScroll:true}),reduced?0:220);
  }
  useEffect(()=>{const onKey=(e:globalThis.KeyboardEvent)=>{if(e.key==='Escape'&&view){e.preventDefault();close();}};document.addEventListener('keydown',onKey);return()=>document.removeEventListener('keydown',onKey);});
  function trapFocus(e:KeyboardEvent<HTMLDivElement>){
    if(!modal||e.key!=='Tab')return;
    const nodes=[...e.currentTarget.querySelectorAll<HTMLElement>('a[href],button:not([disabled]),video[controls],[tabindex="0"]')].filter(n=>n.getClientRects().length>0&&getComputedStyle(n).visibility!=='hidden');
    const first=nodes[0],last=nodes[nodes.length-1];
    if(e.shiftKey&&(document.activeElement===first||document.activeElement===windowRef.current)){e.preventDefault();last?.focus();}
    else if(!e.shiftKey&&(document.activeElement===last||document.activeElement===windowRef.current)){e.preventDefault();first?.focus();}
  }
  function goBack(){
    if(!view)return;
    if(project){
      const sec=view.section;
      if(sec==='e-commerce'&&view.tab==='detail-page'){window.location.hash=routeFor(sec,project.id,'result');return;}
      if(sec==='e-commerce'&&view.tab!=='overview'){window.location.hash=routeFor(sec,project.id);return;}
      if(sec==='advertising'&&view.tab==='detail-page'){window.location.hash=routeFor(sec,project.id,'result');return;}
      window.location.hash=routeFor(sec);return;
    }
    close();
  }
  function trackTrigger(e:MouseEvent<HTMLAnchorElement>){lastTrigger.current=e.currentTarget;setView(parseRoute(e.currentTarget.hash,projects));}
  const centered=true;
  return <MotionConfig reducedMotion="user">
    <main className="desktop" inert={modal} aria-hidden={modal||undefined} onPointerMove={e=>{if(reduced||compact)return;const r=e.currentTarget.getBoundingClientRect();e.currentTarget.style.setProperty('--px',((e.clientX-r.left)/r.width*2-1).toFixed(3));e.currentTarget.style.setProperty('--py',((e.clientY-r.top)/r.height*2-1).toFixed(3));}}>
      <div className="desktop-composition">
        <img className="desktop-guides" src={graphic('desktop-guides.svg')} alt="" aria-hidden="true"/>
        <img className="desktop-orbit" src={graphic('desktop-orbit.svg')} alt="" aria-hidden="true"/>
        <img className="mobile-orbit" src={graphic('mobile-orbit.svg')} alt="" aria-hidden="true"/>
        <div className="mobile-guides" aria-hidden="true"><span/><span/><span/><span/><i>+</i><i>+</i></div>
        <span className="mobile-dots" aria-hidden="true"><i/><i/><i/></span>
        <img className="mobius mobius-lime" src={graphic('mobius_lime.png')} alt="" aria-hidden="true"/>
        <p className="hero-note">Curiosity,<br/>made visible.</p>
        <h1 className="hero-wordmark"><img src={graphic('wordmark-outlined.svg')} alt={identity.name}/></h1>
        <p className="hero-role">{identity.role}</p>
        <img className="hero-asterisk" src={graphic('asterisk_lime.svg')} alt="" aria-hidden="true"/>
        <img className="hero-barcode" src={graphic('barcode-outlined.svg')} alt="" aria-hidden="true"/>
        <img className="hero-keyword" src={graphic('keyword-tag-outlined.svg')} alt="" aria-hidden="true"/>
        <img className="hero-cursor" src={graphic('cursor_pixel.svg')} alt="" aria-hidden="true"/>
        <img className="mobius mobius-violet" src={graphic('mobius_violet.png')} alt="" aria-hidden="true"/>
      </div>
      <nav className="desktop-nav" aria-label="포트폴리오 폴더">{sections.map(item=><a key={item.id} className={'desktop-icon'+(item.id==='last-rescue'?' rescue-icon':'')} data-section={item.id} href={routeFor(item.id)} aria-label={item.label+' 열기'} aria-current={view?.section===item.id?'page':undefined} onClick={trackTrigger}><img src={assetUrl('assets/desktop/icons/icon_'+item.icon+'.svg')} alt=""/><span>{item.label}</span></a>)}</nav>
    </main>
    <AnimatePresence initial={false}>{view&&section&&<motion.div key="portfolio-window" className={'window-layer window-section-'+section.id+(centered?' is-centered':'')+(expanded?' is-expanded':'')} initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} transition={{duration:reduced?0:.16}}>
      <motion.div className="content-window" layout={!reduced} role="dialog" aria-modal={modal?true:undefined} aria-labelledby="window-title" tabIndex={-1} ref={windowRef} onKeyDown={trapFocus} initial={{opacity:0,scale:reduced?1:.985,y:reduced?0:10}} animate={{opacity:1,scale:1,y:0}} exit={{opacity:0,scale:reduced?1:.985,y:reduced?0:8}} transition={{duration:reduced?0:.2,ease:[.22,1,.36,1]}}>
        <header className="window-bar"><button type="button" className="window-back" onClick={goBack} aria-label="뒤로 가기"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M15 5 8 12l7 7" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/></svg></button><div className="window-breadcrumb" id="window-title"><img src={assetUrl('assets/desktop/icons/icon_'+section.icon+'.svg')} alt=""/><span>{section.label}{project?' / '+project.title:''}</span></div><div className="window-controls"><button type="button" onClick={()=>setExpanded(v=>!v)} aria-label={expanded?'창 크기 복원':'창 전체화면 확대'} aria-pressed={expanded}><WindowControl kind={expanded?'restore':'expand'}/></button><button type="button" onClick={close} aria-label="창 닫기"><WindowControl kind="close"/></button></div></header>
        <div className="window-scroll" ref={scrollRef}><AnimatePresence mode="wait" initial={false}><motion.div className="window-page" key={routeKey} initial={{opacity:0,y:reduced?0:4}} animate={{opacity:1,y:0}} exit={{opacity:0}} transition={{duration:reduced?0:.09}}>{project?<ProjectDetail project={project} tab={view.tab}/>:<SectionContent section={section}/>}</motion.div></AnimatePresence></div>
      </motion.div>
    </motion.div>}</AnimatePresence>
  </MotionConfig>;
}
