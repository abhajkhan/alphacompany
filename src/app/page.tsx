import Link from "next/link";
import Image from "next/image";
import { Launch, Process } from "@/components/brand/Launch";
import "./launch.css";

export default function Home() {
  return <main className="alpha-main story" id="main">
    <section className="pitch">
      <div>
        <Image className="signature" src="/logo-black-txt.png" alt="Alpha Company" width={1240} height={400} priority unoptimized />
        <h1>Good ideas<br/>deserve to<br/>be <em>built.</em></h1>
        <p>We turn your ideas into mobile apps, websites and custom software designed around your needs.</p>
        <div className="actions"><Link className="launch-link" href="/contact">Start a project <span>↗</span></Link>
        <Link className="alpha-text-link" href="/services">Explore services ↗</Link></div>
      </div>
      <Launch />
    </section>
    <Process />
    <section className="conversation">
      <div><h2>Have something<br/>in mind?</h2>
      <p>A rough idea is enough. Tell us what you want to make easier.</p>
      <Link className="launch-link" href="/contact">Discuss your project <span>↗</span></Link>
      <a className="direct-mail" href="mailto:hello@alphacompany.tech">hello@alphacompany.tech ↗</a></div>
      <Link className="chat-art" href="/contact" aria-label="Start a project enquiry">
        <span className="companion headset" aria-hidden="true"/>
      </Link>
    </section>
  </main>;
}
