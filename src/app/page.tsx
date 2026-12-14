"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { Launch } from "@/components/brand/Launch";
import "./launch.css";
import "./living.css";

const stages = [
  ["Sketch", "We listen first.", "What should your customers be able to do? We sketch the simplest way to get them there."],
  ["Prototype", "You try it out.", "Tap through a working preview. We refine the details with you before building the full app."],
  ["Launch", "Built for real life.", "Small apps can launch in one go. For bigger projects, we release useful features in stages so you can guide what comes next."],
];

const route = "M36 206 Q90 177 69 166 T90 143 Q135 127 101 112 T119 83 Q189 70 148 52 T155 18";

function Thread() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current!;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const hero = canvas.parentElement!;
    const map = document.querySelector<SVGPathElement>("#ridge-line")!;
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    // Sample both curves by arc length so each strand folds into the same route.
    const strand = document.createElementNS("http://www.w3.org/2000/svg","path");
    strand.setAttribute("d","M-30 425 C225 10 490 932 821 449 C1060 82 780 -99 480 352 C180 837 -80 773 12 442 C120 64 593 909 960 318");
    const span = strand.getTotalLength();
    const wave = Array.from({length:81},(_,i)=>strand.getPointAtLength(span*i/80));
    const length = map.getTotalLength();
    const points = Array.from({length: 81}, (_, i) => map.getPointAtLength(length*i/80));
    let x = .92, y = .39, tx = x, ty = y, frame = 0;
    const render = () => {
      frame = 0;
      const rect = hero.getBoundingClientRect();
      const w = rect.width, h = rect.height;
      const progress = motion.matches ? 0 : Math.min(1, Math.max(0, -rect.top / h));
      canvas.style.opacity = String(Math.min(1,(1-progress)/.12));
      if (progress === 1 || rect.bottom < 0) { canvas.style.opacity="0"; return; }
      const dpr = Math.min(devicePixelRatio, 2);
      if (canvas.width !== Math.round(w*dpr) || canvas.height !== Math.round(h*dpr)) {
        canvas.width = Math.round(w*dpr);
        canvas.height = Math.round(h*dpr);
      }
      ctx.setTransform(dpr,0,0,dpr,0,0);
      ctx.clearRect(0,0,w,h);
      x += (tx-x)*.115;
      y += (ty-y)*.115;
      const p = progress*progress*(3-2*progress);
      const box = map.ownerSVGElement!.getBoundingClientRect();
      const shift = Math.max(0,-rect.top);
      canvas.style.transform = "translateY("+shift+"px)";
      const count = w < 680 ? 38 : 64;
      ctx.strokeStyle = "rgba(0,75,255,.55)";
      ctx.lineWidth = w < 680 ? .67 : .84;
      let endX = 0, endY = 0;
      for (let i=0;i<count;i++) {
        const s = i/(count-1) - .5;
        ctx.beginPath();
        points.forEach((pt,j) => {
          const t = j/80;
          const spread = s * (1-t**6);
          const ax = wave[j].x/1000 + spread*.096*Math.cos(15*t) + (x-.92)*t*t*.34;
          const ay = wave[j].y/1000 + spread*.14*Math.sin(14*t+.9) + (y-.39)*t*.45;
          endX = ax*w*(1-p) + p*(box.left+pt.x*box.width/200);
          endY = (ay*h-shift*.26)*(1-p) + p*(box.top+pt.y*box.height/224-Math.max(0,rect.top));
          ctx.lineTo(endX,endY);
        });
        ctx.stroke();
      }
      ctx.fillStyle = "#075bf5";
      ctx.beginPath();
      ctx.arc(endX,endY,6,0,Math.PI*2);
      ctx.fill();
      if (Math.abs(x-tx)+Math.abs(y-ty)>.001) frame = requestAnimationFrame(render);
    };
    const queue = () => { if (!frame) frame = requestAnimationFrame(render); };
    const move = (e: PointerEvent) => {
      if (motion.matches) return;
      tx = e.clientX / innerWidth;
      ty = e.clientY / innerHeight;
      queue();
    };
    const reset = () => { tx=.92; ty=.39; queue(); };
    hero.addEventListener("pointermove",move);
    hero.addEventListener("pointerdown",move);
    hero.addEventListener("pointerleave",reset);
    motion.addEventListener("change",reset);
    window.addEventListener("scroll",queue,{passive:true});
    window.addEventListener("resize",queue);
    queue();
    return () => {
      cancelAnimationFrame(frame);
      hero.removeEventListener("pointermove",move);
      hero.removeEventListener("pointerdown",move);
      hero.removeEventListener("pointerleave",reset);
      motion.removeEventListener("change",reset);
      window.removeEventListener("scroll",queue);
      window.removeEventListener("resize",queue);
    };
  },[]);
  return <canvas ref={ref} aria-hidden="true" />;
}

