import Link from "next/link";
import { StudioArt, Intro } from "@/components/brand/Studio";

export default function Home() {
  return <main id="main" className="alpha-main">
    <Intro />
    <section className="alpha-hero">
      <div className="alpha-hero-copy"><p className="alpha-label">Software studio —</p><h1>Good ideas<br />deserve to<br />be <strong>built.</strong></h1><p className="alpha-lead">We design and build digital products — from mobile apps to custom software.</p><Link className="alpha-text-link" href="/contact">▪ Start a project ↗</Link></div>
      <StudioArt />
      <span className="alpha-corner tl" /><span className="alpha-corner tr" /><span className="alpha-corner bl" /><span className="alpha-corner br" />
    </section>
    <section className="alpha-services"><div><p className="alpha-label">01 / What we do</p><div className="alpha-service-list">{["Mobile Apps","Web Experiences","Custom Software"].map((name,i)=><Link key={name} href={"/services#"+["mobile","web","software"][i]}>{name}<span>↗</span></Link>)}</div></div><div className="alpha-service-art"><StudioArt variant="blue" /></div></section>
    <section className="alpha-approach"><div><p className="alpha-label">02 / Our approach</p><h2>A simple,<br />collaborative<br />path.</h2></div><div className="alpha-steps">{[["01","Understand","Your goals and requirements."],["02","Shape","Explore, prototype and refine."],["03","Build & ship","Deliver, iterate and grow together."]].map(([n,title,desc])=><div key={n}><span className="alpha-step-mark">{n} /</span><h3>{title}</h3><p>{desc}</p></div>)}</div></section>
    <section className="alpha-cta"><div><p className="alpha-label">03 / Let’s build</p><h2>You imagine.<br />We build.<br />Together.</h2></div><StudioArt variant="blue"/><Link href="/contact" aria-label="Start a conversation" className="alpha-round-link">↗</Link></section>
  </main>;
}
