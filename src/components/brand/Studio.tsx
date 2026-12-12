"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const links = [["Work","/case-studies"],["Services","/services"],["Products","/products"],["About","/about"]] as const;

export function StudioArt({variant="light"}:{variant?:"light"|"blue"}) {
  return <div aria-hidden="true" className={"alpha-art alpha-art-"+variant}><div className="alpha-orbit"/><div className="alpha-sculpture alpha-sculpture-back"/><div className="alpha-sphere"/><div className="alpha-sculpture alpha-sculpture-front"/></div>;
}

export function Header() {
  const path=usePathname();
  const [open,setOpen]=useState(false);
  useEffect(()=>{const close=(e:KeyboardEvent)=>{if(e.key==="Escape")setOpen(false)};window.addEventListener("keydown",close);return()=>window.removeEventListener("keydown",close)},[]);
  return <header id="top" className="alpha-header"><Link className="alpha-logo" href="/" onClick={()=>setOpen(false)}><Image src="/logo-black-txt.png" alt="Alpha Company" width={1240} height={400} className="alpha-logo-image" priority unoptimized /></Link>{path!=="/"&&<span className="alpha-crumb">/ {links.find(([,url])=>url===path)?.[0]??"Contact"}</span>}<nav aria-label="Main navigation" className="alpha-desktop-nav">{links.map(([label,url])=><Link key={url} href={url} aria-current={path===url?"page":undefined}>{label}</Link>)}</nav><Link className="alpha-pill" href="/contact" onClick={()=>setOpen(false)}>Let’s talk ↗</Link><button className="alpha-menu-button" aria-expanded={open} aria-controls="alpha-menu" onClick={()=>setOpen(!open)}>{open?"Close ×":"Menu +"}</button>{<nav id="alpha-menu" inert={!open} aria-hidden={!open} className={"alpha-menu "+(open?"is-open":"")} aria-label="Mobile navigation">{[...links,["Contact","/contact"]].map(([label,url])=><Link key={url} href={url} onClick={()=>setOpen(false)}>{label} ↗</Link>)}</nav>}</header>;
}

export function Footer(){
  return <footer className="alpha-footer">
    <div><Link href="/" className="alpha-logo">
      <Image src="/logo-white-txt.png" alt="Alpha Company" width={1240} height={400} className="alpha-logo-image" unoptimized />
    </Link><p>Every big idea starts somewhere.</p></div>
    <nav aria-label="Footer navigation">
      {[...links,["Contact","/contact"]].map(([label,url])=><Link key={url} href={url}>{label}</Link>)}
      <a href="mailto:careers@alphacompany.tech">Careers ↗</a>
    </nav>
    <button className="return-dot" aria-label="Back to top" onClick={()=>window.scrollTo({top:0,behavior:window.matchMedia("(prefers-reduced-motion: reduce)").matches?"instant":"smooth"})}>↑</button>
    <div className="alpha-footer-orbit" aria-hidden="true"><i/></div>
  </footer>;
}