function Journey() {
  const section = useRef<HTMLElement>(null);
  const [stage,setStage] = useState(0);
  const [distance,setDistance] = useState(6);
  useEffect(()=>{
    const el = section.current!;
    function sync(){
      const travel = el.offsetHeight - el.firstElementChild!.clientHeight;
      if (travel > 0) setStage(Math.round(Math.max(0,Math.min(1,(86-el.getBoundingClientRect().top)/travel))*2));
    }
    sync();
    window.addEventListener("scroll",sync,{passive:true});
    window.addEventListener("resize",sync);
    return ()=>{window.removeEventListener("scroll",sync);window.removeEventListener("resize",sync);};
  },[]);
  function select(index:number){
    const el = section.current!;
    const travel = el.offsetHeight - el.firstElementChild!.clientHeight;
    if (!travel) {setStage(index);return;}
    window.scrollBy({top:el.getBoundingClientRect().top - 86 + index*travel/2,behavior:"smooth"});
  }
  return <section className="ls-journey" id="process" ref={section} data-step={stage}>
    <div className="ls-frame">
      <Image src="/ridge.webp" alt="" fill unoptimized className="ls-landscape"/>
      <div className="ls-copy" aria-live="polite">
        <p className="ls-index">How we work　 /　 0{stage+1}</p>
        <h2>{stages[stage][1]}</h2>
        <p>{stages[stage][2]}</p>
        <div className="ls-steps" role="group" aria-label="Development stages">
          {stages.map(([name],i)=><button key={name} type="button" aria-pressed={i===stage} onClick={()=>select(i)}>{name}</button>)}
        </div>
      </div>
      <div className="ls-demo">
        <div className="ls-phone">
          <strong>Ridge trail</strong>
          <svg viewBox="0 0 200 224" aria-hidden="true">
            {Array.from({length:44},(_,i)=><path key={i} transform={`translate(0 ${i*9-130})`} d={`M-5 40 Q45 ${90+24*Math.sin(i*.2)} 80 32 T210 -32`} stroke="#acafa2" strokeWidth=".55" fill="none"/>)}
            <path id="ridge-line" d={route} fill="none" stroke="currentColor" strokeWidth="3" pathLength="14" strokeDasharray={`${distance} 16`} strokeLinecap="round"/>
            <path d={route} stroke="currentColor" strokeWidth="1.5" fill="none" strokeDasharray="2 3"/>
            <circle cx="36" cy="206" r="5" fill="currentColor"/>
            <circle cx="155" cy="18" r="5" stroke="currentColor" strokeWidth="2" fill="white"/>
          </svg>
          <label>Preview route <b>{distance} km</b>
            <input type="range" min="0" max="14" value={distance} onChange={e=>setDistance(Number(e.target.value))} aria-label="Preview trail distance" aria-valuetext={distance+" kilometres"}/>
          </label>
        </div>
        <p>Trail guide　 /　 App concept</p>
      </div>
    </div>
  </section>;
}

export default function Home(){
  return <main className="living" id="main">
    <section className="ls-hero">
      <Thread/>
      <h1>Good ideas<br/>deserve to <span>be built<i>.</i></span></h1>
      <div className="ls-intro">
        <p>We design and build apps, websites and custom software around your needs.</p>
        <Link className="ls-button" href="/contact">Start a project ↗</Link>
      </div>
      <div className="ls-tools"><Launch/><a href="#process">Our process ↓</a></div>
    </section>
    <Journey/>
    <section className="ls-contact">
      <h2>What’s on<br/>your mind<i>?</i></h2>
      <p>A rough idea is enough to get started.</p>
      <Link className="ls-button" href="/contact">Let’s talk ↗</Link>
      <a href="mailto:hello@alphacompany.tech">hello@alphacompany.tech ↗</a>
    </section>
  </main>;
}
