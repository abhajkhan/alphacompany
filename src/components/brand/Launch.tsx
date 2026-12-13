"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";

const steps = [
  ["We listen.", "Tell us what takes too much time or gets in the way. We’ll work out what your software needs to do."],
  ["You try it out.", "We show you a working preview. Try the screens, tell us what feels right and change what doesn’t before we build."],
  ["We build and deliver.", "For smaller apps, we deliver the agreed product in one go. For larger projects, we release useful parts along the way so your feedback shapes what comes next."]
];

function Phone() {
  return <svg className="guide-phone" viewBox="0 0 220 416" aria-hidden="true">
    <rect className="case" x="4" y="4" width="212" height="408" rx="35" fill="white" stroke="#20232c" strokeWidth="7" pathLength="1"/>
    <g fill="#20232c" className="screen">
      <rect x="82" y="16" width="56" height="13" rx="7"/>
      <text x="22" y="65" fontSize="20" fontWeight="800">Audio guide</text>
      <g className="landscape">
        <rect x="20" y="81" width="180" height="102" rx="16" fill="#d6edff"/>
        <circle cx="150" cy="114" r="21" fill="#ffab64"/>
        <path d="M20 144 Q60 89 121 142 T200 124 V165 Q200 183 182 183 H38 Q20 183 20 165Z" fill="#79baff"/>
        <path d="M20 165 Q74 171 120 143 T200 141 V165 Q200 183 182 183 H38 Q20 183 20 165Z" fill="#075bf5"/>
      </g>
      <text x="22" y="213" fontSize="15" fontWeight="700">The coastal walk</text>
      <text x="22" y="233" fontSize="12" fill="#52647a">Stop 01 · The headland</text>
      {Array.from({length:23},(_,i)=>{
        const h=9+Math.round(29*Math.abs(Math.sin(i*1.32)));
        return <rect key={i} x={20+8*i} y={272-h/2} width="5" height={h} rx="2" fill={i<9?"#075bf5":"#c8d6ef"}/>;
      })}
      <circle cx="110" cy="342" r="30" fill="#075bf5"/>
      <path d="M103 330 L122 342 L103 354Z" fill="white"/>
      <rect x="79" y="393" width="62" height="4" rx="2"/>
    </g>
    <path className="draft" d="M25 60H145 M25 90H195V180H25Z M25 90L195 180 M195 90L25 180 M25 225H195 M25 255H195 M25 300H145 M25 350H195" stroke="#9cb4cc" strokeWidth="3" fill="none"/>
    <circle className="seed" cx="110" cy="208" r="11" fill="#075bf5"/>
  </svg>;
}

let played = false;
const seenKey = "alpha-company-film-v1";

function Film({short,close}:{short:boolean;close:()=>void}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const [logo,setLogo] = useState(short);
  const [ending,setEnding] = useState(false);

  useEffect(()=>{
    const element = dialog.current;
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    if (!element || motion.matches || !element.showModal) {close();return;}
    element.showModal();
    window.dispatchEvent(new Event("guide:pause"));
    const stop = ()=>close();
    motion.addEventListener?.("change",stop);
    return ()=>{
      motion.removeEventListener?.("change",stop);
      const mark=element.querySelector("video,img")?.getBoundingClientRect();
      element.close();
      if(mark) window.dispatchEvent(new CustomEvent("guide:start",{detail:{
        x:mark.left+mark.width*(short ? 0.872:.638),
        y:mark.top+mark.height*(short ? 0.59:.519),
        size:mark.width*(short ? 0.072:.027)
      }}));
    };
  },[close]);

  useEffect(()=>{
    if(ending){
      const timer=setTimeout(close,480);
      return ()=>clearTimeout(timer);
    }
    if(logo){
      const timer=setTimeout(()=>setEnding(true),1080);
      return ()=>clearTimeout(timer);
    }
    const clip=video.current;
    if(!clip) return;
    let live=true;
    clip.muted=true;
    clip.play().catch(()=>{if(live)setLogo(true)});
    const start=setTimeout(()=>{if(clip.currentTime===0)setLogo(true)},3000);
    const limit=setTimeout(()=>setEnding(true),15000);
    return ()=>{
      live=false;
      clip.pause();
      clearTimeout(start);
      clearTimeout(limit);
    };
  },[logo,ending,close]);

  function skip(){
    video.current?.pause();
    close();
  }

  return <dialog ref={dialog} aria-label="Alpha Company introduction"
    className={"brand-film"+(ending?" leaving":"")}
    onCancel={e=>{e.preventDefault();skip()}}>
    {logo ? <Image src="/logo-black-txt.png" alt="Alpha Company" width={1240} height={400} unoptimized priority/> :
      <video ref={video} src="/alpha-company-film.mp4?v=silent5" muted playsInline preload="auto"
        onError={()=>setLogo(true)} onEnded={()=>setEnding(true)} aria-hidden="true"/>}
    <button type="button" onClick={skip}>Skip intro ↗</button>
  </dialog>;
}

