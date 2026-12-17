import {useEffect,useRef,useState} from 'react';
import {lastRescue} from '../data/lastRescue';
import {assetUrl} from '../lib/routes';

export function LastRescueGame(){
  const [info,setInfo]=useState(false);
  const [ready,setReady]=useState(false);
  const frame=useRef<HTMLIFrameElement>(null);
  const url=import.meta.env.VITE_LAST_RESCUE_PLAY_URL||lastRescue.playUrl;

  useEffect(()=>{
    const origin=new URL(url).origin;
    const receive=(event:MessageEvent)=>{
      if(event.source===frame.current?.contentWindow &&
        event.origin===origin && event.data?.type==='last-rescue:ready'){
        setReady(true);
      }
    };
    window.addEventListener('message',receive);
    return()=>window.removeEventListener('message',receive);
  },[url]);

  return <article className="game-player">
    <header className="game-player-bar">
      <h2 className="visually-hidden">LAST RESCUE</h2>
      <span className="game-player-caption">로그인 없이 플레이</span>
      <button type="button" className="game-info-toggle" aria-expanded={info}
        aria-controls={info?'game-project-info':undefined} onClick={()=>setInfo(v=>!v)}>
        {info?'게임으로 돌아가기':'프로젝트 정보'}
      </button>
    </header>
    <div className="game-player-stage">
      <iframe ref={frame} title="LAST RESCUE 게임 실행 화면" src={url}
        className={info?'game-frame is-hidden':'game-frame'} tabIndex={info?-1:0}
        aria-hidden={info||undefined} allow="fullscreen; autoplay; gamepad" allowFullScreen
        sandbox="allow-scripts allow-same-origin allow-forms allow-downloads allow-pointer-lock"
        referrerPolicy="origin"/>
      {!ready&&!info&&<div className="game-loading">
        <img src={assetUrl(lastRescue.preview.src)} alt="" fetchPriority="high"/>
        <p role="status">게임을 불러오는 중입니다…</p>
      </div>}
      {info&&<section id="game-project-info" className="game-project-info" aria-label="LAST RESCUE 프로젝트 정보">
        <h3>{lastRescue.subtitle}</h3>
        <p>{lastRescue.overview}</p>
        <div className="game-info-columns">
          <section><h4>조작법</h4><dl>{lastRescue.controls.map(([key,action])=>
            <div key={key}><dt><kbd>{key}</kbd></dt><dd>{action}</dd></div>)}</dl></section>
          <section><h4>프로젝트</h4><dl>{lastRescue.facts.map(([label,value])=>
            <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl></section>
        </div>
        <p>Pokémon 비공식 팬 게임입니다. 원작·팬 리소스와 오픈소스 코드의 권리는 각 권리자에게 있습니다.</p>
        <a className="text-link" href={assetUrl('media/last-rescue-v01/credits.html')}
          target="_blank" rel="noreferrer">출처·라이선스 보기 ↗</a>
      </section>}
    </div>
  </article>;
}
