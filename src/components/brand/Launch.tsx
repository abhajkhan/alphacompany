"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";

const steps = [
  ["We listen.", "Tell us what takes too much time or gets in the way. We’ll work out what your software needs to do."],
  ["You try it out.", "We show you a working preview. Try the screens, tell us what feels right and change what doesn’t before we build."],
  ["We build and deliver.", "For smaller apps, we deliver the agreed product in one go. For larger projects, we release useful parts along the way so your feedback shapes what comes next."]
];

function Phone() {
  return <svg className="booking" viewBox="0 0 220 416" aria-hidden="true">
    <rect className="case" x="4" y="4" width="212" height="408" rx="35" fill="white" stroke="#20232c" strokeWidth="7" pathLength="1"/>
    <g fill="#20232c" className="screen">
      <rect x="82" y="16" width="56" height="13" rx="7"/>
      <text x="22" y="65" fontSize="20" fontWeight="800">Book a visit</text>
      <g className="landscape">
        <rect x="20" y="81" width="180" height="102" rx="16" fill="#d6edff"/>
        <circle cx="150" cy="114" r="21" fill="#ffab64"/>
        <path d="M20 144 Q60 89 121 142 T200 124 V165 Q200 183 182 183 H38 Q20 183 20 165Z" fill="#79baff"/>
        <path d="M20 165 Q74 171 120 143 T200 141 V165 Q200 183 182 183 H38 Q20 183 20 165Z" fill="#075bf5"/>
      </g>
      <text x="22" y="210" fontSize="13" fontWeight="700">Choose a day</text>
      {[12,13,14,15].map((d,i)=><g key={d} transform={"translate("+(22+i*45)+" 222)"}>
        <rect width="38" height="42" rx="11" fill={i===1?"#075bf5":"#eff2f8"}/>
        <text x="19" y="26" textAnchor="middle" fontSize="14" fill={i===1?"white":"#20232c"}>{d}</text>
      </g>)}
      <text x="22" y="302" fontSize="13">Time</text><text x="198" y="302" textAnchor="end" fontSize="14" fontWeight="700">10:30 am</text>
      <rect x="20" y="329" width="180" height="46" rx="23" fill="#075bf5"/>
      <text className="confirm" x="110" y="357" textAnchor="middle" fill="white" fontSize="14">Confirm visit</text>
      <text className="booked" x="110" y="357" textAnchor="middle" fill="white" fontSize="14">✓  Booked</text>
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
  const [silent,setSilent] = useState(false);
  const [ending,setEnding] = useState(false);

  useEffect(()=>{
    const element = dialog.current;
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    if (!element || motion.matches || !element.showModal) {close();return;}
    element.showModal();
    const stop = ()=>close();
    motion.addEventListener?.("change",stop);
    return ()=>{
      motion.removeEventListener?.("change",stop);
      element.close();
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
    clip.muted=false;
    clip.play().catch(()=>{
      if(!live) return;
      clip.muted=true;
      setSilent(true);
      clip.play().catch(()=>{if(live)setLogo(true)});
    });
    const start=setTimeout(()=>{if(clip.currentTime===0)setLogo(true)},3000);
    const limit=setTimeout(()=>setEnding(true),15000);
    return ()=>{
      live=false;
      clip.pause();
      clearTimeout(start);
      clearTimeout(limit);
    };
  },[logo,ending,close]);

  function toggleSound(){
    const clip=video.current;
    if(!clip) return;
    if(!clip.muted){
      clip.muted=true;
      setSilent(true);
      return;
    }
    // Keep play() in the tap handler for browsers requiring user activation.
    clip.currentTime=0;
    clip.muted=false;
    setSilent(false);
    clip.play().catch(()=>{
      if(video.current!==clip) return;
      clip.muted=true;
      setSilent(true);
      clip.play().catch(()=>setLogo(true));
    });
  }

  function skip(){
    video.current?.pause();
    close();
  }

  return <dialog ref={dialog} aria-label="Alpha Company introduction"
    className={"brand-film"+(ending?" leaving":"")}
    onCancel={e=>{e.preventDefault();skip()}}>
    {logo ? <Image src="/logo-black-txt.png" alt="Alpha Company" width={1240} height={400} unoptimized priority/> :
      <video ref={video} src="/alpha-company-film.mp4?v=soft4" playsInline preload="auto"
        onError={()=>setLogo(true)} onEnded={()=>setEnding(true)} aria-hidden="true"/>}
    {!logo && <button type="button" className="film-audio" onClick={toggleSound}>
      {silent ? "Play with sound" : "Mute"}
    </button>}
    <button type="button" onClick={skip}>Skip intro ↗</button>
  </dialog>;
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
    <div aria-hidden="true" className="desk">
      <div>● ● ●</div><b>Appointments</b>
      {["Mon","Tue","Wed"].map(day=><i key={day}>{day}</i>)}
    </div>
    <div className="device"><Phone/></div>
    <a className="meet-guide" href="#process" aria-label="See how we work">
      <i className="companion wave" aria-hidden="true"/>
      <span>How we work ↓</span>
    </a>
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
      <div className={"model phase"+step} aria-hidden="true"><Phone/><span>“Can people book a visit online?”</span><i key={step} className={"companion pose"+step}/></div>
    </div>
    <div ref={list} className="chapters">{steps.map(([title,body],i)=>
      <article key={title} data-step={i} className={step===i?"current":""}>
        <div className={"model phase"+i} aria-hidden="true"><Phone/><span>“Can people book a visit online?”</span><i className={"companion pose"+i}/></div><small>0{i+1} / 03</small><h3>{title}</h3><p>{body}</p>
        {i===2 && <p>We choose reliable technology that fits your needs and can grow with you.</p>}
      </article>)}</div>
  </section>;
}