function BuildScene({covered}:{covered:boolean}){
  const media=useRef<HTMLVideoElement>(null);
  const [running,setRunning]=useState(false);
  const [failed,setFailed]=useState(false);
  const paused=useRef(false);

  useEffect(()=>{
    const movie=media.current;
    if(!movie || covered || failed)return;
    const motion=matchMedia("(prefers-reduced-motion: reduce)");
    let visible=false;
    function update(){
      if(!movie)return;
      if(!visible || document.hidden || motion.matches || paused.current)movie.pause();
      else movie.play().catch(()=>{});
    }
    const observer=new IntersectionObserver(([entry])=>{
      visible=entry.isIntersecting;
      update();
    });
    observer.observe(movie);
    motion.addEventListener("change",update);
    document.addEventListener("visibilitychange",update);
    return ()=>{
      observer.disconnect();
      motion.removeEventListener("change",update);
      document.removeEventListener("visibilitychange",update);
      movie.pause();
    };
  },[covered,failed]);

  function toggle(){
    const movie=media.current;
    if(!movie)return;
    paused.current=!movie.paused;
    if(paused.current)movie.pause();
    else movie.play().catch(()=>setFailed(true));
  }
  return <>
    <div className="build-stage" role="img" aria-label="Our mascot fits a play button into a mobile app as the map, artwork and audio controls come together.">
      {!failed && <video ref={media} poster="/build-stage.webp" src="/build-your-own.mp4" muted loop playsInline preload="none" aria-hidden="true"
        onPlay={()=>setRunning(true)} onPause={()=>setRunning(false)} onError={()=>setFailed(true)}/>}
    </div>
    {!failed && <button type="button" className="scene-toggle" onClick={toggle}
      aria-label={running?"Pause illustration":"Play illustration"}>
      <svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16"><path fill="currentColor" d={running?"M3 2h3v12H3zM10 2h3v12h-3z":"M3 1l11 7-11 7z"}/></svg>
    </button>}
  </>;
}

export function Launch() {
  const [mode,setMode]=useState<"full"|"short"|null>(null);
  useEffect(()=>{
    if(played || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const frame=requestAnimationFrame(()=>{
      let seen=false;
      try {seen=localStorage.getItem(seenKey)==="1"} catch {}
      setMode(seen?"short":"full");
    });
    return ()=>cancelAnimationFrame(frame);
  },[]);
  const dismiss=useCallback(()=>{
    played=true;
    try {localStorage.setItem(seenKey,"1")} catch {}
    setMode(null);
  },[]);
  return <div className="studio-scene">
    <BuildScene covered={mode!==null}/>
    <a className="meet-guide" href="#process">How we work ↓</a>
    <button type="button" className="intro-replay" onClick={()=>setMode("full")}>↻ Replay intro</button>
    {mode && <Film short={mode==="short"} close={dismiss}/> }
  </div>;
}

export function Process() {
  const [step,setStep]=useState(0);
  const list=useRef<HTMLDivElement>(null);
  useEffect(()=>{
    const items=Array.from(list.current?.children ?? []);
    let frame=0;
    const measure=()=>{
      frame=0;
      const distances=items.map(item=>{
        const rect=item.getBoundingClientRect();
        return Math.abs(rect.top+rect.height/2-innerHeight*.54);
      });
      if(distances.length) setStep(distances.indexOf(Math.min(...distances)));
    };
    const update=()=>{if(!frame)frame=requestAnimationFrame(measure)};
    update();
    window.addEventListener("scroll",update,{passive:true});
    window.addEventListener("resize",update);
    return ()=>{
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll",update);
      window.removeEventListener("resize",update);
    };
  },[]);
  return <section className="making" id="process">
    <div className="stage">
      <h2>You bring the idea.<br/>We figure it out together.</h2>
      <div className={"model phase"+step} aria-hidden="true"><Phone/><span>“Could visitors listen to a guide as they explore?”</span><i key={step} className={"companion pose"+step}/></div>
    </div>
    <div ref={list} className="chapters">{steps.map(([title,body],i)=>
      <article key={title} data-step={i} className={step===i?"current":""}>
        <div className={"model phase"+i} aria-hidden="true"><Phone/><span>“Could visitors listen to a guide as they explore?”</span><i className={"companion pose"+i}/></div><small>0{i+1} / 03</small><h3>{title}</h3><p>{body}</p>
        {i===2 && <p>We choose reliable technology that fits your needs and can grow with you.</p>}
      </article>)}</div>
  </section>;
}
