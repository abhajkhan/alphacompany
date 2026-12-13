import SceneLoop from "@/components/brand/SceneLoop";
import Link from "next/link";
import "./services.css";

export const metadata={title:"Services"};

export default function Services(){
  return <main className="alpha-main alpha-inner services-page">
    <div className="alpha-inner-hero services-hero">
      <div>
        <p className="alpha-label">Services —</p>
        <h1>What we build for <strong>you.</strong></h1>
      </div>
      <div className="service-demo">
        <SceneLoop stage="services-stage" src="/services-loop.mp4" poster="/services-loop.webp"
          label="Our mascot adds a feature to a phone and the companion website updates."/>
      </div>
    </div>
    <section id="mobile"><h2>Mobile apps</h2><p>Thoughtful mobile experiences designed around your users and their everyday needs.</p></section>
    <section id="web"><h2>Web experiences</h2><p>Websites and web applications that are clear, responsive and useful.</p></section>
    <section id="software"><h2>Custom software</h2><p>Desktop applications and tailored systems that fit the way you work.</p></section>
    <Link className="alpha-pill" href="/contact">Start a conversation ↗</Link>
  </main>;
}

