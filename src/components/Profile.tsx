import './profile.css';
import {assetUrl} from '../lib/routes';

const stages=[
  ['Structure','목표를 정의하고, 아이디어를 구체적인 계획으로 구조화합니다.'],
  ['Execution','디자인과 기술을 결합해 아이디어를 빠르고 정확하게 구현합니다.'],
  ['Refinement','결과를 다듬고 개선하여, 더 완성도 높은 형태로 발전시킵니다.'],
];
const graphics='assets/desktop/graphics/';

export function Profile(){
  return <article className="profile-window">
    <h2 className="visually-hidden">Profile</h2>
    <div className="profile-sheet">
      <div className="profile-marks" aria-hidden="true"><i/><i/><i/><i/></div>
      <figure className="profile-portrait"><img src={assetUrl('media/profile/portrait.jpg')} alt="이유빈 프로필 사진" width="413" height="531"/></figure>
      <div className="profile-signature">
        <img src={assetUrl(graphics+'wordmark-outlined.svg')} alt="YUBIN LEE"/>
        <span>AI CONTENT MARKETING DESIGNER</span>
      </div>
      <h3 className="profile-headline">아이디어를 직접 구현하는 디자이너.</h3>
      <div className="profile-story">
        <p>그래픽 디자인, 영상 제작, 콘텐츠 기획을 기반으로<br className="profile-break"/> 생성형 AI와 코딩을 활용해 표현의 범위를 확장하고 있습니다.</p>
        <p>아이디어를 기획에서 구현까지 스스로 완성하며,<br className="profile-break"/> 기술과 디자인, 콘텐츠가 유기적으로 연결되는 결과를 지향합니다.</p>
      </div>
      <aside className="profile-motto">
        <p>더 넓은 표현,<br/>더 주도적인 창작을 위해.</p>
        <strong><img src={assetUrl(graphics+'asterisk_lime.svg')} alt=""/>IDEAS NEVER END.</strong>
      </aside>
      <dl className="profile-facts">
        <div><dt>INFO</dt><dd>2002. 05. 14<br/>Paju, Korea<br/>인덕대학교 멀티미디어디자인</dd></div>
        <div><dt>SKILLS</dt><dd className="profile-tools">{['Ae','Pr','Ps','Ai','Blender','AI Workflow'].map(t=><span key={t}>{t}</span>)}</dd></div>
        <div><dt>INTEREST</dt><dd>Generative AI / Game / Motion / Branding</dd></div>
      </dl>
      <section className="profile-work">
        <h4>HOW I WORK</h4>
        <ul>{stages.map(([title,body])=><li key={title}><strong>{title}</strong><span aria-hidden="true">→</span><p>{body}</p></li>)}</ul>
      </section>
    </div>
  </article>;
}
