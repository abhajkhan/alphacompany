"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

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

export function Launch() {
  const target = useRef<HTMLDivElement>(null);
  const overlay = useRef<HTMLDivElement>(null);
  const [active,setActive] = useState(false);
  useEffect(()=>{
    if (played || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const frame = requestAnimationFrame(()=>{ setActive(true); });
    return ()=>cancelAnimationFrame(frame);
  },[]);
  useEffect(()=>{
    const layer=overlay.current;
    if (!active || !layer) return;
    const finish=()=>{played=true; setActive(false);};
    const motion=window.matchMedia("(prefers-reduced-motion: reduce)");
    const viewport=window.visualViewport;
    const skip=(e:KeyboardEvent)=>{if(e.key==="Escape") finish();};
    const move=()=>{
      const dest=target.current?.getBoundingClientRect();
      const phone=layer.querySelector("svg");
      if (!dest || !phone || !phone.clientWidth) return;
      const bounds=layer.getBoundingClientRect();
      layer.style.setProperty("--dx",dest.left+dest.width/2-bounds.left-bounds.width/2+"px");
      layer.style.setProperty("--dy",dest.top+dest.height/2-bounds.top-bounds.height/2+"px");
      layer.style.setProperty("--scale",String(dest.width/phone.clientWidth));
    };
    move();
    const measure=setTimeout(move,2200);
    const timer=setTimeout(finish,3700);
    const end=(event:AnimationEvent)=>{if(event.animationName==="dockPhone")finish();};
    layer.addEventListener("animationend",end);
    window.addEventListener("keydown",skip);
    window.addEventListener("scroll",move);
    window.addEventListener("resize",move);
    viewport?.addEventListener("resize",move);
    motion.addEventListener?.("change",finish);
    return ()=>{
      clearTimeout(timer); clearTimeout(measure);
      layer.removeEventListener("animationend",end);
      window.removeEventListener("keydown",skip);
      window.removeEventListener("scroll",move);
      window.removeEventListener("resize",move);
      viewport?.removeEventListener("resize",move);
      motion.removeEventListener?.("change",finish);
    };
  },[active]);
  return <div className="studio-scene">
    <div aria-hidden="true" className="desk">
      <div>● ● ●</div><b>Appointments</b>
      {["Mon","Tue","Wed"].map(day=><i key={day}>{day}</i>)}
    </div>
    <div ref={target} className="device" style={{visibility:active?"hidden":"visible"}}><Phone/></div>
    <i className="marble" aria-hidden="true"/>
    <button type="button" className="intro-replay" onClick={()=>setActive(true)}>↻ Replay intro</button>
    {active && createPortal(<div className="premiere" ref={overlay}>
      <Phone/>
      <button onClick={()=>{played=true;setActive(false);}}>Skip intro ↗</button>
    </div>,document.body)}
  </div>;
}

export function Process() {
  const [step,setStep]=useState(0);
  const list=useRef<HTMLDivElement>(null);
  useEffect(()=>{
    if(!list.current || !("IntersectionObserver" in window)) return;
    const observer=new IntersectionObserver(entries=>{
      for(const entry of entries) if(entry.isIntersecting) setStep(Number(entry.target.getAttribute("data-step")));
    },{threshold:0.55});
    for(const item of list.current.children) observer.observe(item);
    return ()=>observer.disconnect();
  },[]);
  return <section className="making">
    <div className="stage">
      <h2>You bring the idea.<br/>We figure it out together.</h2>
      <div className={"model phase"+step} aria-hidden="true"><Phone/><span>“Can people book a visit online?”</span></div>
    </div>
    <div ref={list} className="chapters">{steps.map(([title,body],i)=>
      <article key={title} data-step={i} className={step===i?"current":""}>
        <div className={"model phase"+i} aria-hidden="true"><Phone/><span>“Can people book a visit online?”</span></div><small>0{i+1} / 03</small><h3>{title}</h3><p>{body}</p>
        {i===2 && <p>We choose reliable technology that fits your needs and can grow with you.</p>}
      </article>)}</div>
  </section>;
}
