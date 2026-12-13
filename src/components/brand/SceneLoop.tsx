"use client";

import { useEffect, useRef, useState } from "react";

export default function SceneLoop({covered=false,src,poster,label,stage}:{
  covered?:boolean;src:string;poster:string;label:string;stage:string;
}){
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
    <div className={stage} role="img" aria-label={label} style={{backgroundImage:"url("+poster+")"}}>
      {!failed && <video ref={media} poster={poster} src={src} muted loop playsInline preload="none" aria-hidden="true"
        onPlay={()=>setRunning(true)} onPause={()=>setRunning(false)} onError={()=>setFailed(true)}/>}
    </div>
    {!failed && <button type="button" className="scene-toggle" onClick={toggle}
      aria-label={running?"Pause illustration":"Play illustration"}>
      <svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16"><path fill="currentColor" d={running?"M3 2h3v12H3zM10 2h3v12h-3z":"M3 1l11 7-11 7z"}/></svg>
    </button>}
  </>;
}

