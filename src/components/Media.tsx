import {useEffect,useState} from 'react';
import type {Media as MediaType} from '../types';
import {assetUrl} from '../lib/routes';
export function Media({media,priority=false}:{media:MediaType;priority?:boolean}){
const [failed,setFailed]=useState(false);useEffect(()=>setFailed(false),[media.src]);
if(failed)return <div className="media-fallback" role="status">콘텐츠를 불러오지 못했습니다.<small>등록한 파일 또는 주소를 확인해 주세요.</small></div>;
const portrait=media.kind==='image'&&media.layout==='portrait';
return <figure className={'media'+(portrait?' media-portrait':'')}>{media.kind==='image'&&media.src?<img src={assetUrl(media.src)} alt={media.alt} loading={priority?'eager':'lazy'} onError={()=>setFailed(true)}/>:media.kind==='video'&&media.src?<video controls playsInline preload="metadata" poster={media.poster?assetUrl(media.poster):undefined} aria-label={media.title} onError={()=>setFailed(true)}><source src={assetUrl(media.src)} type={media.mimeType}/>{media.captions&&<track default kind="captions" src={assetUrl(media.captions)} srcLang="ko" label="한국어 자막"/>}브라우저가 영상 재생을 지원하지 않습니다.</video>:<div className={'media-placeholder'+(portrait?' placeholder-portrait':'')} role="img" aria-label={(media.kind==='image'?media.alt:media.title)+' · 미등록'} data-project-placeholder><span className="placeholder-cross" aria-hidden="true">+</span><span>{media.kind==='video'?'FILM STILL':media.label||(portrait?'DETAIL PAGE':'PROJECT IMAGE')}</span><small>{media.kind==='video'?'영상 미등록':'이미지 미등록'}</small></div>}{media.caption&&<figcaption>{media.caption}</figcaption>}</figure>;
}
