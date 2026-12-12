"use client";

import Link from "next/link";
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
  return <header className="alpha-header"><Link className="alpha-logo" href="/" onClick={()=>setOpen(false)}>Alpha<span>.</span></Link>{path!=="/"&&<span className="alpha-crumb">/ {links.find(([,url])=>url===path)?.[0]??"Contact"}</span>}<nav aria-label="Main navigation" className="alpha-desktop-nav">{links.map(([label,url])=><Link key={url} href={url} aria-current={path===url?"page":undefined}>{label}</Link>)}</nav><Link className="alpha-pill" href="/contact" onClick={()=>setOpen(false)}>Let’s talk ↗</Link><button className="alpha-menu-button" aria-expanded={open} aria-controls="alpha-menu" onClick={()=>setOpen(!open)}>{open?"Close ×":"Menu +"}</button>{<nav id="alpha-menu" inert={!open} aria-hidden={!open} className={"alpha-menu "+(open?"is-open":"")} aria-label="Mobile navigation">{[...links,["Contact","/contact"]].map(([label,url])=><Link key={url} href={url} onClick={()=>setOpen(false)}>{label} ↗</Link>)}</nav>}</header>;
}

export function Footer(){return <footer className="alpha-footer"><div><Link href="/" className="alpha-logo">Alpha<span>.</span></Link><p>Independent software studio.</p><a href="mailto:careers@alphacompany.tech" className="alpha-careers">Work with us ↗</a></div><nav aria-label="Footer navigation">{[...links,["Contact","/contact"]].map(([label,url])=><Link key={url} href={url}>{label}</Link>)}</nav><div className="alpha-footer-orbit" aria-hidden="true"><i/></div></footer>}

export function Intro(){
 const [show,setShow]=useState(false);
 useEffect(()=>{if(window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;try{if(sessionStorage.getItem("alpha_brand_intro"))return;sessionStorage.setItem("alpha_brand_intro","1")}catch{return}const start=window.setTimeout(()=>setShow(true),0);const end=window.setTimeout(()=>setShow(false),3000);return()=>{clearTimeout(start);clearTimeout(end)}},[]);
 return show?<div className="alpha-intro"><div className="alpha-intro-dot"/><span>Alpha.</span><button onClick={()=>setShow(false)}>Skip intro ↗</button></div>:null;
}
