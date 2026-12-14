"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

type Point = {x:number;y:number;size:number};
type Dock = Point & {id:string;pose:string;distance:number};

export default function Guide(){
  const ref=useRef<HTMLDivElement>(null);
  const last=useRef<Point|null>(null);
  const path=usePathname();

  useEffect(()=>{
    if (path === "/") return;
    const node=ref.current!;
    const actor=node.querySelector("i")!;
    const motion=matchMedia("(prefers-reduced-motion: reduce)");
    let frame=0, launch=0, until=0, pulse=0, locked=false;
    let current="", pose="", start=0, origin=last.current;
    let active:Element|null=null;
    const root=document.documentElement;
    const head=document.querySelector(".alpha-header .alpha-logo-image");
    const foot=document.querySelector(".alpha-footer .alpha-logo-image");
    const point=(el:Element,fx=.5,fy=.5,size=0)=>{
      const r=el.getBoundingClientRect();
      return {x:r.left+r.width*fx,y:r.top+r.height*fy,size:size||r.width};
    };
    function choose(): Dock {
      const home=point(head!,.872,.59,10);
      let best:Dock={...home,id:"header",pose:"",distance:Infinity};
      function offer(el:Element|null,id:string,look:string,fx=.5,fy=.5,size=0){
        if(!el || !el.getClientRects().length)return;
        const p=point(el,fx,fy,size);
        if(!p.size || p.y<80+p.size*.18 || p.y>innerHeight+p.size*.05)return;
        const distance=Math.abs(p.y-innerHeight*.56)-(current===id?28:0);
        if(distance<best.distance)best={...p,id,pose:look,distance};
      }
      document.querySelectorAll("main .companion").forEach((el,i)=>{
        const look=el.classList[1]||"wave";
        offer(el,"slot"+i,look);
      });
      offer(document.querySelector(".alpha-inner-hero .alpha-art"),"art","",.56,.56,34);
      document.querySelectorAll(".alpha-inner section[id]").forEach(el=>{
        offer(el,el.id,"",.97,.22,20);
      });
      if(document.querySelector(".conversation .launch-link:is(:hover,:focus-visible)") && best.pose==="headset") {
        best.pose="cheer";
      }
      if(active?.matches(".project-note input,.project-note textarea") && active.isConnected){
        const p=point(active,.96,0,13);
        if(p.y>90 && p.y<innerHeight) return {...p,id:"field",pose:"",distance:0};
      }
      const submit=document.querySelector(".project-note button");
      if(submit && document.querySelector(".note-heading .cheer")){
        const p=point(submit,1,.5,50);
        if(p.y>95 && p.y<innerHeight-20 && p.x+56<innerWidth)
          return {...p,x:p.x+30,id:"draft",pose:"cheer",distance:0};
      }
      if(foot){
        const r=foot.getBoundingClientRect();
        if(r.bottom<innerHeight-8 && r.top>70)
          return {...point(foot,.872,.59,r.width*.073),id:"footer",pose:"",distance:0};
      }
      const services=document.querySelector(".services-stage");
      if(services){
        const mascot=point(services,.23,.65,18);
        if(mascot.y>80 && mascot.y<innerHeight)
          return {...mascot,id:"movie",pose:"",distance:0};
      }
      const stage=document.querySelector(".build-stage");
      if(stage){
        const r=stage.getBoundingClientRect();
        if(r.top+r.height*.75>80 && r.top<innerHeight){
          const remaining=until-performance.now();
          if(remaining>0)return {...point(stage,remaining>700 ? .22 : .65,.28,22),id:remaining>700?"phone":"desk",pose:"",distance:0};
          return {...point(stage,.73,.64,18),id:"movie",pose:"",distance:0};
        }
      }
      return best;
    }
    const place=(p:Point)=>{
      last.current=p;
      node.style.transform="translate3d("+p.x+"px,"+p.y+"px,0) translate(-50%,-50%)";
      node.style.width=p.size+"px";
    };
    function draw(now:number){
      frame=0;
      if(locked || motion.matches || !head)return;
      root.classList.add("guide-live");
      const dest=choose();
      if(current!==dest.id){
        current=dest.id;
        start=now;
        origin=last.current||point(head,.872,.59,10);
        node.dataset.dock=current;
        node.style.setProperty("--look","0deg");
      }
      if(pose!==dest.pose){
        pose=dest.pose;
        actor.className="companion "+pose;
        if(pose)actor.animate([{opacity:0,transform:"scale(.7)"},{opacity:1,transform:"scale(1)"}],{duration:230});
      }
      const from=origin||dest;
      const dx=dest.x-from.x,dy=dest.y-from.y;
      const t=Math.min(1,(now-start)/620);
      const f=t*t*(3-2*t),arc=Math.sin(Math.PI*f);
      const size=from.size+(dest.size-from.size)*f;
      const flight=t<1 && Math.hypot(dx,dy)>24;
      const arriving=node.dataset.form==="orb" && !flight && !!pose;
      if(arriving)actor.animate([{transform:"scale(.16)"},{transform:"scale(1.05)",offset:.76},{transform:"scale(1)"}],{duration:290,easing:"ease-out"});
      node.dataset.form=flight||!pose?"orb":"character";
      node.style.opacity=current==="movie" && !flight?"0":"1";
      if(flight){
        const angle=Math.atan2(dy,dx);
        node.style.setProperty("--angle",angle+"rad");
        node.style.setProperty("--stretch",String(1+.55*arc));
        place({x:from.x+dx*f,y:Math.max(12,from.y+dy*f-Math.min(100,Math.hypot(dx,dy)*.25)*arc),
          size:Math.min(30,size)});
      }else{
        node.style.setProperty("--stretch","1");
        place(dest);
      }
      if(t<1 || now<until)request();
    }
    function request(){if(!frame&&!locked&&!motion.matches)frame=requestAnimationFrame(draw)}
    function pause(){
      locked=true;node.hidden=true;
      clearTimeout(launch);cancelAnimationFrame(frame);frame=0;
    }
    function begin(event:Event){
      const p=(event as CustomEvent<Point>).detail;
      if(motion.matches)return;
      node.style.opacity="1";
      current="";locked=true;node.hidden=false;
      node.dataset.form="orb";place(p);
      launch=window.setTimeout(()=>{locked=false;until=performance.now()+1440;request()},240);
    }
    function react(kind:string,duration:number){
      clearTimeout(pulse);
      node.dataset.mood=kind;
      pulse=window.setTimeout(()=>{node.dataset.mood=""},duration);
    }
    function look(e:PointerEvent){
      const p=last.current;
      if(!p||motion.matches||locked)return;
      const x=e.clientX-p.x,y=e.clientY-p.y;
      const strength=Math.max(0,1-Math.hypot(x,y)/430);
      node.style.setProperty("--look",Math.max(-10,Math.min(10,x*.1*strength))+"deg");
      if(e.type==="pointerdown"&&strength>.55)react("bounce",680);
    }
    function interact(e:Event){
      const el=e.target as Element;
      if(e.type==="focusin")active=el;
      if(e.type==="focusout")active=null;
      if(e.type!=="pointerout" && el.closest(".conversation .launch-link,.meet-guide,.chat-art,.lost-page a,.alpha-footer"))react("bounce",680);
      if(el.closest(".project-note")) react(e.type==="submit"?"bounce":"listen",520);
      request();
    }
    function preference(){
      root.classList.toggle("guide-live",!motion.matches);
      node.hidden=motion.matches;locked=false;request();
    }
    const observer=new ResizeObserver(request);
    observer.observe(document.body);
    const changes=new MutationObserver(request);
    changes.observe(document.querySelector("main")||document.body,{subtree:true,attributes:true,attributeFilter:["class"],childList:true});
    const events=["pointerover","pointerout","focusin","focusout","input","submit"];
    events.forEach(name=>document.addEventListener(name,interact));
    window.addEventListener("pointermove",look);
    window.addEventListener("pointerdown",look);
    window.addEventListener("scroll",request,{passive:true});
    window.addEventListener("resize",request);
    window.addEventListener("guide:pause",pause);
    window.addEventListener("guide:start",begin);
    motion.addEventListener("change",preference);
    preference();
    if(document.querySelector(".brand-film[open]"))pause();
    return ()=>{
      pause();clearTimeout(pulse);changes.disconnect();observer.disconnect();
      root.classList.remove("guide-live");
      events.forEach(name=>document.removeEventListener(name,interact));
      window.removeEventListener("pointermove",look);
      window.removeEventListener("pointerdown",look);
      window.removeEventListener("scroll",request);
      window.removeEventListener("resize",request);
      window.removeEventListener("guide:pause",pause);
      window.removeEventListener("guide:start",begin);
      motion.removeEventListener("change",preference);
    };
  },[path]);

  if (path === "/") return null;
  return <div ref={ref} className="living-guide" aria-hidden="true" hidden>
    <div><b/><i className="companion"/></div>
  </div>;
}
