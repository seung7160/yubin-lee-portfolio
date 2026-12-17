import {useState} from 'react';
import {saveSlotProcess} from '../data/saveslot';
import {assetUrl} from '../lib/routes';
import {Media} from './Media';

export function SaveSlotProcess(){
  const [selected,setSelected]=useState(0);
  const {title,caseTitle,date,channel,steps}=saveSlotProcess;

  return <article className="section-content saveslot-process">
    <header className="process-intro">
      <div>
        <h2 className="visually-hidden">Process</h2>
        <p className="micro">{title} · {date}</p>
        <h3 className="display-title">{caseTitle}</h3>
      </div>
      <a className="process-channel" href={channel} target="_blank" rel="noreferrer">SAVE SLOT 채널 ↗</a>
    </header>
    <div className="process-picker" role="group" aria-label="제작 단계">
      {steps.map((step,index)=><button key={step.number} type="button" aria-pressed={selected===index}
        onClick={()=>setSelected(index)}>{step.korean}</button>)}
    </div>
    <div className="process-board">
      {steps.map((step,index)=><section key={step.number} className="process-step" data-selected={selected===index}>
        <div className="process-step-copy">
          <h4><span>{step.number}</span>{step.korean}</h4>
          <p>{step.body}</p>
        </div>
        <div className="process-media"><Media media={step.media} priority/></div>
        <footer className="process-evidence">
          <p>{step.caption}</p>
          {step.overlay&&<a href={assetUrl(step.overlay)} target="_blank" rel="noreferrer">분리한 오버레이 보기 ↗</a>}
        </footer>
      </section>)}
    </div>
  </article>;
}
